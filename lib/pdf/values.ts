// Maps the user's answers to the named values used in lib/pdf/fieldmap.json for ONE applying parent.
import type { Answers, ParentKey } from "../form/types";
import { valueOf } from "../form/engine";
import { field10, fmtDE, planHours, planMonths, MAX_LM } from "../form/planner";

export type PdfValues = Record<string, string | boolean>;

const MARITAL_DE: Record<string, string> = {
  single_parent: "alleinerziehend",
  single: "ledig",
  cohabiting: "unverheiratet zusammenlebend",
  married: "verheiratet",
  divorced: "geschieden",
  separated: "dauernd getrennt lebend",
  widowed: "verwitwet",
  partnership: "eingetr. Lebenspartnerschaft",
};

export function pdfPages(a: Answers, p: ParentKey): number[] {
  const pages = [1, 2, 3, 4, 5, 6, 7, 9];
  const inc = String(valueOf(a, `${p}.incomeBefore`) ?? "none");
  if (inc === "employed" || (inc === "mixed" && valueOf(a, `${p}.under35`) === "yes")) pages.push(11, 12);
  else if (inc === "self") pages.push(13, 14, 15);
  else if (inc === "mixed") pages.push(17, 18, 19, 20);
  if (inc === "employed" || inc === "mixed") pages.push(23, 24);
  return pages;
}

export function pdfValues(a: Answers, p: ParentKey): { values: PdfValues; grid: Record<number, { BEG?: boolean; EGP?: boolean; PB?: boolean; H?: string }> } {
  const o: ParentKey = p === "A" ? "B" : "A";
  const v: PdfValues = {};
  const g = (k: string) => valueOf(a, k);
  const s = (k: string) => {
    const x = g(k);
    return x === undefined || x === null ? "" : String(x);
  };
  const d = (k: string) => fmtDE(s(k));
  const arr = (k: string) => (Array.isArray(g(k)) ? (g(k) as string[]) : []);
  const check = (prefix: string, value: unknown) => {
    if (value !== undefined && value !== null && value !== "") v[`${prefix}.${String(value)}`] = true;
  };

  // --- Section 1: child
  v["child.lastFirst"] = [s("child.lastName"), s("child.firstNames")].filter(Boolean).join(", ");
  if (g("child.multiple") === "yes") {
    v["child.multipleCount"] = s("child.multipleCount");
    v["child.multipleNames"] = s("child.multipleNames");
  }
  v["child.birthDate"] = d("child.birthDate");
  v["child.birthPlace"] = s("child.birthPlace");
  if (g("child.adoption") === "yes") v["child.adoptionDate"] = d("child.adoptionDate");
  check("c.premature", g("child.premature"));
  if (g("child.premature") === "yes") v["child.dueDate"] = d("child.dueDate");
  check("c.disability", g("child.disability"));
  v["child.address"] = s("child.address");

  // --- Section 2: applicant
  const P = (id: string) => `${p}.${id}`;
  check("c.P.gender", g(P("gender")));
  for (const id of ["title", "lastName", "firstNames", "street", "postcodeCity", "childrenInHousehold", "contact"]) v[`P.${id}`] = s(P(id));
  v["P.birthDate"] = d(P("birthDate"));
  v["P.taxId"] = s(P("taxId")).replace(/\D/g, "");
  check("c.P.nat", g(P("nationality")));
  if (g(P("nationality")) === "other") v["P.nationalityOther"] = s(P("nationalityOther"));
  v["P.maritalSince"] = d(P("maritalSince"));
  check("c.P.marital", g(P("maritalStatus")));
  check("c.P.occ", g(P("occupationType")));
  if (g(P("occupationType")) === "job") v["P.occupation"] = s(P("occupation"));

  // --- Sections 3/4
  check("c.P.rel", g(P("relationship")));
  check("c.P.care", g(P("care")));
  if (g(P("care")) === "deviating") {
    v["P.careFrom"] = d(P("careFrom"));
    v["P.careTo"] = d(P("careTo"));
    v["P.careReason"] = s(P("careReason"));
  }

  // --- Section 5a: other parent (from the other application or the 5a step)
  const O = (id: string) => `${o}.${id}`;
  check("c.O.gender", g(O("gender")));
  for (const id of ["title", "lastName", "firstNames", "street", "postcodeCity"]) v[`O.${id}`] = s(O(id));
  v["O.birthDate"] = d(O("birthDate"));
  v["O.nationalityText"] = g(O("nationality")) === "german" ? "deutsch" : s(O("nationalityOther"));
  v["O.maritalText"] = MARITAL_DE[s(O("maritalStatus"))] ?? "";
  v["O.occupation"] = s(O("occupation"));

  // --- Section 5b (both columns)
  for (const [who, key] of [["P", p], ["O", o]] as const) {
    const K = (id: string) => `${key}.${id}`;
    if (who === "O" && !s(K("lastName"))) continue;
    check(`c.${who}.res`, g(K("residence")));
    if (g(K("residence")) === "since") v[`${who}.residenceSince`] = d(K("residenceSince"));
    if (g(K("foreignEmployment")) === "yes") v[`c.${who}.foreignEmployment`] = true;
    const ab = g(K("abroad"));
    if (ab === "abroad_domestic_job") {
      v[`c.${who}.abroad.domestic`] = true;
      v[`${who}.abroadSinceDomestic`] = d(K("abroadSince"));
    }
    if (ab === "abroad_temporary") {
      v[`c.${who}.abroad.temporary`] = true;
      v[`${who}.abroadSinceTemp`] = d(K("abroadSince"));
      v[`${who}.abroadUntil`] = d(K("abroadUntil"));
    }
    if (ab && ab !== "none") v[`${who}.abroadCountryReason`] = [s(K("abroadCountry")), s(K("abroadReason"))].filter(Boolean).join(" – ");
    if (g(K("euInstitution")) === "yes") {
      v[`c.${who}.eu`] = true;
      v[`${who}.euInstitutionName`] = s(K("euInstitutionName"));
    }
    if (g(K("nato")) === "yes") v[`c.${who}.nato`] = true;
  }

  // --- Section 6
  const ins = g(P("insurance"));
  check("c.P.ins", ins);
  if (ins === "statutory") {
    check("c.P.ins", g(P("insuranceType")));
    v["P.insurer"] = s(P("insurer"));
    v["P.insuranceNumber"] = s(P("insuranceNumber"));
  }
  if (ins === "foreign") v["P.insuranceCountry"] = s(P("insuranceCountry"));

  // --- Section 7 (mother's claim)
  for (const m of arr("household.maternity")) v[`c.mat.${m}`] = true;

  // --- Section 8 siblings
  if (g("household.hasSiblings") === "yes") {
    const sibs = (Array.isArray(g("household.siblings")) ? g("household.siblings") : []) as { name?: string; birthDate?: string; disabilityDegree?: string | number }[];
    sibs.slice(0, 3).forEach((sb, i) => {
      v[`sib.${i}.name`] = sb.name ?? "";
      v[`sib.${i}.dob`] = fmtDE(sb.birthDate);
      v[`sib.${i}.gdb`] = sb.disabilityDegree ? `GdB ${sb.disabilityDegree}` : "";
    });
    check("c.sibrel", g("household.siblingRelation"));
    if (g("household.siblingRelation") === "other") v["household.siblingRelationOther"] = s("household.siblingRelationOther");
  }

  // --- Section 9
  check("c.limit", g("household.incomeLimit"));

  // --- Section 10
  if (g("child.multiple") === "yes") v["c.pre.multiple"] = true;
  if (g("child.premature") === "yes") {
    v["c.pre.premature"] = true;
    check("c.weeks", g("child.prematureWeeks"));
    check("c.evidence", g("child.prematureEvidence"));
  }
  if (g("child.disability") === "yes") v["c.pre.disability"] = true;
  if (g("household.siblingDisability") === "yes") v["c.pre.sibling"] = true;
  const f10 = field10(a, p);
  const minimum = s(P("incomeBefore")) === "none" || !s(P("incomeBefore"));
  if (f10.hasBEG) {
    v[minimum ? "c.beg.min" : "c.beg.income"] = true;
    if (f10.all12) v["c.beg.all12"] = true;
    else {
      v["c.beg.other"] = true;
      f10.begRanges.forEach(([from, to], i) => {
        v[`beg.${i}.from`] = String(from);
        v[`beg.${i}.to`] = String(to);
      });
    }
  }
  if (f10.egpRanges.length) {
    v[minimum ? "c.egp.min" : "c.egp.income"] = true;
    f10.egpRanges.forEach(([from, to], i) => {
      v[`egp.${i}.from`] = String(from);
      v[`egp.${i}.to`] = String(to);
    });
  }
  if (f10.pbRange) {
    v["pb.from"] = String(f10.pbRange[0]);
    v["pb.to"] = String(f10.pbRange[1]);
  }
  if (f10.lm13) v["c.single.13"] = true;
  if (f10.lm14) v["c.single.14"] = true;

  // --- Section 11
  const inc = s(P("incomeBefore"));
  if (inc === "none") v["c.P.inc.none"] = true;
  else if (inc) {
    v["c.P.inc.yes"] = true;
    v[`c.P.inc.${inc}`] = true;
  }
  if (inc === "mixed" && g(P("under35")) === "yes") v["c.P.under35"] = true;
  const pv = g(P("pvPlant"));
  if (pv === "tax_free" || pv === "taxable") v[`c.P.pv.${pv}`] = true;

  // --- Sections 12–16
  check("c.P.ben12", g(P("benefitsBefore")));
  if (g(P("benefitsBefore")) === "yes") v["P.benefitsBeforeText"] = s(P("benefitsBeforeText"));
  if (g(P("workAfterAny")) === "no") v["c.P.work.none"] = true;
  if (g(P("workAfterAny")) === "yes") {
    const kinds = arr(P("workAfterKinds"));
    for (const k of kinds) v[`c.P.work.${k}`] = true;
    if (kinds.includes("working")) {
      v["P.workAfterSince"] = d(P("workAfterSince"));
      v["P.workAfterHours"] = s(P("workAfterHours"));
    }
    if (kinds.includes("vacation")) {
      v["P.vacationDays"] = s(P("vacationDays"));
      v["P.vacationFrom"] = d(P("vacationFrom"));
      v["P.vacationTo"] = d(P("vacationTo"));
    }
    if (kinds.includes("childminding")) v["P.childmindingCount"] = s(P("childmindingCount"));
  }
  check("c.P.ben14", g(P("benefitsDuring")));
  if (g(P("benefitsDuring")) === "yes") v["P.benefitsDuringText"] = s(P("benefitsDuringText"));
  if (f10.pbRange) {
    const kinds = arr(P("pbKinds"));
    for (const k of kinds) v[`c.P.pb.${k}`] = true;
    if (kinds.includes("working")) {
      v["P.pbSince"] = d(P("pbSince"));
      v["P.pbHours"] = s(P("pbHours"));
    }
    if (kinds.includes("vacation")) {
      v["P.pbVacationDays"] = s(P("pbVacationDays"));
      v["P.pbVacationFrom"] = d(P("pbVacationFrom"));
      v["P.pbVacationTo"] = d(P("pbVacationTo"));
    }
    if (kinds.includes("childminding")) v["P.pbChildmindingCount"] = s(P("pbChildmindingCount"));
    check("c.P.ben16", g(P("benefitsPb")));
    if (g(P("benefitsPb")) === "yes") v["P.benefitsPbText"] = s(P("benefitsPbText"));
  }

  // --- Section 17
  v["P.bankName"] = s(P("bankName"));
  v["P.iban"] = s(P("iban")).replace(/\s/g, "").toUpperCase();
  v["P.bic"] = s(P("bic")).replace(/\s/g, "").toUpperCase();
  v["P.accountHolder"] = s(P("accountHolder"));

  // --- Section 18
  v["P.placeDate"] = [s(P("signPlace")), d(P("signDate"))].filter(Boolean).join(", ");
  if (g(P("consentEmployer")) === "no") v["strike.employer"] = true;

  // --- Headers of the annexes
  v["hdr.child"] = [v["child.lastFirst"], fmtDE(s("child.birthDate"))].filter(Boolean).join(", ");
  v["hdr.parent"] = [s(P("lastName")), s(P("firstNames")), d(P("birthDate"))].filter(Boolean).join(", ");
  v["hdr.parentName"] = [s(P("lastName")), s(P("firstNames"))].filter(Boolean).join(", ");
  v["hdr.childEmployer"] = v["hdr.child"];
  v["P.addressLine"] = [s(P("street")), s(P("postcodeCity"))].filter(Boolean).join(", ");

  // --- Income declaration (Anlage N / G / GuN)
  if (inc === "employed" || (inc === "mixed" && g(P("under35")) === "yes")) v["c.P.nOnlySalary"] = inc === "employed";
  if (inc === "self") v["c.P.gOnlyProfit"] = true;
  if (inc === "mixed") v["c.P.gunMixed"] = true;
  const shift = arr(P("shift"));
  for (const k of shift) v[`c.P.shift.${k}`] = true;
  if (shift.includes("a_older")) {
    v["P.shiftOlderNameA"] = s(P("shiftOlderName"));
    v["P.shiftOlderDobA"] = d(P("shiftOlderDob"));
  }
  if (shift.includes("b")) {
    v["P.shiftOlderNameB"] = s(P("shiftOlderName"));
    v["P.shiftOlderDobB"] = d(P("shiftOlderDob"));
  }
  if (shift.includes("c")) v["P.shiftCDuration"] = s(P("shiftCDuration"));
  if (g(P("waive")) === "yes") {
    v["c.P.waive"] = true;
    v["P.waiveFact"] = s(P("waiveFact"));
    v["P.waiveMonths"] = s(P("waiveMonths"));
  }
  for (const k of arr(P("gTypes"))) v[`c.P.g.${k}`] = true;
  v["P.gTradeKind"] = s(P("gTradeKind"));
  v["P.gSelfKind"] = s(P("gSelfKind"));
  v["P.gYear"] = s(P("gYear"));
  for (const k of arr(P("employmentKinds"))) v[`c.P.emp.${k}`] = true;
  if (g(P("fixedTerm")) === "yes") {
    v["c.P.fixed"] = true;
    v["P.fixedFrom"] = d(P("fixedFrom"));
    v["P.fixedTo"] = d(P("fixedTo"));
  }
  for (const k of ["employed", "self", "trade", "agri", "other"]) if (g(P(`after${k[0].toUpperCase()}${k.slice(1)}`)) === "yes") v[`c.P.after.${k}`] = true;
  if (g(P("afterEmployed")) === "yes") {
    v["P.d1From"] = d(P("d1From"));
    v["P.d1To"] = d(P("d1To"));
    v["P.d1Amount"] = s(P("d1Amount"));
    v["P.d1Hours"] = s(P("d1Hours"));
    if (g(P("dInKind")) === "yes") v["c.P.dInKind"] = true;
    if (g(P("dOtherPay")) === "yes") v["c.P.dOtherPay"] = true;
  }
  if (g(P("afterOther")) === "yes") {
    for (const k of arr(P("eKinds"))) v[`c.P.e.${k}`] = true;
    v["P.eOtherText"] = s(P("eOtherText"));
    v["P.eFrom"] = d(P("eFrom"));
    v["P.eTo"] = d(P("eTo"));
  }
  if (s(P("gHoursBefore"))) {
    v["c.P.gHoursBefore"] = true;
    v["P.gHoursBefore"] = s(P("gHoursBefore"));
  }
  if (s(P("gHoursNow"))) {
    v["c.P.gHoursNow"] = true;
    v["P.gHoursNow"] = s(P("gHoursNow"));
  }
  if (s(P("gProfitAmount"))) {
    v["c.P.gProfit"] = true;
    v["P.gProfitFrom"] = d(P("gProfitFrom"));
    v["P.gProfitTo"] = d(P("gProfitTo"));
    v["P.gProfitAmount"] = s(P("gProfitAmount"));
  }

  // --- Month grid (Erläuterungsblatt)
  const months = planMonths(a)[p];
  const hours = planHours(a)[p];
  const grid: Record<number, { BEG?: boolean; EGP?: boolean; PB?: boolean; H?: string }> = {};
  for (let lm = 1; lm <= MAX_LM; lm++) {
    const k = months[lm];
    if (!k) continue;
    grid[lm] = { [k]: true, H: hours[lm] ? String(hours[lm]) : undefined };
  }
  return { values: v, grid };
}
