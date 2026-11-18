// Model routing: not every question needs the same model. A semantic router embeds the user's message and
// compares it with labelled example questions per route (k-nearest neighbours on cosine similarity):
//   fast     – navigation, definitions, small talk          → cheapest model with tool calling
//   standard – typical factual questions with retrieval      → the default agent model
//   strong   – multi-step planning, optimisation, edge cases → most capable (and expensive) model
// It costs one embedding call (~$0.00001, ~200 ms) instead of an LLM call. Rules handle what similarity
// cannot see (manual override, web research, very long messages), and when the router is unsure it escalates.
import { dot, embed } from "../rag/embed";
import type { AdminSettings } from "../settings";

export type Route = "fast" | "standard" | "strong";
export const ROUTES: Route[] = ["fast", "standard", "strong"];
/** Which model serves each route – chosen in Admin → Settings (lib/settings.ts). "standard" is the main model. */
export const routeModels = (s: AdminSettings): Record<Route, string> => ({ fast: s.fastModel, standard: s.mainModel, strong: s.strongModel });

const EXAMPLES: Record<Route, string[]> = {
  fast: [
    "Go to the bank details step",
    "Take me to the month planner",
    "Next step please",
    "Hello!",
    "Thanks, that helps",
    "What does Lebensmonat mean?",
    "What is ElterngeldPlus?",
    "Where do I enter my tax ID?",
    "How far am I with the application?",
    "Was bedeutet Basiselterngeld?",
    "Open the documents checklist",
    "What is this step about?",
  ],
  standard: [
    "What documents do we need to prepare?",
    "How long after the birth do we have to apply?",
    "Can we both receive Basiselterngeld at the same time?",
    "Do I need a residence permit for Elterngeld as a British citizen?",
    "What do other parents say are common mistakes?",
    "Is Mutterschaftsgeld deducted from Elterngeld?",
    "Which Elterngeld office is responsible for Frankfurt?",
    "Welche Unterlagen brauche ich vom Arbeitgeber?",
    "How much Elterngeld will I roughly get?",
    "Does the employer subsidy count as income?",
    "Can I work part-time while receiving ElterngeldPlus?",
    "What counts as income for self-employed parents?",
  ],
  strong: [
    "Which month plan gives us the most Elterngeld if I work 25 hours from month 7 and my partner takes months 3, 4, 13 and 14?",
    "Compare 12 months Basiselterngeld with 24 months ElterngeldPlus for us, including the partnership bonus, and recommend one",
    "I received Krankengeld before the birth, have a small side business and my older child was born in 2023 – which months are excluded from the assessment period and how does that change our amount?",
    "Review our whole application and tell me everything that could get it rejected or delayed",
    "Optimise our month plan so that both of us can work part-time and still get the partnership bonus",
    "My partner is self-employed with fluctuating profits and I am employed with a bonus – how is each income calculated and what proof do we need?",
    "Wie verteilen wir die Monate am besten, wenn beide in Teilzeit arbeiten und den Partnerschaftsbonus wollen?",
    "We are moving from Hessen to Bavaria during the Elterngeld period and my partner changes jobs – what does that mean for our application and payments?",
    "Explain step by step how our Elterngeld is calculated with my payslips, the Mutterschaftsgeld and the part-time income after month 6",
  ],
};

let cache: { route: Route; vec: Float32Array }[] | null = null;
async function examples() {
  if (cache) return { list: cache, cost: 0 };
  const all = ROUTES.flatMap((r) => EXAMPLES[r].map((text) => ({ route: r, text })));
  const e = await embed(all.map((x) => x.text));
  cache = all.map((x, i) => ({ route: x.route, vec: e.vectors[i] }));
  return { list: cache, cost: e.cost };
}

export interface RouteDecision {
  route: Route;
  model: string;
  reason: string;
  scores: Record<Route, number>;
  margin: number;
  override?: Route;
  ms: number;
  cost: number;
}

const rank = (r: Route) => ROUTES.indexOf(r);
const atLeast = (r: Route, min: Route): Route => (rank(r) < rank(min) ? min : r);

export async function routeMessage(message: string, opts: { models: Record<Route, string>; auto?: boolean; override?: string; allowWeb?: boolean }): Promise<RouteDecision> {
  const t0 = Date.now();
  const ROUTE_MODEL = opts.models;
  if (opts.override && (ROUTES as string[]).includes(opts.override)) {
    const r = opts.override as Route;
    return { route: r, model: ROUTE_MODEL[r], reason: "chosen manually in the chat panel", scores: { fast: 0, standard: 0, strong: 0 }, margin: 0, override: r, ms: 0, cost: 0 };
  }
  if (opts.auto === false) {
    return { route: "standard", model: ROUTE_MODEL.standard, reason: "automatic routing is switched off (Admin → Settings) → main model", scores: { fast: 0, standard: 0, strong: 0 }, margin: 0, ms: 0, cost: 0 };
  }
  const ex = await examples();
  const q = await embed([message.slice(0, 2000)]);
  const v = q.vectors[0];
  // score per route = mean of the 3 most similar examples of that route
  const scores = Object.fromEntries(
    ROUTES.map((r) => {
      const sims = ex.list.filter((x) => x.route === r).map((x) => dot(v, x.vec)).sort((a, b) => b - a);
      return [r, Math.round(((sims[0] + sims[1] + sims[2]) / 3) * 1000) / 1000];
    }),
  ) as Record<Route, number>;
  const sorted = [...ROUTES].sort((a, b) => scores[b] - scores[a]);
  const margin = Math.round((scores[sorted[0]] - scores[sorted[1]]) * 1000) / 1000;
  let route = sorted[0];
  let reason = `most similar to ${route} examples (${scores[route]})`;
  if (margin < 0.015) {
    // unsure → escalate to the more capable of the two candidates (a wrong "fast" costs more than a wrong "standard")
    route = rank(sorted[0]) > rank(sorted[1]) ? sorted[0] : sorted[1];
    reason = `unsure (margin ${margin}) → escalated to ${route}`;
  }
  if (opts.allowWeb && route === "fast") {
    route = atLeast(route, "standard");
    reason += "; web research on → at least standard";
  }
  // Embeddings capture the TOPIC more than the complexity ("What does Partnerschaftsbonus mean?" looks like the
  // partnership-bonus planning examples). A complex planning question needs context, so short messages are capped.
  const words = message.trim().split(/\s+/).length;
  if (route === "strong" && words <= 8) {
    route = "standard";
    reason += `; only ${words} words → at most standard`;
  }
  if (message.length > 500 && route === "fast") {
    route = "standard";
    reason += "; long message → at least standard";
  }
  return { route, model: ROUTE_MODEL[route], reason, scores, margin, ms: Date.now() - t0, cost: ex.cost + q.cost };
}

/** The next more capable route, used as fallback when a model call fails. */
export function fallbackRoute(r: Route): Route | null {
  return r === "fast" ? "standard" : r === "strong" ? "standard" : null;
}
