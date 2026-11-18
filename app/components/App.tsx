"use client";
import { useEffect, useMemo, useState } from "react";
import { Login } from "./Login";
import { useAppState } from "./useAppState";
import { Wizard } from "./Wizard";
import { Chat } from "./Chat";
import { Documents } from "./Documents";
import { RagExplorer } from "./RagExplorer";
import { Trace } from "./Trace";
import { MyData } from "./MyData";
import { Learn } from "./Learn";
import { Planner } from "./Planner";
import { Review } from "./Review";
import { Metrics } from "./Metrics";
import { Security } from "./Security";
import { Button, Card, fmtEUR, fmtUSD } from "./ui";
import { estimatePlan } from "@/lib/form/estimate";
import { progress } from "@/lib/form/engine";
import type { TraceEvent } from "@/lib/store/user";

const TABS = [
  { id: "form", label: "📝 Application" },
  { id: "planner", label: "📅 Month planner" },
  { id: "documents", label: "📎 Documents" },
  { id: "review", label: "✅ Review & PDF" },
  { id: "rag", label: "📚 Knowledge (RAG)" },
  { id: "trace", label: "🔍 Agent trace" },
  { id: "metrics", label: "📈 Metrics" },
  { id: "security", label: "🛡️ Security" },
  { id: "mydata", label: "🔒 My data" },
  { id: "learn", label: "🎓 How it works" },
];

/** Demo login gate: shows the login form until a user name is set, then the app with that user's saved data. */
export function App() {
  const [session, setSession] = useState<{ user: string | null; resumed?: boolean } | undefined>();
  useEffect(() => {
    fetch("/api/login", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { user: string | null }) => setSession({ user: d.user }))
      .catch(() => setSession({ user: null }));
  }, []);
  if (!session) return <div className="p-10 text-center text-zinc-500">Loading ElternPilot…</div>;
  if (!session.user) return <Login onLogin={(user, resumed) => setSession({ user, resumed })} />;
  return <Workspace key={session.user} user={session.user} resumed={session.resumed} />;
}

function Workspace({ user, resumed }: { user: string; resumed?: boolean }) {
  const api = useAppState();
  const [welcome, setWelcome] = useState(resumed);
  const [tab, setTab] = useState(() => {
    const h = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
    return TABS.some((t) => t.id === h) ? h : "form";
  });
  const [ask, setAsk] = useState<string | null>(null);
  const [live, setLive] = useState<TraceEvent[]>([]);
  const [chatOpen, setChatOpen] = useState(false);
  const s = api.state;
  const est = useMemo(() => (s ? estimatePlan(s.answers) : null), [s]);
  const prog = useMemo(() => (s ? progress(s.answers) : null), [s]);
  const sessionCost = live.filter((e) => e.type === "final").reduce((x, e) => x + Number(e.cost ?? 0), 0);

  if (!s) return <div className="p-10 text-center text-zinc-500">Loading ElternPilot…</div>;

  const askAgent = (m: string) => {
    setAsk(m);
    setChatOpen(true);
  };
  const goTab = (t: string) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-3 px-4 py-2.5">
          <div className="mr-2">
            <div className="text-lg font-bold tracking-tight">
              <span className="text-teal-700 dark:text-teal-400">Eltern</span>Pilot
            </div>
            <div className="text-[11px] text-zinc-500">AI assistant for the Hessen Elterngeld application · learning project</div>
          </div>
          {prog && (
            <div className="hidden items-center gap-2 text-xs text-zinc-500 sm:flex">
              <div className="h-1.5 w-24 overflow-hidden rounded bg-zinc-200 dark:bg-zinc-800">
                <div className="h-full bg-teal-600" style={{ width: `${prog.pct}%` }} />
              </div>
              {prog.pct}% complete
            </div>
          )}
          {est && est.total > 0 && <div className="hidden text-xs text-zinc-500 md:block">Estimate: <b className="text-zinc-800 dark:text-zinc-100">{fmtEUR(est.total)}</b></div>}
          {sessionCost > 0 && <div className="hidden text-xs text-zinc-500 md:block">AI cost this session: {fmtUSD(sessionCost)}</div>}
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <span className="text-xs text-zinc-500" title="Demo login – your application is saved automatically under this name">
              👤 <b className="text-zinc-700 dark:text-zinc-200">{user}</b> · saved automatically
            </span>
            <Button
              variant="ghost"
              className="text-xs"
              onClick={async () => {
                await api.flush();
                await fetch("/api/login", { method: "DELETE" });
                window.location.reload();
              }}
            >
              Log out
            </Button>
            <Button
              variant="ghost"
              className="text-xs"
              title="Fill in a fictional family to explore all features"
              onClick={() => {
                if (Object.keys(s.answers).length === 0 || confirm(`Replace ALL saved data of “${user}” (answers, documents, chat) with the fictional demo family?`)) api.action("demo");
              }}
            >
              Load demo family
            </Button>
            <Button
              variant="ghost"
              className="text-xs"
              onClick={() => {
                if (confirm(`Start over? This deletes ALL saved data of “${user}” (answers, documents, chat, memory).`)) api.action("reset");
              }}
            >
              Start over
            </Button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-[1500px] gap-1 overflow-x-auto px-3 pb-1.5" aria-label="Tabs">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => goTab(t.id)} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm transition ${tab === t.id ? "bg-teal-700 font-medium text-white" : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}>
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      {welcome ? (
        <div className="mx-auto mt-3 flex max-w-[1500px] items-center gap-3 px-4">
          <div className="flex flex-1 items-center gap-3 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-sm text-teal-900 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100">
            👋 Welcome back, {user}. Your saved application was loaded and you continue where you left off.
            <button className="ml-auto text-xs text-teal-700 hover:underline dark:text-teal-300" onClick={() => setWelcome(false)}>
              Dismiss
            </button>
          </div>
        </div>
      ) : null}
      <div className="mx-auto grid max-w-[1500px] gap-4 px-4 py-4 xl:grid-cols-[1fr_400px]">
        <main className="min-w-0">
          {tab === "form" && <Wizard api={api} onAsk={askAgent} goTab={goTab} />}
          {tab === "planner" && (
            <Card className="space-y-3">
              <h2 className="text-xl font-semibold">Month planner – section 10 for both parents</h2>
              <Planner
                api={api}
                onEdit={(key) => {
                  api.setCurrentStep(key);
                  goTab("form");
                }}
              />
            </Card>
          )}
          {tab === "documents" && <Documents api={api} />}
          {tab === "review" && (
            <Card>
              <h2 className="mb-3 text-xl font-semibold">Review & generate PDFs</h2>
              <Review api={api} goTab={goTab} />
            </Card>
          )}
          {tab === "rag" && <RagExplorer />}
          {tab === "trace" && <Trace live={live} />}
          {tab === "metrics" && <Metrics goTab={goTab} />}
          {tab === "security" && <Security />}
          {tab === "mydata" && <MyData api={api} />}
          {tab === "learn" && <Learn goTab={goTab} />}
          <p className="mt-6 text-center text-[11px] text-zinc-400">ElternPilot is a learning project and gives information, not legal advice. Official form © Hessisches Amt für Versorgung und Soziales. Check everything with your Elterngeldstelle.</p>
        </main>

        <aside className={`${chatOpen ? "fixed inset-0 z-30 flex bg-black/30 p-2 sm:p-6" : "hidden"} xl:static xl:z-auto xl:block xl:bg-transparent xl:p-0`}>
          <div className="ml-auto flex h-full w-full max-w-[460px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg xl:sticky xl:top-[108px] xl:h-[calc(100vh-124px)] xl:max-w-none xl:shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <button className="self-end px-3 pt-2 text-sm text-zinc-500 xl:hidden" onClick={() => setChatOpen(false)}>
              Close ✕
            </button>
            <div className="min-h-0 flex-1">
              <Chat api={api} ask={ask} onAsked={() => setAsk(null)} onLiveEvent={(e) => setLive((l) => [...l, e])} currentStep={s.currentStep} />
            </div>
          </div>
        </aside>
      </div>
      {!chatOpen && (
        <button onClick={() => setChatOpen(true)} className="fixed bottom-4 right-4 z-20 rounded-full bg-teal-700 px-4 py-3 text-sm font-medium text-white shadow-lg xl:hidden">
          🤖 Ask ElternPilot
        </button>
      )}
    </div>
  );
}
