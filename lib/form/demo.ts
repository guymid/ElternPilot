// Random but formally VALID demo values for fields that are checked (IBAN checksum, Steuer-ID check digit,
// health-insurance number check digit). For demonstrations only – the numbers belong to nobody.
import type { FieldDef } from "./types";

const digits = (n: number) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");
const group4 = (s: string) => s.replace(/(.{4})/g, "$1 ").trim();

/** German IBAN with a correct mod-97 checksum. Bank code 50069999 is not assigned to a real bank. */
export function demoIban(): string {
  const blz = "50069999";
  const acct = "0" + digits(9);
  let rem = 0;
  for (const ch of blz + acct + "131400") rem = (rem * 10 + Number(ch)) % 97; // D=13 E=14 00
  const chk = 98 - rem;
  return group4(`DE${chk.toString().padStart(2, "0")}${blz}${acct}`);
}

/** Check digit of the Steuer-ID (ISO 7064 MOD 11,10). */
export function taxIdCheckDigit(first10: string): number {
  let prod = 10;
  for (const d of first10) {
    const s = (Number(d) + prod) % 10 || 10;
    prod = (s * 2) % 11;
  }
  const chk = 11 - prod;
  return chk === 10 ? 0 : chk;
}

/** True when an 11-digit Steuer-ID has the right check digit. */
export function taxIdValid(id: string): boolean {
  const d = id.replace(/\s/g, "");
  return /^[1-9]\d{10}$/.test(d) && taxIdCheckDigit(d.slice(0, 10)) === Number(d[10]);
}

/** Steuer-ID: no leading zero, exactly one digit used twice in the first 10 digits, valid check digit. */
export function demoTaxId(): string {
  const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5).slice(0, 9);
  const ten = [...pool, pool[Math.floor(Math.random() * 9)]].sort(() => Math.random() - 0.5);
  if (ten[0] === 0) ten.push(ten.shift()!);
  if (ten[0] === 0) [ten[0], ten[1]] = [ten[1], ten[0]];
  const first10 = ten.join("");
  const id = first10 + taxIdCheckDigit(first10);
  return `${id.slice(0, 2)} ${id.slice(2, 5)} ${id.slice(5, 8)} ${id.slice(8)}`;
}

/** Health-insurance number (Krankenversichertennummer): letter + 8 digits + check digit. */
export function demoInsuranceNumber(): string {
  const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  const body = digits(8);
  const all = String(letter.charCodeAt(0) - 64).padStart(2, "0") + body;
  let sum = 0;
  [...all].forEach((c, i) => {
    const p = Number(c) * (i % 2 ? 2 : 1);
    sum += Math.floor(p / 10) + (p % 10);
  });
  return `${letter}${body}${sum % 10}`;
}

/** A demo value for fields whose value must pass a validity check, otherwise undefined (no button shown). */
export function demoValueFor(field: FieldDef): string | undefined {
  if (field.type === "iban") return demoIban();
  if (field.type === "taxid") return demoTaxId();
  if (field.id === "insuranceNumber") return demoInsuranceNumber();
  return undefined;
}
