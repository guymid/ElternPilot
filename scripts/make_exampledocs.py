"""Generate fictional test documents for every uploadable ElternPilot document type.

Usage:  python -I scripts/make_exampledocs.py <outDir> [--names Father,Mother,Child,Sibling,Last]

Every document is fictional and watermarked "MUSTER / SPECIMEN". Formats are mixed on purpose
(text PDFs, scan-like PNG/JPG images, plain TXT) so all three extraction paths of the app are tested.
"""
import json
import re
import random
import sys
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image, ImageFilter

out = Path(sys.argv[1])
names = "Guy,Eva,Katarina,Oliver,Middleton"
if "--names" in sys.argv:
    names = sys.argv[sys.argv.index("--names") + 1]
F, M, C, S, L = names.split(",")
random.seed(7)

# ---------------------------------------------------------------- fictional data
def iban(blz: str, acct: str) -> str:
    acct = acct.zfill(10)
    n = int(blz + acct + "131400")  # D=13 E=14 00
    chk = 98 - n % 97
    raw = f"DE{chk:02d}{blz}{acct}"
    return " ".join(raw[i:i + 4] for i in range(0, len(raw), 4))


def tax_id(first10: str) -> str:
    prod = 10
    for d in first10:
        s = (int(d) + prod) % 10 or 10
        prod = (s * 2) % 11
    chk = 11 - prod
    return first10 + str(0 if chk == 10 else chk)


D = dict(
    street="Musterweg 14",
    city="60489 Frankfurt am Main",
    m_dob="12.07.1990", f_dob="03.02.1987",
    m_tax=tax_id("4719283056"), f_tax=tax_id("5826193740"),
    m_iban=iban("50069999", "4417283920"), f_iban=iban("50069999", "4417290115"),
    bic="MNBKDEF1XXX", bank="Mainbank eG (fiktiv)",
    insurer="Rhein-Main Musterkasse BKK (fiktiv)", m_kvnr="E482017365", f_kvnr="G175309842",
    employer="Mainblick Logistik GmbH (fiktiv)", emp_addr="Hafenallee 3, 60314 Frankfurt am Main",
    child_dob="25.03.2026", due="08.05.2026", sib_dob="10.06.2023",
    gross=4800.00,
)
FULL_M, FULL_F, FULL_C, FULL_S = f"{M} {L}", f"{F} {L}", f"{C} {L}", f"{S} {L}"
ADDR = f"{D['street']}, {D['city']}"


def eur(x: float) -> str:
    return f"{x:,.2f} €".replace(",", "X").replace(".", ",").replace("X", ".")


# ---------------------------------------------------------------- rendering helpers
CSS = """
body { font-family: sans-serif; font-size: 9.5pt; color: #111; }
h1 { font-size: 15pt; margin: 0 0 4pt 0; }
h2 { font-size: 11pt; margin: 10pt 0 4pt 0; }
table { border-collapse: collapse; width: 100%; }
td, th { border: 0.6pt solid #888; padding: 2pt 4pt; text-align: left; vertical-align: top; }
th { background: #eee; }
.kv { border: 0.6pt solid #888; padding: 3pt 6pt; }
.kv p { margin: 1.5pt 0; }
.r { text-align: right; }
.small { font-size: 7.5pt; color: #444; }
.box { border: 0.8pt solid #333; padding: 5pt; }
.sig { margin-top: 18pt; }
"""
WM = "MUSTER · SPECIMEN"
WM_NOTE = "Fiktives Testdokument für ElternPilot – keine echte Urkunde / fictional test document"


def letterhead(sender: str, sender_addr: str, to: str, date: str, subject: str, ref: str = "") -> str:
    return f"""
<p class="r small">Datum: {date}{'<br/>Az.: ' + ref if ref else ''}</p>
<p style="margin-top:-18pt"><b>{sender}</b><br/><span class="small">{sender_addr}</span></p>
<p class="small" style="margin-top:14pt">{sender} · {sender_addr}</p>
<p>{to}</p>
<h2 style="margin-top:14pt">{subject}</h2>"""


def signature(who: str, place_date: str) -> str:
    return f"""<p class="sig">{place_date}</p><p>________________________________<br/>{who}</p>"""


KV_ROW = re.compile(r"<tr><th[^>]*>(.*?)</th><td[^>]*>(.*?)</td></tr>", re.S)


def kv_tables(html: str) -> str:
    """MuPDF's HTML engine ignores column widths, so key/value tables become labelled lines."""
    def repl(m: re.Match) -> str:
        body = m.group(2)
        rows = KV_ROW.findall(body)
        if not rows or KV_ROW.sub("", body).strip():
            return m.group(0)
        return '<div class="kv"%s>' % m.group(1) + "".join(f"<p><b>{k}:</b> {v}</p>" for k, v in rows) + "</div>"
    return re.sub(r"<table([^>]*)>(.*?)</table>", repl, html, flags=re.S)


def new_page(doc: fitz.Document, html: str, size=(595, 842), margin=48, wm_size=58):
    html = kv_tables(html)
    page = doc.new_page(width=size[0], height=size[1])
    w, h = size
    centre = fitz.Point(w / 2 - wm_size * 3.9, h / 2 + wm_size)
    page.insert_text(centre, WM, fontsize=wm_size, color=(0.86, 0.86, 0.86), morph=(fitz.Point(w / 2, h / 2), fitz.Matrix(-35)))
    page.insert_text(fitz.Point(margin, h - margin / 2.5), WM_NOTE, fontsize=6.5 if w > 400 else 4, color=(0.5, 0.5, 0.5))
    rect = fitz.Rect(margin, margin, w - margin, h - margin)
    spare, _ = page.insert_htmlbox(rect, html, css=CSS)
    if spare < 0:
        raise RuntimeError("HTML does not fit on the page")
    return page


def to_scan(doc: fitz.Document, path: Path, dpi=110, jpg=False):
    pix = doc[0].get_pixmap(dpi=dpi)
    img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    img = img.rotate(random.uniform(-1.2, 1.2), resample=Image.BICUBIC, expand=True, fillcolor=(236, 234, 228))
    paper = Image.new("RGB", img.size, (246, 243, 236))
    img = Image.blend(img, paper, 0.12)
    noise = Image.effect_noise(img.size, 18).convert("RGB")
    img = Image.blend(img, noise, 0.05).filter(ImageFilter.GaussianBlur(0.35))
    if jpg:
        img.save(path, "JPEG", quality=82)
    else:
        img.save(path, "PNG", optimize=True)


MANIFEST: list[dict] = []


def emit(name: str, docType: str, parent: str, fmt: str, pages: list[str], folder="", size=(595, 842), margin=48, wm_size=58, dpi=110, note=""):
    d = out / folder if folder else out
    d.mkdir(parents=True, exist_ok=True)
    path = d / f"{name}.{fmt}"
    doc = fitz.open()
    for html in pages:
        new_page(doc, html, size, margin, wm_size)
    if fmt == "pdf":
        doc.set_metadata({"title": name, "author": "ElternPilot test data", "subject": WM_NOTE})
        doc.save(path, garbage=3, deflate=True)
    else:
        to_scan(doc, path, dpi=dpi, jpg=(fmt == "jpg"))
    MANIFEST.append(dict(file=str(path.relative_to(out)).replace("\\", "/"), docType=docType, parent=parent, format=fmt, note=note))


def emit_txt(name: str, docType: str, parent: str, text: str, folder="", note=""):
    d = out / folder if folder else out
    d.mkdir(parents=True, exist_ok=True)
    path = d / f"{name}.txt"
    path.write_text(f"[{WM} – {WM_NOTE}]\n\n{text.strip()}\n", encoding="utf-8")
    MANIFEST.append(dict(file=str(path.relative_to(out)).replace("\\", "/"), docType=docType, parent=parent, format="txt", note=note))


EMP = lambda date, subject, ref="": letterhead(D["employer"], D["emp_addr"], f"{FULL_M}<br/>{ADDR}", date, subject, ref)
EMP_SIG = lambda date: signature(f"i. A. Personalabteilung, {D['employer']}", f"Frankfurt am Main, {date}")
INS = lambda to, date, subject, ref: letterhead(D["insurer"], "Postfach 10 20 30, 60020 Frankfurt am Main", to, date, subject, ref)
EG_OFFICE = "Hessisches Amt für Versorgung und Soziales Frankfurt – Elterngeldstelle (MUSTER)"
EG_ADDR = "Musterplatz 1, 60311 Frankfurt am Main"

# ================================================================ main family scenario
# 01 birth certificate (scan)
emit("01_birth_cert_Geburtsurkunde_" + C, "birth_cert", "shared", "png", [f"""
<h1 style="text-align:center">Geburtsurkunde</h1>
<p style="text-align:center" class="small">Standesamt Frankfurt am Main (MUSTER) · Nr. G 1187/2026</p>
<table>
<tr><th style="width:35%">Familienname</th><td>{L}</td></tr>
<tr><th>Vorname(n)</th><td>{C}</td></tr>
<tr><th>Geschlecht</th><td>weiblich</td></tr>
<tr><th>Geburtstag</th><td>{D['child_dob']}</td></tr>
<tr><th>Geburtsort</th><td>Frankfurt am Main</td></tr>
<tr><th>Mutter</th><td>{FULL_M}, geb. Schneider</td></tr>
<tr><th>Vater</th><td>{FULL_F}</td></tr>
</table>
<p style="margin-top:12pt" class="box"><b>Nur gültig für Elterngeld</b> (gebührenfrei, § 64 SGB X) – Verwendungszweck: Elterngeld</p>
{signature('Die Standesbeamtin (Siegel)', 'Frankfurt am Main, 02.04.2026')}
"""], note="Original with purpose 'Elterngeld'. Scan-like PNG → vision model.")

# 02 premature certificate
emit("02_premature_cert_Bescheinigung_Geburtstermin", "premature_cert", "A", "pdf", [letterhead(
    "Dr. med. Sabine Muster – Frauenärztin (fiktiv)", "Leipziger Straße 99, 60487 Frankfurt am Main", f"{FULL_M}<br/>{ADDR}", "30.03.2026",
    "Ärztliche Bescheinigung über den voraussichtlichen Entbindungstermin") + f"""
<p>Hiermit bescheinige ich, dass für Frau <b>{FULL_M}</b>, geb. {D['m_dob']}, der voraussichtliche (errechnete) Entbindungstermin
der <b>{D['due']}</b> war.</p>
<p>Das Kind <b>{FULL_C}</b> wurde am <b>{D['child_dob']}</b> geboren, d. h. 44 Tage (6 Wochen und 2 Tage) vor dem errechneten Termin.</p>
<p>Diese Bescheinigung wird zur Vorlage bei der Elterngeldstelle ausgestellt (§ 4 Abs. 5 BEEG, Frühgeburt).</p>
{signature('Dr. med. Sabine Muster (Stempel)', 'Frankfurt am Main, 30.03.2026')}"""],
    note="Doctor's certificate – not a Mutterpass copy.")

# 03 + 04 sibling documents
emit("03_sibling_docs_Kindergeldbescheid_" + S, "sibling_docs", "A", "pdf", [letterhead(
    "Familienkasse Hessen (MUSTER)", "Postfach 11 22 33, 60001 Frankfurt am Main", f"{FULL_M}<br/>{ADDR}", "05.02.2026",
    "Kindergeld – Bescheinigung über den Kindergeldbezug", "Kindergeld-Nr. 215FK123456") + f"""
<p>Sehr geehrte Frau {L},</p>
<p>hiermit wird bescheinigt, dass Sie für das folgende Kind laufend Kindergeld erhalten:</p>
<table><tr><th>Kind</th><th>Geburtsdatum</th><th>Kindergeld seit</th><th>Monatsbetrag</th></tr>
<tr><td>{FULL_S}</td><td>{D['sib_dob']}</td><td>06/2023</td><td class="r">{eur(259)}</td></tr></table>
<p>Ab 03/2026 wird zusätzlich Kindergeld für {FULL_C} (geb. {D['child_dob']}) geprüft.</p>
<p>Mit freundlichen Grüßen<br/>Ihre Familienkasse</p>"""], note="Current Kindergeld notice for the sibling.")

emit("04_sibling_docs_Geburtsurkunde_" + S, "sibling_docs", "shared", "png", [f"""
<h1 style="text-align:center">Geburtsurkunde (Kopie)</h1>
<p style="text-align:center" class="small">Standesamt Frankfurt am Main (MUSTER) · Nr. G 2290/2023</p>
<table>
<tr><th style="width:35%">Familienname</th><td>{L}</td></tr>
<tr><th>Vorname(n)</th><td>{S}</td></tr>
<tr><th>Geschlecht</th><td>männlich</td></tr>
<tr><th>Geburtstag</th><td>{D['sib_dob']}</td></tr>
<tr><th>Geburtsort</th><td>Frankfurt am Main</td></tr>
<tr><th>Mutter</th><td>{FULL_M}, geb. Schneider</td></tr>
<tr><th>Vater</th><td>{FULL_F}</td></tr>
</table>
{signature('Der Standesbeamte (Siegel)', 'Frankfurt am Main, 19.06.2023')}
"""], note="Copy of the sibling's birth certificate.")

# 05 residence document (card)
emit("05_residence_permit_Aufenthaltsdokument-GB_" + F, "residence_permit", "B", "png", [f"""
<p style="font-size:6pt"><b>BUNDESREPUBLIK DEUTSCHLAND · AUFENTHALTSDOKUMENT-GB</b><br/>Artikel 50 EUV / Austrittsabkommen (MUSTER)</p>
<table style="font-size:5.5pt">
<tr><th>Name</th><td>{L}</td></tr><tr><th>Vornamen</th><td>{F}</td></tr>
<tr><th>Geburtsdatum</th><td>{D['f_dob']}</td></tr><tr><th>Staatsang.</th><td>GBR (britisch)</td></tr>
<tr><th>Gültig bis</th><td>14.09.2031</td></tr><tr><th>Anmerkungen</th><td>Erwerbstätigkeit gestattet</td></tr>
<tr><th>Ausstellende Behörde</th><td>Ausländerbehörde Frankfurt am Main</td></tr>
</table>
<p style="font-size:5pt">Dok.-Nr. Y0MUSTER7 · Wohnort: {D['city']}</p>
"""], size=(243, 153), margin=10, wm_size=22, dpi=330, note="UK citizen after Brexit → non-EU → residence document required.")

# 06 foreign employment
emit("06_foreign_employment_Entsendebescheinigung_" + M, "foreign_employment", "A", "pdf", [EMP("20.01.2026", "Bestätigung des Arbeitsverhältnisses während einer Auslandsentsendung") + f"""
<p>Wir bestätigen, dass Frau <b>{FULL_M}</b>, geb. {D['m_dob']}, seit dem 01.09.2019 in einem unbefristeten Arbeitsverhältnis
(Vollzeit, 40 Stunden/Woche) mit unserem Unternehmen in Frankfurt am Main steht.</p>
<p>Vom <b>01.04.2025 bis 30.06.2025</b> war Frau {L} vorübergehend in unsere Niederlassung in <b>Wien (Österreich)</b> entsandt.
Das deutsche Arbeitsverhältnis bestand in dieser Zeit fort; es galten die deutschen Rechtsvorschriften über soziale Sicherheit
(Entsendebescheinigung A1 Nr. A1-2025-04711).</p>
<p>Das Arbeitsentgelt wurde unverändert in Deutschland abgerechnet und versteuert.</p>
{EMP_SIG('20.01.2026')}"""], note="Temporary posting abroad with continuing German employment.")

# 07 parental leave
emit("07_parental_leave_cert_Elternzeitbestaetigung_" + M, "parental_leave_cert", "A", "pdf", [EMP("16.04.2026", "Bestätigung der Elternzeit", "PA-2207") + f"""
<p>Sehr geehrte Frau {L},</p>
<p>wir bestätigen den Eingang Ihres Elternzeitverlangens vom 06.04.2026 für Ihr Kind <b>{FULL_C}</b>, geboren am {D['child_dob']}.</p>
<table><tr><th>Mutterschutzfrist nach der Geburt</th><td>25.03.2026 – 29.07.2026</td></tr>
<tr><th>Elternzeit</th><td><b>30.07.2026 – 24.03.2027</b></td></tr>
<tr><th>Teilzeit während der Elternzeit</th><td>ab 25.01.2027 mit 20 Wochenstunden (separat vereinbart)</td></tr></table>
<p>Ihr Arbeitsverhältnis besteht während der Elternzeit fort.</p>
{EMP_SIG('16.04.2026')}"""], note="Employer confirms Elternzeit for the claimed months.")

# 08 benefits before birth (Krankengeld)
emit("08_benefits_proof_Krankengeld_vor_Geburt_" + M, "benefits_proof", "A", "pdf", [INS(f"{FULL_M}<br/>{ADDR}", "02.12.2025", "Bescheinigung über den Bezug von Krankengeld", f"KV-Nr. {D['m_kvnr']}") + f"""
<p>Sehr geehrte Frau {L},</p>
<p>zur Vorlage bei der Elterngeldstelle bescheinigen wir Ihnen folgende Entgeltersatzleistung:</p>
<table><tr><th>Leistung</th><th>Zeitraum</th><th>Kalendertage</th><th class="r">Tagessatz (netto)</th><th class="r">Gesamt</th></tr>
<tr><td>Krankengeld (§ 44 SGB V)</td><td>27.10.2025 – 14.11.2025</td><td>19</td><td class="r">{eur(98.60)}</td><td class="r">{eur(1873.40)}</td></tr></table>
<p>Grund der Arbeitsunfähigkeit: schwangerschaftsbedingte Erkrankung (siehe ärztliche Bescheinigung).</p>
<p>Mit freundlichen Grüßen<br/>{D['insurer']}</p>"""], note="Income-replacement benefit before the birth (field 12).")

# 09 under-35 € self-employment
emit("09_under35_proof_EUeR_Nebengewerbe_" + M, "under35_proof", "A", "pdf", [f"""
<h1>Einnahmenüberschussrechnung 2025</h1>
<p>Steuerpflichtige: <b>{FULL_M}</b>, {ADDR} · Steuer-ID {D['m_tax']}<br/>
Tätigkeit: Kleingewerbe „Handgemachte Grußkarten“ (Online-Verkauf), Kleinunternehmerin nach § 19 UStG</p>
<table><tr><th>Position</th><th class="r">Betrag</th></tr>
<tr><td>Betriebseinnahmen</td><td class="r">{eur(1184.00)}</td></tr>
<tr><td>Materialkosten</td><td class="r">{eur(-561.50)}</td></tr>
<tr><td>Plattform- und Versandgebühren</td><td class="r">{eur(-310.50)}</td></tr>
<tr><th>Gewinn 2025</th><th class="r">{eur(312.00)}</th></tr>
<tr><td>durchschnittlich je Monat</td><td class="r"><b>{eur(26.00)}</b></td></tr></table>
<p>Der monatliche Gewinn aus selbständiger Tätigkeit liegt damit unter 35 € (vereinfachte Ermittlung nach § 2b Abs. 1 Satz 2 BEEG).</p>
{signature(FULL_M, 'Frankfurt am Main, 28.02.2026')}"""], note="Side-business profit below 35 €/month.")

# 10 maternity benefit certificate from the insurer
emit("10_shift_maternity_cert_Mutterschaftsgeld_" + M, "shift_maternity_cert", "A", "pdf", [INS(f"{FULL_M}<br/>{ADDR}", "05.08.2026", "Bescheinigung über Mutterschaftsgeld zur Vorlage bei der Elterngeldstelle", f"KV-Nr. {D['m_kvnr']}") + f"""
<p>Sehr geehrte Frau {L},</p>
<p>für die Geburt Ihres Kindes <b>{FULL_C}</b> am {D['child_dob']} haben Sie Mutterschaftsgeld nach § 24i SGB V erhalten:</p>
<table><tr><th>Zeitraum</th><th>Kalendertage</th><th class="r">Tagessatz</th><th class="r">Gesamt</th></tr>
<tr><td>25.03.2026 – 29.07.2026 (Schutzfrist verlängert wegen Frühgeburt)</td><td>127</td><td class="r">{eur(13.00)}</td><td class="r">{eur(1651.00)}</td></tr></table>
<p>Errechneter Entbindungstermin: {D['due']}. Den Arbeitgeberzuschuss bescheinigt Ihr Arbeitgeber gesondert.</p>
<p>Mit freundlichen Grüßen<br/>{D['insurer']}</p>"""], note="Maternity benefit (Mutterschaftsgeld) from the health insurer.")

# 11 pregnancy-related illness (scan)
emit("11_shift_illness_cert_aerztliche_Bescheinigung_" + M, "shift_illness_cert", "A", "png", [letterhead(
    "Dr. med. Sabine Muster – Frauenärztin (fiktiv)", "Leipziger Straße 99, 60487 Frankfurt am Main", "Zur Vorlage bei der Elterngeldstelle", "20.11.2025",
    "Ärztliche Bescheinigung über eine schwangerschaftsbedingte Erkrankung") + f"""
<p>Frau <b>{FULL_M}</b>, geb. {D['m_dob']}, war vom <b>15.09.2025 bis 14.11.2025</b> aufgrund einer
<b>schwangerschaftsbedingten Erkrankung</b> (Hyperemesis gravidarum) arbeitsunfähig.</p>
<p>Die Erkrankung führte zu einem Einkommensrückgang (Entgeltfortzahlung bis 26.10.2025, danach Krankengeld).
Diese Monate sollen nach § 2b Abs. 1 Satz 2 Nr. 3 BEEG bei der Bestimmung des Bemessungszeitraums unberücksichtigt bleiben.</p>
{signature('Dr. med. Sabine Muster (Stempel)', 'Frankfurt am Main, 20.11.2025')}"""], note="Medical certificate for a pregnancy-related illness (shift fact d).")

# 12 Elterngeld notice for the older child
emit("12_shift_eg_notice_Elterngeldbescheid_" + S, "shift_eg_notice", "A", "pdf", [letterhead(EG_OFFICE, EG_ADDR, f"{FULL_M}<br/>{ADDR}", "15.08.2023", "Bescheid über Elterngeld", "EG-6-2023-0815") + f"""
<p>Sehr geehrte Frau {L},</p>
<p>auf Ihren Antrag vom 20.06.2023 wird Ihnen für Ihr Kind <b>{FULL_S}</b>, geboren am {D['sib_dob']}, Elterngeld bewilligt:</p>
<table><tr><th>Lebensmonate</th><th>Zeitraum</th><th>Art</th><th class="r">Monatsbetrag</th></tr>
<tr><td>1 – 12</td><td>10.06.2023 – 09.06.2024</td><td>Basiselterngeld</td><td class="r">{eur(1800.00)}</td></tr></table>
<p>Bemessungsgrundlage: durchschnittliches Einkommen {eur(2820.14)} netto monatlich.</p>
<p>Rechtsbehelfsbelehrung: Gegen diesen Bescheid kann innerhalb eines Monats Widerspruch erhoben werden.</p>
<p>Mit freundlichen Grüßen<br/>Ihre Elterngeldstelle</p>"""], note="Elterngeld notice for the older child (shift fact e).")

# 13 payslips (12 months) + one photographed payslip
def payslip(month: str, gross: float, note: str = "") -> str:
    k = gross / D["gross"]
    tax, kv, rv, av, pv = 806.33 * k, 410.40 * k, 446.40 * k, 62.40 * k, 81.60 * k
    net = gross - tax - kv - rv - av - pv
    return f"""
<h1>Verdienstabrechnung {month}</h1>
<p><b>{D['employer']}</b> · <span class="small">{D['emp_addr']} · Pers.-Nr. 004711</span></p>
<p>{FULL_M} · {ADDR}<br/><span class="small">Steuer-ID {D['m_tax']} · Steuerklasse IV · Kinderfreibeträge 0,5 · Konfession – · KV: {D['insurer']} · SV-Nr. 12 120790 S 017</span></p>
<table><tr><th>Bezüge</th><th class="r">Betrag</th></tr>
<tr><td>Gehalt{(' – ' + note) if note else ''}</td><td class="r">{eur(gross)}</td></tr>
<tr><th>Gesamtbrutto</th><th class="r">{eur(gross)}</th></tr></table>
<table style="margin-top:6pt"><tr><th>Abzüge</th><th class="r">Betrag</th></tr>
<tr><td>Lohnsteuer</td><td class="r">{eur(tax)}</td></tr><tr><td>Solidaritätszuschlag</td><td class="r">{eur(0)}</td></tr>
<tr><td>Krankenversicherung</td><td class="r">{eur(kv)}</td></tr><tr><td>Rentenversicherung</td><td class="r">{eur(rv)}</td></tr>
<tr><td>Arbeitslosenversicherung</td><td class="r">{eur(av)}</td></tr><tr><td>Pflegeversicherung</td><td class="r">{eur(pv)}</td></tr>
<tr><th>Nettobezüge / Auszahlungsbetrag</th><th class="r">{eur(net)}</th></tr></table>
<p class="small">Überweisung an {D['m_iban']} · {D['bank']}</p>"""

months = ["März 2025", "April 2025", "Mai 2025", "Juni 2025", "Juli 2025", "August 2025", "September 2025", "Oktober 2025", "November 2025", "Dezember 2025", "Januar 2026", "Februar 2026"]
slips = []
for mth in months:
    if mth == "Oktober 2025":
        slips.append(payslip(mth, round(D["gross"] * 26 / 31, 2), "Entgeltfortzahlung bis 26.10."))
    elif mth == "November 2025":
        slips.append(payslip(mth, round(D["gross"] * 16 / 30, 2), "ab 15.11. (vorher Krankengeld)"))
    else:
        slips.append(payslip(mth, D["gross"]))
emit("13_payslips_Gehaltsabrechnungen_03-2025_bis_02-2026_" + M, "payslips", "A", "pdf", slips, note="12 monthly payslips of the assessment period (one page each).")
emit("13b_payslips_Foto_Gehaltsabrechnung_02-2026_" + M, "payslips", "A", "jpg", [payslip("Februar 2026", D["gross"])], dpi=120, note="One payslip as a phone-photo JPG.")

# 14 maternity protection period (employer)
emit("14_maternity_period_cert_Mutterschutzfristen_" + M, "maternity_period_cert", "A", "pdf", [EMP("06.08.2026", "Arbeitgeberbescheinigung über Beginn und Ende der Mutterschutzfrist und den Zuschuss zum Mutterschaftsgeld") + f"""
<table><tr><th style="width:45%">Arbeitnehmerin</th><td>{FULL_M}, geb. {D['m_dob']}</td></tr>
<tr><th>Errechneter Entbindungstermin</th><td>{D['due']}</td></tr>
<tr><th>Tag der Entbindung</th><td>{D['child_dob']} (Frühgeburt)</td></tr>
<tr><th>Beginn der Mutterschutzfrist</th><td>25.03.2026</td></tr>
<tr><th>Ende der Mutterschutzfrist</th><td>29.07.2026 (12 Wochen + nicht in Anspruch genommene Tage vor der Geburt)</td></tr>
<tr><th>Arbeitgeberzuschuss zum Mutterschaftsgeld (§ 20 MuSchG)</th><td>{eur(85.27)} kalendertäglich</td></tr></table>
{EMP_SIG('06.08.2026')}"""], note="Employer certificate on start/end of maternity protection.")

# 15 part-time certificate (part III)
emit("15_parttime_cert_Arbeitgeberbescheinigung_Teilzeit_" + M, "parttime_cert", "A", "pdf", [EMP("10.01.2027", "Arbeitgeberbescheinigung – Teil III: Arbeitszeit während des Elterngeldbezugs") + f"""
<p>Für Frau <b>{FULL_M}</b>, geb. {D['m_dob']}, bescheinigen wir:</p>
<table><tr><th>Teilzeit während der Elternzeit</th><td>ab <b>25.01.2027</b></td></tr>
<tr><th>Vereinbarte wöchentliche Arbeitszeit</th><td><b>20 Stunden</b></td></tr>
<tr><th>Voraussichtliches Bruttoentgelt</th><td>{eur(2400.00)} monatlich</td></tr>
<tr><th>Befristet bis</th><td>24.03.2027</td></tr></table>
{EMP_SIG('10.01.2027')}"""], note="Part-time work during Elterngeld months with agreed hours.")

# 16 paid leave during Elterngeld months
emit("16_vacation_cert_Urlaubsbescheinigung_" + M, "vacation_cert", "A", "pdf", [EMP("03.07.2026", "Bescheinigung über bezahlten Erholungsurlaub während des Elterngeldbezugs") + f"""
<p>Frau <b>{FULL_M}</b>, geb. {D['m_dob']}, nimmt Resturlaub aus dem Jahr 2025 im Anschluss an die Mutterschutzfrist:</p>
<table><tr><th>Urlaub von – bis</th><td><b>30.07.2026 – 12.08.2026</b></td></tr>
<tr><th>Urlaubstage</th><td>10 Arbeitstage</td></tr>
<tr><th>Fortgezahltes Bruttoentgelt</th><td>{eur(2181.82)}</td></tr></table>
<p>Die Elternzeit beginnt danach am 13.08.2026.</p>
{EMP_SIG('03.07.2026')}"""], note="Paid leave in an Elterngeld month.")

# 17 training (father)
emit("17_training_proof_Weiterbildung_" + F, "training_proof", "B", "pdf", [letterhead(
    "IHK-Bildungszentrum Rhein-Main (fiktiv)", "Börsenstraße 77, 60313 Frankfurt am Main", f"{FULL_F}<br/>{ADDR}", "01.09.2026",
    "Teilnahmebestätigung – berufsbegleitender Zertifikatslehrgang") + f"""
<p>Herr <b>{FULL_F}</b>, geb. {D['f_dob']}, nimmt am Lehrgang <b>„Cloud Solution Architect (IHK)“</b> teil.</p>
<table><tr><th>Zeitraum</th><td>07.09.2026 – 26.02.2027</td></tr>
<tr><th>Umfang</th><td>8 Unterrichtsstunden pro Woche (abends / Samstag)</td></tr>
<tr><th>Vergütung</th><td>keine (Teilnahmegebühr selbst getragen)</td></tr></table>
{signature('Lehrgangsleitung (Stempel)', 'Frankfurt am Main, 01.09.2026')}"""], note="Training during Elterngeld months.")

# 18 benefits during Elterngeld (father)
emit("18_benefits_during_proof_Krankengeld_" + F, "benefits_during_proof", "B", "pdf", [INS(f"{FULL_F}<br/>{ADDR}", "05.01.2027", "Bescheinigung über Krankengeld (Wahltarif Selbständige)", f"KV-Nr. {D['f_kvnr']}") + f"""
<p>Sehr geehrter Herr {L},</p>
<p>als freiwillig versichertem Selbständigen mit Krankengeldanspruch zahlten wir Ihnen:</p>
<table><tr><th>Leistung</th><th>Zeitraum</th><th class="r">Tagessatz</th><th class="r">Gesamt</th></tr>
<tr><td>Krankengeld</td><td>01.12.2026 – 14.12.2026</td><td class="r">{eur(112.40)}</td><td class="r">{eur(1573.60)}</td></tr></table>
<p>Diese Bescheinigung dient zur Vorlage bei der Elterngeldstelle.</p>
<p>Mit freundlichen Grüßen<br/>{D['insurer']}</p>"""], note="Income-replacement benefit during an Elterngeld month (field 14).")

# 19 partnership bonus hours (employer) + self-declaration (TXT)
emit("19_pb_hours_cert_Partnerschaftsbonus_Arbeitszeit_" + M, "pb_hours_cert", "A", "pdf", [EMP("01.03.2027", "Bestätigung der Arbeitszeit für den Partnerschaftsbonus") + f"""
<p>Wir bestätigen, dass Frau <b>{FULL_M}</b>, geb. {D['m_dob']}, im Zeitraum</p>
<p class="box"><b>25.03.2027 – 24.07.2027</b> (13. bis 16. Lebensmonat des Kindes {FULL_C})</p>
<p>mit einer vereinbarten Arbeitszeit von <b>28 Wochenstunden</b> beschäftigt ist (zulässiger Rahmen 24–32 Stunden).</p>
{EMP_SIG('01.03.2027')}"""], note="Employer confirms 24–32 h in the bonus months.")

emit_txt("19b_pb_hours_cert_Eigenerklaerung_Selbststaendig_" + F, "pb_hours_cert", "B", f"""
Eigenerklärung zur Arbeitszeit während des Partnerschaftsbonus

Name: {FULL_F}
Geburtsdatum: {D['f_dob']}
Anschrift: {ADDR}
Steuer-ID: {D['f_tax']}
Tätigkeit: selbständiger Webentwickler (freiberuflich, seit 2018)

Kind: {FULL_C}, geboren am {D['child_dob']}

Ich erkläre, dass ich im Zeitraum 25.03.2027 bis 24.07.2027 (13. bis 16. Lebensmonat)
durchschnittlich 30 Stunden pro Woche selbständig tätig sein werde (nicht weniger als 24 und
nicht mehr als 32 Wochenstunden). Nach Ablauf der Bezugszeit weise ich die tatsächliche
Arbeitszeit nach (z. B. Zeiterfassung, Projektabrechnungen).

Frankfurt am Main, 01.03.2027
{FULL_F}
""", note="Self-employed parents confirm the hours themselves (plain text file).")

# 20 benefits after the birth (employer supplement)
emit("20_replacement_proof_Arbeitgeberzuschuss_nach_Geburt_" + M, "replacement_proof", "A", "pdf", [EMP("06.08.2026", "Bescheinigung über Leistungen nach der Geburt (Arbeitgeberzuschuss zum Mutterschaftsgeld)") + f"""
<p>Für Frau <b>{FULL_M}</b> haben wir nach der Geburt ihres Kindes am {D['child_dob']} folgende Leistungen gezahlt:</p>
<table><tr><th>Leistung</th><th>Zeitraum</th><th class="r">kalendertäglich</th><th class="r">Gesamt</th></tr>
<tr><td>Zuschuss zum Mutterschaftsgeld (§ 20 MuSchG)</td><td>25.03.2026 – 29.07.2026</td><td class="r">{eur(85.27)}</td><td class="r">{eur(10829.29)}</td></tr></table>
<p>Daneben wurde kein Arbeitsentgelt gezahlt.</p>
{EMP_SIG('06.08.2026')}"""], note="Benefits received after the birth (Anlage, fields E/F).")

# 21/22 self-employed income evidence (Anlage G/GuN)
emit("21_self_income_proof_Einkommensteuerbescheid_2025_" + L, "self_income_proof", "shared", "pdf", [letterhead(
    "Finanzamt Frankfurt am Main III (MUSTER)", "Musterallee 5, 60308 Frankfurt am Main", f"{FULL_F} und {FULL_M}<br/>{ADDR}", "14.07.2026",
    "Bescheid für 2025 über Einkommensteuer (Zusammenveranlagung)", "St.-Nr. 045 812 34567") + f"""
<p class="small">Steuer-ID Ehemann: {D['f_tax']} · Steuer-ID Ehefrau: {D['m_tax']}</p>
<table><tr><th>Einkünfte</th><th class="r">Ehemann ({F})</th><th class="r">Ehefrau ({M})</th></tr>
<tr><td>aus selbständiger Arbeit (Webentwicklung)</td><td class="r">{eur(57050.00)}</td><td class="r">–</td></tr>
<tr><td>aus Gewerbebetrieb (Kleingewerbe)</td><td class="r">–</td><td class="r">{eur(312.00)}</td></tr>
<tr><td>aus nichtselbständiger Arbeit</td><td class="r">–</td><td class="r">{eur(48714.84)}</td></tr>
<tr><th>Summe der Einkünfte</th><th class="r" colspan="2">{eur(106076.84)}</th></tr>
<tr><td>zu versteuerndes Einkommen</td><td class="r" colspan="2">{eur(89412.00)}</td></tr>
<tr><td>festgesetzte Einkommensteuer</td><td class="r" colspan="2">{eur(20734.00)}</td></tr></table>
<p>Der Bescheid ist nach § 165 AO teilweise vorläufig.</p>"""], note="Tax assessment – evidence for Guy's self-employed profit (Anlage GuN) and both tax IDs.")

emit("22_self_income_proof_EUeR_2025_Selbststaendig_" + F, "self_income_proof", "B", "pdf", [f"""
<h1>Einnahmenüberschussrechnung 2025</h1>
<p>Steuerpflichtiger: <b>{FULL_F}</b>, {ADDR} · Steuer-ID {D['f_tax']}<br/>Tätigkeit: freiberuflicher Webentwickler (§ 18 EStG), seit 01.03.2018</p>
<table><tr><th>Position</th><th class="r">Betrag</th></tr>
<tr><td>Betriebseinnahmen (netto)</td><td class="r">{eur(78400.00)}</td></tr>
<tr><td>Abschreibungen (Hardware)</td><td class="r">{eur(-2150.00)}</td></tr>
<tr><td>Arbeitszimmer / Coworking</td><td class="r">{eur(-4800.00)}</td></tr>
<tr><td>Software, Lizenzen, Cloud</td><td class="r">{eur(-6900.00)}</td></tr>
<tr><td>Fortbildung, Fachliteratur</td><td class="r">{eur(-1300.00)}</td></tr>
<tr><td>Kranken- und Pflegeversicherung (nicht Betriebsausgabe, nachrichtlich)</td><td class="r">({eur(7380.00)})</td></tr>
<tr><td>Sonstige Betriebsausgaben</td><td class="r">{eur(-6200.00)}</td></tr>
<tr><th>Gewinn 2025</th><th class="r">{eur(57050.00)}</th></tr></table>
{signature(FULL_F, 'Frankfurt am Main, 31.03.2026')}"""], note="Self-employed profit statement (assessment period = calendar year 2025).")

# 9x extras: general documents the app can read values from
emit("90_extra_Versichertenkarte_" + M, "other", "A", "png", [f"""
<p style="font-size:7pt"><b>{D['insurer']}</b><br/>elektronische Gesundheitskarte</p>
<p style="font-size:9pt;margin-top:10pt"><b>{M} {L}</b></p>
<p style="font-size:6pt">Versichertennummer: <b>{D['m_kvnr']}</b><br/>Geburtsdatum: {D['m_dob']}<br/>Kassennummer 105 999 999 · gültig bis 12/2030</p>
"""], size=(243, 153), margin=12, wm_size=22, dpi=330, note="Health insurance card – insurer and insurance number.")

emit_txt("91_extra_Kontobestaetigung_" + F, "other", "B", f"""
Von: service@mainbank-fiktiv.example
An: {F.lower()}.{L.lower()}@example.org
Betreff: Bestätigung Ihrer Kontoverbindung

Sehr geehrter Herr {L},

hiermit bestätigen wir Ihre Kontoverbindung bei der {D['bank']}:

Kontoinhaber: {FULL_F}
IBAN: {D['f_iban']}
BIC: {D['bic']}
Kontoart: Girokonto

Mit freundlichen Grüßen
Ihr Kundenservice der {D['bank']}
""", note="Bank details (e-mail saved as text).")

# ================================================================ other scenarios (do not fit the family above)
ALT = "other-scenarios"
emit("A1_adoption_order_Annahmebeschluss", "adoption_order", "B", "pdf", [f"""
<h1>Amtsgericht Frankfurt am Main (MUSTER)</h1><p class="small">Familiengericht · Az. 455 F 1234/26 AD</p>
<h2>Beschluss</h2>
<p>In der Adoptionssache betreffend das Kind <b>{FULL_C}</b>, geboren am {D['child_dob']},</p>
<p>wird ausgesprochen: Das Kind wird von <b>{FULL_F}</b>, geb. {D['f_dob']}, wohnhaft {ADDR}, als Kind angenommen
(Stiefkindadoption, §§ 1741 ff. BGB). Das Kind erhält den Familiennamen {L}.</p>
<p>Der Beschluss ist mit der Zustellung an den Annehmenden wirksam (Zustellung am 22.06.2026).</p>
{signature('Richterin am Amtsgericht', 'Frankfurt am Main, 18.06.2026')}"""], folder=ALT, note="Alternative scenario: step-child adoption.")

emit("A2_adoption_care_Bestaetigung_Adoptionspflege", "adoption_care", "shared", "pdf", [letterhead(
    "Jugendamt der Stadt Frankfurt am Main – Adoptionsvermittlung (MUSTER)", "Musterstraße 20, 60311 Frankfurt am Main", f"{FULL_F} und {FULL_M}<br/>{ADDR}", "12.05.2026",
    "Bestätigung über die Aufnahme eines Kindes mit dem Ziel der Annahme (Adoptionspflege)") + f"""
<p>Wir bestätigen, dass das Kind <b>{FULL_C}</b>, geboren am {D['child_dob']}, am <b>04.05.2026</b> mit dem Ziel der Annahme
in den Haushalt von Herrn {FULL_F} und Frau {FULL_M} aufgenommen wurde (§ 1744 BGB, Adoptionspflege).</p>
{signature('Fachdienst Adoptionsvermittlung', 'Frankfurt am Main, 12.05.2026')}"""], folder=ALT, note="Alternative scenario: child taken in for adoption.")

emit_txt("A3_other_relation_Begruendung_Grosselternteil", "other_relation", "unknown", f"""
Ausführliche Begründung – Elterngeld für Verwandte (§ 1 Abs. 4 BEEG)

Antragstellerin: Helga Schneider, geb. 02.11.1962, {ADDR}
Kind: {FULL_C}, geboren am {D['child_dob']}
Verwandtschaftsverhältnis: Großmutter (Mutter der Kindsmutter {FULL_M})

Begründung:
Die Eltern des Kindes, {FULL_M} und {FULL_F}, können das Kind seit dem 01.05.2026 wegen einer
schweren Erkrankung der Mutter und eines längeren beruflich bedingten Auslandsaufenthalts des Vaters
nicht selbst betreuen. Ich betreue und erziehe {C} seit diesem Tag in meinem Haushalt und habe meine
Erwerbstätigkeit dafür aufgegeben. Ein ärztliches Attest über die Erkrankung der Mutter liegt bei.

Frankfurt am Main, 20.05.2026
Helga Schneider
""", folder=ALT, note="Alternative scenario: grandmother cares for the child.")

emit("A4_non_custodial_Meldebescheinigung_und_Zustimmung", "non_custodial", "shared", "pdf", [
    letterhead("Bürgeramt Frankfurt am Main (MUSTER)", "Musterplatz 2, 60311 Frankfurt am Main", f"{FULL_F}<br/>{ADDR}", "10.04.2026", "Meldebescheinigung (einfache Meldebescheinigung)") + f"""
<p>Folgende Personen sind unter der Anschrift <b>{ADDR}</b> mit alleiniger Wohnung gemeldet:</p>
<table><tr><th>Name</th><th>Geburtsdatum</th><th>gemeldet seit</th></tr>
<tr><td>{FULL_F}</td><td>{D['f_dob']}</td><td>01.08.2021</td></tr>
<tr><td>{FULL_M}</td><td>{D['m_dob']}</td><td>01.08.2021</td></tr>
<tr><td>{FULL_C}</td><td>{D['child_dob']}</td><td>25.03.2026</td></tr></table>""",
    f"""<h1>Zustimmungserklärung der sorgeberechtigten Mutter</h1>
<p>Ich, <b>{FULL_M}</b>, geb. {D['m_dob']}, bin alleinige Inhaberin der elterlichen Sorge für mein Kind <b>{FULL_C}</b>,
geboren am {D['child_dob']}.</p>
<p>Ich stimme zu, dass der nicht sorgeberechtigte Vater, Herr <b>{FULL_F}</b>, der mit uns in einem Haushalt lebt,
Elterngeld für {C} beantragt und erhält (§ 1 Abs. 3 Satz 2 BEEG).</p>
{signature(FULL_M, 'Frankfurt am Main, 10.04.2026')}"""], folder=ALT, note="Alternative scenario: father without custody (2 pages).")

emit("A5_eu_institution_Beschaeftigungsnachweis_EU", "eu_institution", "B", "pdf", [letterhead(
    "Europäische Zentralbank – Generaldirektion Personal (MUSTER)", "Sonnemannstraße 20, 60314 Frankfurt am Main", f"{FULL_F}<br/>{ADDR}", "15.04.2026",
    "Bescheinigung über das Beschäftigungsverhältnis bei einer Einrichtung der Europäischen Union") + f"""
<p>Wir bestätigen, dass Herr <b>{FULL_F}</b>, geb. {D['f_dob']}, seit dem 01.10.2022 als Bediensteter auf Zeit (Senior Software Engineer)
bei der Europäischen Zentralbank beschäftigt ist. Das Beschäftigungsverhältnis unterliegt den Beschäftigungsbedingungen der EZB;
die Bezüge unterliegen der Gemeinschaftssteuer und nicht der deutschen Einkommensteuer.</p>
<p>Herr {L} erhält für sein Kind {FULL_C} <b>keine</b> Familienzulage für Elternurlaub der Organe der EU.</p>
{signature('Generaldirektion Personal', 'Frankfurt am Main, 15.04.2026')}"""], folder=ALT, note="Alternative scenario: father employed by an EU institution.")

emit("A6_single_parent_proof_Entlastungsbetrag_Alleinerziehende", "single_parent_proof", "A", "pdf", [letterhead(
    "Finanzamt Frankfurt am Main III (MUSTER)", "Musterallee 5, 60308 Frankfurt am Main", f"{FULL_M}<br/>{ADDR}", "02.06.2026",
    "Mitteilung über die Bildung der Lohnsteuerabzugsmerkmale (ELStAM)", f"Steuer-ID {D['m_tax']}") + f"""
<p>Sehr geehrte Frau {L},</p>
<p>für Sie wurden ab <b>01.04.2026</b> folgende Lohnsteuerabzugsmerkmale gebildet:</p>
<table><tr><th>Steuerklasse</th><td><b>II</b> (Entlastungsbetrag für Alleinerziehende nach § 24b EStG)</td></tr>
<tr><th>Kinderfreibetragszähler</th><td>1,0</td></tr>
<tr><th>Berücksichtigtes Kind</th><td>{FULL_C}, geb. {D['child_dob']}</td></tr></table>
<p>Mit freundlichen Grüßen<br/>Ihr Finanzamt</p>"""], folder=ALT, note="Alternative scenario: single mother with tax class II.")

emit("A7_shift_service_proof_Wehrdienst", "shift_service_proof", "B", "pdf", [letterhead(
    "Karrierecenter der Bundeswehr Mainz (MUSTER)", "Musterkaserne 1, 55122 Mainz", f"{FULL_F}<br/>{ADDR}", "10.03.2026",
    "Bescheinigung über die Ableistung eines freiwilligen Wehrdienstes") + f"""
<p>Herr <b>{FULL_F}</b>, geb. {D['f_dob']}, hat vom <b>01.07.2025 bis 31.12.2025</b> freiwilligen Wehrdienst nach § 58b Soldatengesetz geleistet.</p>
<table><tr><th>Wehrsold monatlich (netto)</th><td>{eur(1840.00)}</td></tr>
<tr><th>Dienststelle</th><td>Logistikbataillon (MUSTER), Frankfurt am Main</td></tr></table>
<p>Diese Bescheinigung dient zur Vorlage bei der Elterngeldstelle (Verschiebetatbestand Wehr-/Zivildienst).</p>
{signature('Karrierecenter der Bundeswehr', 'Mainz, 10.03.2026')}"""], folder=ALT, note="Alternative scenario: service-related period (shift facts f/g).")

emit("A8_childminding_proof_Pflegeerlaubnis_Kindertagespflege", "childminding_proof", "A", "pdf", [letterhead(
    "Jugendamt der Stadt Frankfurt am Main – Kindertagespflege (MUSTER)", "Musterstraße 20, 60311 Frankfurt am Main", f"{FULL_M}<br/>{ADDR}", "21.08.2026",
    "Erlaubnis zur Kindertagespflege nach § 43 SGB VIII / Bescheinigung nach § 23 SGB VIII") + f"""
<p>Frau <b>{FULL_M}</b>, geb. {D['m_dob']}, wird die Erlaubnis zur Kindertagespflege erteilt.</p>
<table><tr><th>Gültig</th><td>01.09.2026 – 31.08.2031</td></tr>
<tr><th>Anzahl gleichzeitig betreuter fremder Kinder</th><td>bis zu <b>5</b> (derzeit betreut: 3)</td></tr>
<tr><th>Ort der Betreuung</th><td>{ADDR}</td></tr></table>
{signature('Fachdienst Kindertagespflege', 'Frankfurt am Main, 21.08.2026')}"""], folder=ALT, note="Alternative scenario: mother works as a childminder.")

emit("A9_disability_cert_aerztliche_Bescheinigung_Kind", "disability_cert", "shared", "png", [letterhead(
    "Dr. med. Thomas Beispiel – Kinder- und Jugendarzt (fiktiv)", "Musterring 8, 60489 Frankfurt am Main", "Zur Vorlage bei der Elterngeldstelle", "15.05.2026",
    "Ärztliche Bescheinigung über eine Behinderung des Kindes") + f"""
<p>Hiermit bescheinige ich, dass bei dem Kind <b>{FULL_C}</b>, geboren am {D['child_dob']}, eine Behinderung
im Sinne von § 2 Abs. 1 SGB IX vorliegt (angeborene Hörschädigung beidseits). Ein Antrag auf Feststellung des Grades
der Behinderung wurde beim Versorgungsamt gestellt.</p>
{signature('Dr. med. Thomas Beispiel (Stempel)', 'Frankfurt am Main, 15.05.2026')}"""], folder=ALT, note="Alternative scenario: child with a disability (scan).")

emit("A10_sibling_disability_Feststellungsbescheid_GdB_" + S, "sibling_disability", "shared", "pdf", [letterhead(
    "Hessisches Amt für Versorgung und Soziales Frankfurt – Schwerbehindertenrecht (MUSTER)", EG_ADDR, f"{FULL_M} und {FULL_F} für {FULL_S}<br/>{ADDR}", "11.11.2025",
    "Feststellungsbescheid nach § 152 SGB IX", "Az. 61-2025-1111") + f"""
<p>Für <b>{FULL_S}</b>, geboren am {D['sib_dob']}, wird festgestellt:</p>
<table><tr><th>Grad der Behinderung (GdB)</th><td><b>30</b></td></tr>
<tr><th>gültig ab</th><td>01.09.2025</td></tr>
<tr><th>Funktionsbeeinträchtigung</th><td>Entwicklungsstörung der Sprache</td></tr></table>
<p>Rechtsbehelfsbelehrung: Gegen diesen Bescheid kann innerhalb eines Monats Widerspruch erhoben werden.</p>"""], folder=ALT, note="Alternative scenario: sibling with GdB 30.")

(out / "manifest.json").write_text(json.dumps(dict(
    names=dict(father=FULL_F, mother=FULL_M, child=FULL_C, sibling=FULL_S),
    data={k: v for k, v in D.items() if k != "gross"}, files=MANIFEST), indent=2, ensure_ascii=False), encoding="utf-8")
print(f"{len(MANIFEST)} documents written to {out}")
