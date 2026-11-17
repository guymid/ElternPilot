// Registry of PUBLIC knowledge sources for the RAG index.
// trust: 3 = law / official authority, 2 = official but other state or possibly older, 1 = community / commercial / experience reports
export type SourceKind = "law" | "official" | "form" | "community";

export interface SourceDef {
  id: string;
  title: string;
  url: string;
  kind: SourceKind;
  trust: 1 | 2 | 3;
  lang: "de" | "en";
  format: "html" | "pdf";
  localPath?: string; // pre-downloaded file in the repo
  note?: string;
  noAdvice?: boolean; // indexed, but contains no practical advice – left out of "What other parents say"
  addedBy?: "curated" | "agent";
  fetchedAt?: string;
}

export const SOURCES: SourceDef[] = [
  { id: "hessen-form", title: "Antrag auf Elterngeld – Hessen (Stand 04/2025)", url: "https://www.familienatlas.de/fileadmin/familienatlas/Downloads/Elterngeld/Antrag_auf_Elterngeld_02.pdf", kind: "form", trust: 3, lang: "de", format: "pdf", localPath: "rag/forms/antrag-elterngeld-hessen-2025.pdf" },
  { id: "hessen-info", title: "Informationsblatt zum Elterngeld – Hessen (Stand 04/2025)", url: "https://www.familienatlas.de/fileadmin/familienatlas/Downloads/Elterngeld/Informationsblatt_Elterngeld_01.pdf", kind: "official", trust: 3, lang: "de", format: "pdf", localPath: "rag/sources/informationsblatt-elterngeld-hessen-2025.pdf" },
  { id: "hessen-offices", title: "Elterngeldstellen in Hessen – Zuständigkeiten", url: "https://www.familienatlas.de/fileadmin/familienatlas/Downloads/Elterngeld/%C3%9Cbersicht_Zust%C3%A4ndigkeiten_der_hessischen_Elterngeldstellen_01.pdf", kind: "official", trust: 3, lang: "de", format: "pdf", localPath: "rag/sources/elterngeldstellen-hessen.pdf" },
  { id: "beeg", title: "BEEG – Bundeselterngeld- und Elternzeitgesetz", url: "https://www.gesetze-im-internet.de/beeg/BJNR274810006.html", kind: "law", trust: 3, lang: "de", format: "html" },
  { id: "familienportal", title: "Familienportal des Bundes – Elterngeld", url: "https://familienportal.de/familienportal/familienleistungen/elterngeld", kind: "official", trust: 3, lang: "de", format: "html" },
  { id: "familienportal-faq", title: "Familienportal – Elterngeld FAQ", url: "https://familienportal.de/familienportal/familienleistungen/elterngeld/faq", kind: "official", trust: 3, lang: "de", format: "html" },
  { id: "bmbfsfj", title: "Bundesfamilienministerium – Elterngeld", url: "https://www.bmbfsfj.bund.de/bmbfsfj/themen/familie/familienleistungen/elterngeld", kind: "official", trust: 3, lang: "de", format: "html" },
  { id: "familienatlas", title: "Familienatlas Hessen – Elterngeld", url: "https://www.familienatlas.de/themen/geld/finanzielle-hilfen/elterngeld", kind: "official", trust: 3, lang: "de", format: "html" },
  { id: "bmfsfj-handbook-en", title: "BMFSFJ – Parental Allowance, ElterngeldPlus and Parental Leave (handbook, English)", url: "https://www.bmfsfj.de/blob/139908/72ce4ea769417a058aa68d9151dd6fd3/elterngeld-elterngeldplus-deutsch-data.pdf", kind: "official", trust: 2, lang: "en", format: "pdf", note: "Federal handbook; check the edition date – rules changed on 01.04.2024 and 01.04.2025." },
  { id: "bmfsfj-flyer-en", title: "BMFSFJ – Elterngeld, ElterngeldPlus and partnership bonus (flyer, English)", url: "https://www.bmfsfj.de/resource/blob/142786/217e77495dd90dd5b8f6cb3839339cf0/elterngeld-elterngeldplus-und-partnerschaftsbonus-flyer-englisch-data.pdf", kind: "official", trust: 2, lang: "en", format: "pdf", note: "Older edition – may predate the 2024/2025 reforms." },
  { id: "berlin-en", title: "Berlin Jugendamt – Elterngeld / Parental allowance (English)", url: "https://www.berlin.de/ba-friedrichshain-kreuzberg/politik-und-verwaltung/aemter/jugendamt/fachdienste/leistungsbereich/artikel.528054.en.php", kind: "official", trust: 2, lang: "en", format: "html", note: "Berlin office – procedures differ from Hessen, federal rules are the same." },
  { id: "settle-in-berlin", title: "Settle in Berlin – Elterngeld application guide", url: "https://www.settle-in-berlin.com/elterngeld-parental-benefits-in-germany-application-guide/", kind: "community", trust: 1, lang: "en", format: "html" },
  { id: "einfach-elterngeld", title: "einfach-elterngeld – How to apply for Elterngeld", url: "https://einfach-elterngeld.de/en/blog/apply-for-elterngeld", kind: "community", trust: 1, lang: "en", format: "html", note: "Commercial service blog." },
  { id: "simplegermany", title: "Simple Germany – How parental allowance works", url: "https://www.simplegermany.com/parental-allowance-germany/", kind: "community", trust: 1, lang: "en", format: "html" },
  { id: "msingermany", title: "Elterngeld for expats 2026: rates, income cap, planning", url: "https://msingermany.com/blog/elterngeld-expats-2026-income-cap", kind: "community", trust: 1, lang: "en", format: "html" },
  { id: "iamexpat-profamilia", title: "IamExpat – Non-German parents struggle to apply for Elterngeld (Pro Familia)", url: "https://iamexpat.de/expat-info/german-expat-news/non-german-parents-are-struggling-apply-elterngeld-says-pro-familia", kind: "community", trust: 1, lang: "en", format: "html" },
  { id: "expatica", title: "Expatica – Parental leave in Germany", url: "https://www.expatica.com/de/working/employment-law/parental-leave-germany-2174860/", kind: "community", trust: 1, lang: "en", format: "html" },
  { id: "thelocal-freelancer", title: "The Local – Things I wish I'd known about Elterngeld as a freelancer", url: "https://www.thelocal.de/20260605/the-things-i-wish-id-known-about-elterngeld-as-a-freelancer-in-germany", kind: "community", trust: 1, lang: "en", format: "html", note: "Personal experience report." },
  { id: "elterngeld-net-tipps", title: "elterngeld.net – Elterngeld-Tipps", url: "https://www.elterngeld.net/elterngeldtipps.html", kind: "community", trust: 1, lang: "de", format: "html", note: "Commercial advice site." },
  { id: "elterngeld-net-antrag", title: "elterngeld.net – Elterngeld Antragstellung", url: "https://www.elterngeld.net/elterngeld-antragstellung.html", kind: "community", trust: 1, lang: "de", format: "html" },
  { id: "elterngeld-net-forum", title: "elterngeld.net – Forum archive (parents' questions)", url: "https://www.elterngeld.net/forum.html?f=63", kind: "community", trust: 1, lang: "de", format: "html", note: "The forum is closed – the page only explains why (no parents' questions/answers left).", noAdvice: true },
  { id: "kita-fehler", title: "kita.de – Typische Fehler beim Elterngeldantrag", url: "https://www.kita.de/wissen/typische-fehler-beim-elterngeldantrag-und-wie-sie-sie-vermeiden/", kind: "community", trust: 1, lang: "de", format: "html" },
  { id: "leinetal-tipps", title: "leinetal24 – Elterngeld korrekt ausfüllen: Tipps", url: "https://www.leinetal24.de/leben/geld/elterngeld-ausfuellen-korrekt-frist-basis-plus-vater-mutter-tipps-antrag-zr-92455600.html", kind: "community", trust: 1, lang: "de", format: "html" },
  { id: "elterngeld-de-antrag", title: "Elterngeld.de – Elterngeldantrag", url: "https://www.elterngeld.de/elterngeldantrag/", kind: "community", trust: 1, lang: "de", format: "html", note: "Commercial advice site (source of the originally supplied PDF)." },
];
