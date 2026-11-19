"use client";
import { useMemo, useRef, useState } from "react";
import { parentName } from "@/lib/form/engine";
import { checklist } from "@/lib/form/checks";
import { needsParent } from "@/lib/form/upload-parent";
import type { ParentKey } from "@/lib/form/types";
import type { AppApi } from "./useAppState";
import { Button, Card, Explainer, Icon, fmtUSD } from "./ui";
import { ProposalCard } from "./Wizard";
import { useAdmin } from "./admin-context";

export function Documents({ api, onNext }: { api: AppApi; onNext?: () => void }) {
  const s = api.state!;
  const admin = useAdmin();
  const a = s.answers;
  const docs = useMemo(() => checklist(a, s.uploads.map((u) => ({ id: u.id, filename: u.filename, docType: u.docType, parent: u.parent }))), [a, s.uploads]);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const target = useRef<{ docType?: string; parent?: string }>({});
  const pending = s.proposals.filter((p) => p.status === "pending" && p.origin === "extraction");

  const pick = (docType?: string, parent?: string) => {
    target.current = { docType, parent };
    fileRef.current?.click();
  };
  const upload = async (file: File) => {
    setBusy(file.name);
    setMsg(null);
    await api.flush();
    const fd = new FormData();
    fd.append("file", file);
    if (target.current.docType) fd.append("docType", target.current.docType);
    if (target.current.parent) fd.append("parent", target.current.parent);
    const r = await fetch("/api/upload", { method: "POST", body: fd }).then((x) => x.json());
    setBusy(null);
    if (r.error && !r.upload) setMsg(`Upload failed: ${r.error}`);
    else setMsg(r.error ? `Stored, but extraction failed: ${r.error}` : `Read “${file.name}” – ${r.extraction?.summary ?? ""} (${fmtUSD(r.cost)})`);
    if (r.state) api.setState(r.state);
  };
  const assignParent = async (id: string, parent: ParentKey) => {
    await api.flush();
    const r = await fetch("/api/upload", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, parent }) }).then((x) => x.json());
    api.setState(r);
  };

  return (
    <div className="space-y-4">
      <Card className="flex gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-ink">
          <Icon name="paperclip" />
        </span>
        <div className="space-y-1.5 text-sm">
          <h2 className="font-semibold">Upload anything that might contain useful details</h2>
          <p className="text-muted">
            ElternPilot reads each document and <b className="text-foreground">suggests the details it finds for your form</b> – names, dates of birth, tax ID, health insurance, income, bank details and more. Nothing is entered without your say: you can check, change or reject every suggestion.
          </p>
          <p className="text-muted">
            Good examples: the birth certificate, payslips from the 12 months before the birth, the letter with your tax ID, your health insurance card, a bank statement showing your IBAN, Mutterschaftsgeld letters, an employer&apos;s confirmation of part-time work, or a tax assessment if you are self-employed. When unsure, upload it – a document that doesn&apos;t help simply adds nothing.
          </p>
        </div>
      </Card>
      {admin && (<Explainer title="What does the AI do with my documents?">
        <p>
          Images are sent to a <b>vision-capable LLM</b>, PDFs are converted to text first. The model must answer in a fixed JSON schema (<b>structured output</b>): document type, which parent it belongs to, extracted values (name, dates, IBAN, net pay…) with a confidence, and warnings (e.g. “copy of Mutterpass is not sufficient”).
        </p>
        <p>
          Extracted values <b>pre-fill empty fields</b> when the model is confident (≥ 80 %) and no other value is known. Each pre-filled field is labelled with the document it came from. When documents (or your earlier answers) disagree, nothing is filled – the field shows a dropdown and you choose. Your own entries are never overwritten, and deleting a document removes the values that came only from it. Values below the threshold or in conflict also stay listed here to accept or reject. A short summary is stored in your <b>private memory</b> so the agent can answer questions about your documents. Files stay in the local <code>.data/uploads</code> folder.
        </p>
      </Explainer>)}
      <input
        ref={fileRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,.webp,.txt"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) upload(f);
          e.target.value = "";
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" onClick={() => pick()} disabled={!!busy}>
          {busy ? `Reading ${busy}…` : "Upload a document"}
        </Button>
        <span className="text-xs text-zinc-500">PDF, JPG, PNG or TXT · max 10 MB · the AI detects the document type</span>
      </div>
      {msg && <div className="rounded-lg bg-zinc-100 px-3 py-2 text-sm dark:bg-zinc-800">{msg}</div>}
      {pending.length > 0 && (
        <div className="space-y-1.5">
          {pending.map((p) => (
            <ProposalCard key={p.id} p={p} onResolve={api.resolveProposal} />
          ))}
        </div>
      )}

      <Card>
        <h3 className="mb-2 font-semibold">Your checklist ({docs.filter((d) => d.uploaded).length}/{docs.length})</h3>
        <p className="mb-3 text-xs text-zinc-500">Generated from your answers – the paper form&apos;s checklist (page 21) filtered to what applies to your family.</p>
        {docs.length === 0 && (
          <p className="text-sm text-muted">
            Your personal checklist appears as you fill in the form. For now, upload what you already have – for example the birth certificate, payslips, the letter with your tax ID or your bank details. ElternPilot reads them and fills in the form for you.
          </p>
        )}
        <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {docs.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center gap-2 py-2 text-sm">
              {d.uploaded ? <Icon name="checkSquare" className="mt-0.5 h-4 w-4 text-success" /> : <Icon name="square" className="mt-0.5 h-4 w-4 text-subtle" />}
              <span className="min-w-0 flex-1">
                {d.label}
                {d.parent ? <span className="ml-1 rounded bg-zinc-100 px-1 text-xs dark:bg-zinc-800">{parentName(a, d.parent)}</span> : null}
                {d.de ? <span className="block text-xs italic text-zinc-500">{d.de}</span> : null}
                {d.uploadedFiles.length ? <span className="block text-xs text-teal-700 dark:text-teal-400">{d.uploadedFiles.join(", ")}</span> : null}
              </span>
              <Button className="text-xs" onClick={() => pick(d.docId, d.parent)} disabled={!!busy}>
                Upload
              </Button>
            </li>
          ))}
        </ul>
      </Card>

      {s.uploads.length > 0 && (
        <Card>
          <h3 className="mb-2 font-semibold">Uploaded files</h3>
          <ul className="space-y-2 text-sm">
            {s.uploads.map((u) => {
              const ex = u.extracted as { warnings?: string[]; fields?: { label: string; value: string }[] } | undefined;
              return (
                <li key={u.id} className="rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
                  <div className="flex flex-wrap items-center gap-2">
                    <a className="font-medium hover:underline" href={`/api/upload?id=${u.id}`} target="_blank" rel="noreferrer">
                      {u.filename}
                    </a>
                    <span className="text-xs text-zinc-500">
                      {u.docType ?? "unclassified"} {u.parent ? `· ${parentName(a, u.parent)}` : ""}
                    </span>
                    <Button
                      variant="ghost"
                      className="ml-auto text-xs"
                      onClick={async () => {
                        const r = await fetch(`/api/upload?id=${u.id}`, { method: "DELETE" }).then((x) => x.json());
                        api.setState(r);
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                  {u.security?.blocked && (
                    <div className="mt-1 rounded border border-red-300 bg-red-50 px-2 py-1 text-xs text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
                      <Icon name="shield" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" /><b>Quarantined – possible prompt injection.</b> This document contains text that tries to instruct the AI. No values were proposed and nothing was saved to memory.
                      {u.security.quotes.length > 0 && <div className="mt-0.5 italic">“{u.security.quotes[0].slice(0, 200)}”</div>}
                    </div>
                  )}
                  {needsParent(u) && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 rounded border border-amber-300 bg-warning-soft px-2 py-1.5 text-xs dark:border-amber-900">
                      <span className="text-foreground">
                        <b>Whose document is this?</b>
                        {u.personName ? <> It is about “{u.personName}”.</> : null} Its details are added to the form once you choose.
                      </span>
                      <span className="ml-auto flex gap-1.5">
                        {(["A", "B"] as ParentKey[]).map((p) => (
                          <Button key={p} className="text-xs" onClick={() => assignParent(u.id, p)}>
                            {parentName(a, p)}
                          </Button>
                        ))}
                      </span>
                    </div>
                  )}
                  {u.summary && <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{u.summary}</p>}
                  {ex?.warnings?.length ? <p className="mt-1 text-xs text-amber-700">⚠ {ex.warnings.join(" · ")}</p> : null}
                </li>
              );
            })}
          </ul>
        </Card>
      )}
      {onNext && (
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
          <span className="text-sm text-muted">{s.uploads.length ? "Done uploading for now? You can add more documents at any time." : "No documents at hand? You can add them later."}</span>
          <Button variant="primary" onClick={onNext}>
            Next: Fill in the form <Icon name="chevronRight" />
          </Button>
        </div>
      )}
      <p className="text-xs text-zinc-500">Tip: no real documents at hand? Write a short text file such as “Gehaltsabrechnung März 2026 – Anna Muster – Netto 2.580,00 €” and upload it to see the extraction in action.</p>
    </div>
  );
}
