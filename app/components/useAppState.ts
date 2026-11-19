"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { UserState } from "@/lib/store/user";
import type { Answers } from "@/lib/form/types";
import { applyAutofill, type FieldOrigin } from "@/lib/form/autofill";
import { matchUploadParents } from "@/lib/form/upload-parent";

export function useAppState() {
  const [state, setState] = useState<UserState | null>(null);
  const pending = useRef<Answers>({});
  const pendingMeta = useRef<Record<string, FieldOrigin | null>>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** Shown in the header so the user can see that edits really reach the server. */
  const [save, setSave] = useState<{ status: "idle" | "pending" | "saving" | "saved" | "error"; at?: number }>({ status: "idle" });

  const refresh = useCallback(async () => {
    const r = await fetch("/api/state", { cache: "no-store" });
    setState(await r.json());
  }, []);

  useEffect(() => {
    let alive = true;
    fetch("/api/state", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => alive && setState(d));
    return () => {
      alive = false;
    };
  }, []);

  const flush = useCallback(async () => {
    const patch = pending.current;
    const meta = pendingMeta.current;
    pending.current = {};
    pendingMeta.current = {};
    if (!Object.keys(patch).length) return;
    setSave({ status: "saving" });
    try {
      const r = await fetch("/api/state", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: patch, meta }) });
      setSave(r.ok ? { status: "saved", at: Date.now() } : { status: "error" });
    } catch {
      setSave({ status: "error" });
    }
  }, []);

  /**
   * Optimistic local update + debounced save to .data/state.json.
   * `meta` = where the values came from; omitted → typed by the user; null → no provenance (defaults).
   * The same auto-fill pass as on the server runs locally so pre-filled fields appear instantly.
   */
  const setAnswers = useCallback(
    (patch: Answers, meta?: Record<string, FieldOrigin | null>) => {
      const m: Record<string, FieldOrigin | null> = {};
      for (const k of Object.keys(patch)) m[k] = meta ? (meta[k] ?? null) : { kind: "you", label: "Your entry" };
      setState((s) => {
        if (!s) return s;
        const n: UserState = { ...s, answers: { ...s.answers, ...patch }, answerMeta: { ...s.answerMeta }, proposals: s.proposals.map((p) => ({ ...p })), uploads: s.uploads.map((u) => ({ ...u })) };
        for (const [k, v] of Object.entries(m)) {
          if (v) n.answerMeta[k] = v;
          else delete n.answerMeta[k];
        }
        matchUploadParents(n); // same pass as on the server: a typed first name can assign a waiting document
        applyAutofill(n);
        return n;
      });
      pending.current = { ...pending.current, ...patch };
      pendingMeta.current = { ...pendingMeta.current, ...m };
      setSave({ status: "pending" });
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(flush, 400);
    },
    [flush],
  );

  const setCurrentStep = useCallback((step: string) => {
    setState((s) => (s ? { ...s, currentStep: step, visitedSteps: s.visitedSteps?.includes(step) ? s.visitedSteps : [...(s.visitedSteps ?? []), step] } : s));
    fetch("/api/state", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currentStep: step }) });
  }, []);

  /** Remember that a page outside the wizard was opened (e.g. "page:documents"), without changing the current step. */
  const markVisited = useCallback((key: string) => {
    setState((s) => (s && !s.visitedSteps?.includes(key) ? { ...s, visitedSteps: [...(s.visitedSteps ?? []), key] } : s));
    fetch("/api/state", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ visited: key }) });
  }, []);

  const resolveProposal = useCallback(async (id: string, accept: boolean) => {
    await flush();
    const r = await fetch("/api/proposals", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, accept }) });
    setState(await r.json());
  }, [flush]);

  // save unsent edits when the tab is closed or hidden (normal saving is debounced by 400 ms)
  useEffect(() => {
    const save = () => {
      const patch = pending.current;
      if (!Object.keys(patch).length) return;
      const meta = pendingMeta.current;
      pending.current = {};
      pendingMeta.current = {};
      fetch("/api/state", { method: "PUT", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: patch, meta }) });
    };
    const onHide = () => document.visibilityState === "hidden" && save();
    window.addEventListener("pagehide", save);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("pagehide", save);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  const action = useCallback(async (a: "reset" | "demo" | "clearChat") => {
    await flush();
    const r = await fetch("/api/state", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: a }) });
    setState(await r.json());
  }, [flush]);

  return { state, setState, refresh, setAnswers, setCurrentStep, markVisited, resolveProposal, action, flush, save };
}

export type AppApi = ReturnType<typeof useAppState>;
