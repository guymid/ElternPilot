// npx tsx scripts/test-planner-income.ts — checks the wizard order and that the month planner
// uses the salary answers from earlier sections (11 and 13/14, 15/16).
import assert from "node:assert/strict";
import { buildSteps } from "../lib/form/engine";
import { bestPlans, estimatePlan, optimise } from "../lib/form/estimate";
import { planBudget, planHoursDetail, validatePlan, type MonthKind } from "../lib/form/planner";
import { SAMPLE_ANSWERS } from "../lib/form/sample";
import type { Answers } from "../lib/form/types";

const months = (spec: [MonthKind, number, number][]) => {
  const arr: MonthKind[] = Array(33).fill("");
  for (const [k, s, e] of spec) for (let lm = s; lm <= e; lm++) arr[lm] = k;
  return arr;
};
const amount = (a: Answers, p: "A" | "B", lm: number) => estimatePlan(a).rows.find((r) => r.parent === p && r.lm === lm)?.amount;

// 1. Order: planner after all income sections and the bank details, directly before the declaration
{
  const order = buildSteps(SAMPLE_ANSWERS).filter((s) => s.visible).map((s) => s.step.id);
  const uniq = order.filter((id, i) => order.indexOf(id) === i);
  const at = (id: string) => uniq.indexOf(id);
  for (const id of ["income", "annexEmployment", "workAfter", "annexAfter", "bank"]) assert.ok(at(id) < at("plan"), `${id} must come before the planner`);
  assert.ok(at("plan") < at("partnerBonus") && at("partnerBonus") < at("declaration"), "planner → partner bonus → declaration");
  assert.equal(uniq[at("declaration") - 1], "partnerBonus");
  // without bonus months the planner is directly before the declaration
  const noPb = buildSteps({ ...SAMPLE_ANSWERS, "plan.months": { A: months([["BEG", 1, 12]]), B: months([["BEG", 13, 14]]) } }).filter((s) => s.visible).map((s) => s.step.id);
  assert.equal(noPb[noPb.indexOf("declaration") - 1], "plan");
  console.log("order ok:", uniq.join(" → "));
}

// 2. Müller scenario: hours and incomes come from sections 11, 13/14 and 15/16 – nothing typed in the grid
const base: Answers = {
  "setup.applicants": "both",
  "setup.birthParent": "A",
  "setup.nameA": "Anna",
  "setup.nameB": "Max",
  "child.birthDate": "2026-10-15",
  "household.maternity": ["statutory", "employer_supplement"],
  "A.incomeBefore": "employed",
  "A.netIncomeMonthly": 2800,
  "A.workAfterAny": "yes",
  "A.workAfterKinds": ["working"],
  "A.workAfterSince": "2027-04-15", // first day of LM 7
  "A.workAfterHours": 20,
  "A.netIncomeAfter": 1400,
  "A.pbKinds": ["working"],
  "A.pbHours": 26,
  "B.incomeBefore": "employed",
  "B.netIncomeMonthly": 3400,
  "B.workAfterAny": "no",
  "B.pbKinds": ["working"],
  "B.pbHours": 28,
  "A.incomeReduced": "yes",
  "plan.months": {
    A: months([["BEG", 1, 6], ["EGP", 7, 14], ["PB", 15, 18]]),
    B: months([["BEG", 1, 1], ["BEG", 11, 13], ["PB", 15, 18]]),
  },
};
{
  const { hours, derived } = planHoursDetail(base);
  assert.equal(hours.A[6], 0, "no work before the declared start date");
  assert.equal(hours.A[7], 20);
  assert.equal(hours.A[14], 20);
  assert.equal(hours.A[15], 26, "bonus months use the hours from section 15/16");
  assert.equal(hours.B[11], 0, "Max does not work in his Basis months");
  assert.equal(hours.B[15], 28);
  assert.ok(derived.A[7] && derived.A[15] && !derived.A[6]);

  assert.deepEqual(validatePlan(base).filter((i) => i.level === "error"), []);
  assert.equal(amount(base, "A", 1), 0, "maternity month");
  assert.equal(amount(base, "A", 3), 1800);
  assert.equal(amount(base, "A", 7), 890.5, "65 % of (2,770 − 1,400)");
  assert.equal(amount(base, "A", 15), 617.5, "26 h → 1,820 net → 65 % of (2,770 − 1,820)");
  assert.equal(amount(base, "B", 1), 1800);
  // Max entered no part-time income: 28 h of 40 h × 3,400 = 2,380 net → 65 % of 390 = 253.50
  assert.equal(amount(base, "B", 15), 253.5);
  assert.equal(estimatePlan(base).total, 25008);
  console.log("scenario ok: total", estimatePlan(base).total);
}

// 3. A typed value wins over the earlier answers; 0 means "not working in this month"
{
  const hoursA: (number | null)[] = Array(33).fill(null);
  hoursA[8] = 0;
  hoursA[9] = 30;
  const a = { ...base, "plan.hours": { A: hoursA } };
  const { hours, derived } = planHoursDetail(a);
  assert.equal(hours.A[8], 0);
  assert.equal(hours.A[9], 30);
  assert.equal(hours.A[10], 20);
  assert.ok(!derived.A[8] && !derived.A[9] && derived.A[10]);
  assert.equal(amount(a, "A", 8), 900, "not working → half of 1,800");
  assert.equal(amount(a, "A", 9), 435.5, "30 h → 2,100 net → 65 % of 670");
  console.log("override ok");
}

// 4. Changing the salary in section 11 changes the planner estimate
{
  const lower = { ...base, "A.netIncomeMonthly": 2000, "A.netIncomeAfter": 1000 };
  assert.equal(amount(lower, "A", 3), 1300);
  assert.equal(amount(lower, "A", 7), 650);
  assert.ok(estimatePlan(lower).total < estimatePlan(base).total);
  const unanswered = { ...base, "A.incomeBefore": undefined, "A.netIncomeMonthly": undefined };
  assert.equal(estimatePlan(unanswered).basis.A?.answered, false);
  assert.equal(amount(unanswered, "A", 3), 300, "minimum amount until section 11 is filled in");
  console.log("salary change ok");
}

// 5. Optimiser templates also use the declared hours and stay valid for the demo family
{
  const opts = optimise(base);
  assert.ok(opts.some((o) => o.valid));
  const pb = opts.find((o) => o.needsWork)!;
  assert.equal(pb.hours.A[15], 26);
  assert.equal(pb.hours.B[15], 28);
  console.log("optimiser ok:", opts.filter((o) => o.valid).map((o) => `${o.name} ${o.total}`).join(" | "));
}
// 6. Month budget: 2 EGP = 1 BEG, 14 together, bonus months extra; agrees with the rule check
{
  const b = planBudget(base);
  assert.equal(b.perParent.A.used, 10, "6 BEG + 8 EGP / 2");
  assert.equal(b.perParent.B.used, 4);
  assert.equal(b.perParent.A.pb, 4);
  assert.equal(b.used, 14);
  assert.equal(b.limit, 14);
  assert.equal(b.fullLimit, 14);
  assert.equal(b.over, false);
  // one EGP month more → 14.5 of 14 → over budget, and the rule check reports it
  const over = { ...base, "plan.months": { A: months([["BEG", 1, 6], ["EGP", 7, 14], ["PB", 15, 18], ["EGP", 19, 19]]), B: (base["plan.months"] as Record<string, MonthKind[]>).B } };
  assert.equal(planBudget(over).used, 14.5);
  assert.equal(planBudget(over).over, true);
  assert.ok(validatePlan(over).some((i) => i.code === "total"));
  // only one parent claims → the 2 partner months are not unlocked
  const alone = { ...base, "plan.months": { A: months([["BEG", 1, 12]]) } };
  assert.equal(planBudget(alone).limit, 12);
  assert.ok(planBudget(alone).partnerMonthsHint);
  console.log("budget ok:", b.used, "of", b.limit);
}

// 7. Best plan: valid, never below the standard templates, and the shared plan loses nothing
{
  const errors = (plan: { months: unknown; hours: unknown; incomeReduced: Record<string, string> }) =>
    validatePlan({ ...SAMPLE_ANSWERS, "plan.months": plan.months, "plan.hours": plan.hours, "A.incomeReduced": plan.incomeReduced.A, "B.incomeReduced": plan.incomeReduced.B }).filter((i) => i.level === "error");
  const demo = bestPlans(SAMPLE_ANSWERS);
  assert.ok(demo.length > 0);
  for (const b of demo) assert.deepEqual(errors(b), [], `${b.id} must be valid`);
  const templates = optimise(SAMPLE_ANSWERS).filter((o) => o.valid && !o.needsWork);
  assert.ok(demo[0].total >= Math.max(...templates.map((o) => o.total)), "search beats the templates");
  assert.equal(demo[0].lossVsMax, 0);
  // Ben's Elterngeld is higher, so an equal split costs money and is labelled as such
  const equal = demo.find((b) => b.id === "equal");
  assert.ok(equal && equal.lossVsMax > 0 && equal.split.A === equal.split.B);

  // same Elterngeld for both parents → an even split is possible without losing anything
  const same = bestPlans({ ...SAMPLE_ANSWERS, "A.netIncomeMonthly": 3100 });
  const shared = same.find((b) => b.id === "shared");
  assert.ok(shared, "a shared plan is offered");
  assert.equal(shared!.lossVsMax, 0);
  assert.equal(shared!.split.A, shared!.split.B);

  // partnership bonus on top: more money, bonus months for both, still valid
  const bonus = bestPlans(SAMPLE_ANSWERS, { includeBonus: true });
  assert.ok(bonus[0].total > demo[0].total && bonus[0].needsWork);
  assert.equal(bonus[0].months.A.filter((k) => k === "PB").length, 4);
  for (const b of bonus) assert.deepEqual(errors(b), []);
  console.log("best plan ok:", demo.map((b) => `${b.id} ${b.total}`).join(" | "), "· equal incomes:", same.map((b) => `${b.id} ${b.total} ${b.split.A}/${b.split.B}`).join(" | "));
}
// 8. Recovery: the mother rests completely for 6 months, then works 20 h/week
{
  const rest = { months: 6, hoursAfter: 20 };
  for (const includeBonus of [false, true]) {
    const plans = bestPlans(SAMPLE_ANSWERS, { includeBonus, motherRest: rest });
    assert.ok(plans.length > 0);
    for (const b of plans) {
      for (let lm = 1; lm <= 6; lm++) {
        assert.equal(b.months.A[lm], "BEG", `${b.id}: mother is on Basiselterngeld in LM ${lm}`);
        assert.equal(b.hours.A[lm], 0, `${b.id}: mother does not work in LM ${lm}`);
      }
      for (let lm = 7; lm <= 32; lm++) {
        if (b.months.A[lm] === "BEG" || b.months.A[lm] === "EGP") assert.equal(b.hours.A[lm], 20, `${b.id}: 20 h/week in LM ${lm}`);
        if (b.months.A[lm] === "PB") assert.ok(b.hours.A[lm]! >= 24 && b.hours.A[lm]! <= 32);
      }
      const trial = { ...SAMPLE_ANSWERS, "plan.months": b.months, "plan.hours": b.hours, "A.incomeReduced": b.incomeReduced.A, "B.incomeReduced": b.incomeReduced.B };
      assert.deepEqual(validatePlan(trial).filter((i) => i.level === "error"), []);
      assert.equal(estimatePlan(trial).total, b.total, "the planner shows the same total after 'Use this plan'");
    }
    // the constraint can only cost money, never add it
    assert.ok(plans[0].total <= bestPlans(SAMPLE_ANSWERS, { includeBonus })[0].total);
  }
  // with part-time work from LM 7, her months there are better taken as ElterngeldPlus than as Basiselterngeld
  const equal = bestPlans(SAMPLE_ANSWERS, { motherRest: rest }).find((b) => b.id === "equal")!;
  assert.ok(!equal.months.A.slice(7).includes("BEG"), "no Basiselterngeld for the mother while she works part-time");
  console.log("recovery ok:", bestPlans(SAMPLE_ANSWERS, { motherRest: rest }).map((b) => `${b.id} ${b.total} ${b.split.A}/${b.split.B}`).join(" | "));
}
console.log("ALL OK");
