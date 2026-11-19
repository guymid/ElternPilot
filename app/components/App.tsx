"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Login } from "./Login";
import { useAppState, type AppApi } from "./useAppState";
import { Wizard, introSeen, markIntroSeen, resetIntro } from "./Wizard";
import { Chat } from "./Chat";
import { Documents } from "./Documents";
import { RagExplorer } from "./RagExplorer";
import { Trace } from "./Trace";
import { MyData } from "./MyData";
import { Learn } from "./Learn";
import { Metrics } from "./Metrics";
import { Security } from "./Security";
import { Settings } from "./Settings";
import { AdminUnlock } from "./AdminUnlock";
import { Icon, Skeleton, fmtEUR, fmtUSD, type IconName } from "./ui";
import { AdminContext } from "./admin-context";
import { estimatePlan } from "@/lib/form/estimate";
import { buildSteps } from "@/lib/form/engine";
import { activeStage, deadlineInfo, journey, stepLabel, type DeadlineInfo, type JourneyId, type JourneyStage } from "@/lib/form/phases";
import type { TraceEvent } from "@/lib/store/user";

/** Parent-facing pages: the application wizard (incl. month planner and review) and the documents. */
const USER_TABS = ["form", "documents", "mydata"] as const;
/**
 * Engineering/admin pages, grouped in the "Under the hood" menu. They appear only after the admin password was
 * entered (checked on the server by /api/admin). The password hides the pages and protects saving the settings;
 * the read-only API routes behind the other pages are not locked.
 */
const HOOD_TABS: { id: string; label: string; icon: IconName; hint: string; group: "inspect" | "configure" }[] = [
  { id: "learn", label: "How it works", icon: "learn", hint: "The AI concepts in this app", group: "inspect" },
  { id: "trace", label: "Agent trace", icon: "search", hint: "Every LLM and tool call", group: "inspect" },
  { id: "rag", label: "Knowledge (RAG)", icon: "book", hint: "Sources, chunks, search, evals", group: "inspect" },
  { id: "metrics", label: "Metrics", icon: "chart", hint: "Cost, latency, quality", group: "inspect" },
  { id: "security", label: "Security", icon: "shield", hint: "Prompt-injection defense", group: "inspect" },
  { id: "settings", label: "Settings", icon: "settings", hint: "Models and generation – for every user", group: "configure" },
];
const HOOD_GROUPS = [
  { id: "inspect", title: "Learn & inspect" },
  { id: "configure", title: "Configure" },
] as const;
const LAST_ADMIN_KEY = "ep-last-admin";
const isAdminTab = (t: string) => HOOD_TABS.some((h) => h.id === t);
/** Old tab ids that are now steps of the wizard. */
const STEP_ALIASES: Record<string, string> = { planner: "plan", review: "review" };

/** The tab named in the URL hash (so a reload keeps the tab), else the application. Admin pages only for admins. */
function initialTab(admin: boolean): string {
  const h = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
  return (USER_TABS as readonly string[]).includes(h) || (admin && isAdminTab(h)) ? h : "form";
}

/** Demo login gate: shows the login form until a user name is set, then the app with that user's saved data. */
export function App() {
  const [session, setSession] = useState<{ user: string | null; admin?: boolean; resumed?: boolean } | undefined>();
  useEffect(() => {
    fetch("/api/login", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { user: string | null; admin?: boolean }) => setSession({ user: d.user, admin: !!d.admin }))
      .catch(() => setSession({ user: null }));
  }, []);
  if (!session) return <LoadingScreen />;
  if (!session.user) return <Login onLogin={(user, resumed) => setSession({ user, resumed })} />;
  return <Workspace key={session.user} user={session.user} resumed={session.resumed} initialAdmin={!!session.admin} />;
}

function LoadingScreen() {
  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-4 p-4" aria-busy="true" aria-label="Loading ElternPilot">
      <div className="h-14 animate-pulse rounded-card bg-surface" />
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <div className="h-80 animate-pulse rounded-card bg-surface" />
        <div className="space-y-4 rounded-card bg-surface p-5">
          <Skeleton lines={2} />
          <Skeleton lines={5} />
        </div>
      </div>
    </div>
  );
}

const readPref = (k: string) => {
  try {
    return window.localStorage.getItem(k);
  } catch {
    return null;
  }
};
const writePref = (k: string, v: string) => {
  try {
    window.localStorage.setItem(k, v);
  } catch {
    /* private mode – preference is not kept */
  }
};

/** Entry in UserState.visitedSteps once the Documents page has been opened. */
const DOCS_VISITED = "page:documents";

function Workspace({ user, resumed, initialAdmin }: { user: string; resumed?: boolean; initialAdmin: boolean }) {
  const api = useAppState();
  const [welcome, setWelcome] = useState(resumed);
  const [admin, setAdmin] = useState(initialAdmin);
  const [tab, setTab] = useState(() => initialTab(initialAdmin));
  // open = the password dialog is shown; `then` = the admin tab to open once the password was correct
  const [unlock, setUnlock] = useState<{ then: string } | null>(null);
  const [ask, setAsk] = useState<string | null>(null);
  const [live, setLive] = useState<TraceEvent[]>([]);
  const [chatOpen, setChatOpen] = useState(false); // overlay on small screens
  const [chatHidden, setChatHidden] = useState(() => typeof window !== "undefined" && readPref("ep-chat-hidden") === "1"); // collapsed column on large screens
  const [deadlineDismissed, setDeadlineDismissed] = useState(false);
  const [wizardKey, setWizardKey] = useState(0);
  // the welcome screen: shown once, to a user with no data yet; leaving it by any route ends it
  const [introDone, setIntroDone] = useState(introSeen);
  const [toast, setToast] = useState<string | null>(null);
  // Settings reports unsaved changes here, so leaving the page can ask first (a ref: read in click handlers only)
  const settingsDirty = useRef(false);
  const onSettingsDirty = useCallback((d: boolean) => {
    settingsDirty.current = d;
  }, []);
  const s = api.state;
  const est = useMemo(() => (s ? estimatePlan(s.answers) : null), [s]);
  // review errors are only shown once the user has opened the Documents page (or uploaded something)
  const docsVisited = !!s && (s.uploads.length > 0 || !!s.visitedSteps?.includes(DOCS_VISITED));
  const stages = useMemo(() => (s ? journey(s.answers, s.uploads.map((u) => ({ id: u.id, filename: u.filename, docType: u.docType, parent: u.parent })), docsVisited) : []), [s, docsVisited]);
  const dl = useMemo(() => (s ? deadlineInfo(s.answers) : null), [s]);
  const sessionCost = live.filter((e) => e.type === "final").reduce((x, e) => x + Number(e.cost ?? 0), 0);
  const showIntro = !!s && tab === "form" && !introDone && Object.keys(s.answerMeta ?? {}).length === 0 && s.uploads.length === 0;
  // the application counts as in progress as soon as the welcome screen is on screen
  useEffect(() => {
    if (showIntro) markIntroSeen();
  }, [showIntro]);
  const markVisited = api.markVisited;
  useEffect(() => {
    if (tab === "documents" && s && !docsVisited) markVisited(DOCS_VISITED);
  }, [tab, s, docsVisited, markVisited]);

  // old links (#planner, #review) open the matching wizard step
  useEffect(() => {
    const h = window.location.hash.replace("#", "");
    if (s && STEP_ALIASES[h]) {
      api.setCurrentStep(STEP_ALIASES[h]);
      history.replaceState(null, "", "#form");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!!s]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);
  if (!s) return <LoadingScreen />;

  const askAgent = (m: string) => {
    setAsk(m);
    setChatOpen(true);
    if (chatHidden) toggleChat(false);
  };
  /** Leaving Settings with unsaved changes asks first. */
  const canLeave = () => {
    if (tab !== "settings" || !settingsDirty.current) return true;
    if (!confirm("You have unsaved changes in Settings. Leave without saving?")) return false;
    settingsDirty.current = false;
    return true;
  };
  const openTab = (t: string) => {
    if (t !== tab && !canLeave()) return;
    if (isAdminTab(t)) writePref(LAST_ADMIN_KEY, t);
    if (STEP_ALIASES[t]) {
      api.setCurrentStep(STEP_ALIASES[t]);
      t = "form";
    }
    setTab(t);
    setIntroDone(true);
    history.replaceState(null, "", `#${t}`);
    window.scrollTo({ top: 0 });
  };
  // a link to an admin tab asks for the admin password first
  const goTab = (t: string) => (isAdminTab(t) && !admin ? setUnlock({ then: t }) : openTab(t));
  const leaveAdmin = async () => {
    if (!canLeave()) return;
    await fetch("/api/admin", { method: "DELETE" });
    setAdmin(false);
    if (isAdminTab(tab)) openTab("form");
    setToast("Admin pages hidden. Use “Admin area” in your user menu to come back.");
  };
  /** The admin page used last (How it works the first time). */
  const lastAdminTab = () => {
    const t = readPref(LAST_ADMIN_KEY) ?? "";
    return isAdminTab(t) ? t : "learn";
  };
  /** Delete everything and return to the screen a new user sees right after login. */
  const startOver = async () => {
    await api.action("reset");
    resetIntro();
    setWelcome(false);
    setDeadlineDismissed(false);
    setLive([]);
    setWizardKey((k) => k + 1);
    goTab("form");
    setIntroDone(false); // after goTab, which ends the welcome screen: show it again
  };
  const toggleChat = (hidden: boolean) => {
    setChatHidden(hidden);
    writePref("ep-chat-hidden", hidden ? "1" : "0");
  };
  const steps = buildSteps(s.answers);
  const visible = steps.filter((x) => x.visible);
  const current = visible.find((x) => x.key === s.currentStep) ?? visible[0];
  // no stage is highlighted on the welcome screen
  const stage = showIntro ? null : activeStage(tab, current?.step.id);
  const openStage = (id: JourneyId) => {
    if (!canLeave()) return;
    if (id === "documents") return goTab("documents");
    if (id === "plan") return (api.setCurrentStep("plan"), goTab("form"));
    if (id === "review") return (api.setCurrentStep("review"), goTab("form"));
    // "Fill in": stay on the current step if it belongs here, otherwise the first incomplete one
    const fill = visible.filter((x) => !["plan", "partnerBonus", "review"].includes(x.step.id));
    const here = fill.find((x) => x.key === s.currentStep);
    api.setCurrentStep((here ?? fill.find((x) => !x.complete) ?? fill[0]).key);
    goTab("form");
  };
  const hoodActive = HOOD_TABS.find((t) => t.id === tab);
  const missingHere = current?.missing.length ?? 0;

  return (
    <AdminContext.Provider value={admin}>
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center gap-3 px-4 py-2">
          <button onClick={() => openStage("fill")} className="mr-1 flex shrink-0 items-center gap-3 text-left" title="ElternPilot – back to the application">
            {/* The logo has a white background, so it sits on a rounded white tile in dark mode. */}
            <Image src="/logo.png" alt="ElternPilot" width={1110} height={350} loading="eager" className="h-[50px] w-auto rounded-md" />
          </button>

          <JourneyStepper stages={stages} active={stage} onOpen={openStage} />

          <div className="ml-auto flex shrink-0 items-center gap-2">
            {est && est.total > 0 ? (
              <span className="hidden items-center gap-1 rounded-full bg-primary-soft px-3 py-1 text-sm text-primary-ink 2xl:inline-flex" title="Estimated total Elterngeld for your current month plan (both parents)">
                <Icon name="euro" className="h-3.5 w-3.5" />
                <b>{fmtEUR(est.total)}</b>
                <span className="text-xs">estimated</span>
              </span>
            ) : null}
            {dl ? <DeadlineChip dl={dl} onClick={() => openStage("plan")} /> : null}
            <SaveStatus api={api} />
            {admin ? (
              <Menu
                label={
                  <span className={`inline-flex items-center gap-1.5 ${hoodActive ? "text-primary" : ""}`}>
                    <Icon name="cpu" />
                    <span className="hidden max-w-[16ch] truncate 2xl:inline">{hoodActive ? hoodActive.label : "Under the hood"}</span>
                    <span className="rounded bg-warning-soft px-1.5 py-px text-[11px] font-semibold uppercase tracking-wide text-warning" title="Admin mode is on">
                      Admin
                    </span>
                    <Icon name="chevronDown" className="h-3.5 w-3.5" />
                  </span>
                }
                title="Admin area: the AI engineering behind ElternPilot"
                active={!!hoodActive}
              >
                {(close) => (
                  <>
                    {HOOD_GROUPS.map((g, gi) => (
                      <div key={g.id} className={gi ? "border-t border-line" : ""}>
                        <div className="px-3 pb-1 pt-2 text-xs font-medium uppercase tracking-wide text-subtle">{g.title}</div>
                        {HOOD_TABS.filter((t) => t.group === g.id).map((t) => (
                          <MenuItem key={t.id} icon={t.icon} active={tab === t.id} hint={t.hint} onClick={() => (goTab(t.id), close())}>
                            {t.label}
                          </MenuItem>
                        ))}
                      </div>
                    ))}
                    <div className="border-t border-line px-3 py-2 text-xs text-subtle">AI cost this session: {fmtUSD(sessionCost)}</div>
                    <div className="border-t border-line">
                      <MenuItem icon="logout" hint="Hide these pages – the password is needed to come back" onClick={() => (close(), leaveAdmin())}>
                        Exit admin
                      </MenuItem>
                    </div>
                  </>
                )}
              </Menu>
            ) : null}
            <Menu
              label={
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="user" />
                  <span className="hidden max-w-[10ch] truncate sm:inline">{user}</span>
                  <Icon name="chevronDown" className="h-3.5 w-3.5" />
                </span>
              }
              title="Your account and data"
              active={tab === "mydata"}
            >
              {(close) => (
                <>
                  <div className="px-3 pb-1 pt-2 text-xs text-subtle">
                    Signed in as <b className="text-foreground">{user}</b> (demo login). Your application is saved automatically.
                  </div>
                  <MenuItem icon="lock" active={tab === "mydata"} hint="Answers, memory, uploads" onClick={() => (goTab("mydata"), close())}>
                    My data
                  </MenuItem>
                  <MenuItem
                    icon="flask"
                    hint="Fill in a fictional family"
                    onClick={() => {
                      close();
                      if (Object.keys(s.answers).length === 0 || confirm(`Replace ALL saved data of “${user}” (answers, documents, chat) with the fictional demo family?`)) api.action("demo");
                    }}
                  >
                    Load demo family
                  </MenuItem>
                  <MenuItem
                    icon="reset"
                    danger
                    hint="Deletes all your saved data"
                    onClick={() => {
                      close();
                      if (confirm(`Start over? This deletes ALL saved data of “${user}” (answers, documents, chat, memory).`)) startOver();
                    }}
                  >
                    Start over
                  </MenuItem>
                  {admin ? null : (
                    <MenuItem icon="cpu" hint="Developer pages – needs the admin password" onClick={() => (close(), setUnlock({ then: lastAdminTab() }))}>
                      Admin area
                    </MenuItem>
                  )}
                  <MenuItem
                    icon="logout"
                    onClick={async () => {
                      await api.flush();
                      await fetch("/api/login", { method: "DELETE" });
                      window.location.reload();
                    }}
                  >
                    Log out
                  </MenuItem>
                </>
              )}
            </Menu>
          </div>
        </div>
        {/* compact journey for small screens */}
        <MobileJourney stages={stages} active={stage} onOpen={openStage} />
      </header>

      {unlock ? (
        <AdminUnlock
          onClose={() => setUnlock(null)}
          onUnlocked={() => {
            setAdmin(true);
            setUnlock(null);
            openTab(unlock.then);
          }}
        />
      ) : null}

      <div className="mx-auto w-full max-w-[1500px] space-y-2 px-4 pt-3 empty:hidden">
        {dl && (dl.level === "urgent" || dl.level === "lost" || dl.level === "soon") && !deadlineDismissed ? <DeadlineBanner dl={dl} onPlan={() => openStage("plan")} onDismiss={dl.level === "lost" ? undefined : () => setDeadlineDismissed(true)} /> : null}
        {welcome && current ? (
          <div className="flex animate-fade-in flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-teal-200 bg-primary-soft px-4 py-2.5 text-sm text-primary-ink dark:border-teal-900">
            <span>
              Welcome back, {user}. You stopped at <b>{stepLabel(s.answers, current)}</b>
              {missingHere ? `, ${missingHere} field${missingHere === 1 ? "" : "s"} left there` : ""}.
              {dl && dl.daysLeft >= 0 ? (
                <>
                  {" "}
                  Submit by <b>{dl.label}</b> to be paid from the first month.
                </>
              ) : null}
            </span>
            <span className="ml-auto flex gap-3">
              <button className="font-medium underline" onClick={() => (openStage(stage ?? "fill"), setWelcome(false))}>
                Continue
              </button>
              <button className="text-xs hover:underline" onClick={() => setWelcome(false)}>
                Dismiss
              </button>
            </span>
          </div>
        ) : null}
      </div>

      <div className={`mx-auto grid max-w-[1500px] gap-4 px-4 py-4 ${chatHidden ? "" : "xl:grid-cols-[1fr_400px]"}`}>
        <main className="min-w-0">
          {hoodActive ? (
            <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-amber-300 bg-warning-soft px-3 py-2 text-sm text-muted dark:border-amber-900">
              <Icon name="cpu" className="text-warning" />
              <span>
                <span className="font-semibold uppercase tracking-wide text-warning">Admin</span> · Under the hood · <b className="text-foreground">{hoodActive.label}</b>
              </span>
              <button className="ml-auto text-primary hover:underline" onClick={() => openStage("fill")}>
                ← Back to my application
              </button>
            </div>
          ) : null}
          {tab === "form" && <Wizard key={wizardKey} api={api} onAsk={askAgent} goTab={goTab} intro={showIntro} onIntroNext={() => openStage("documents")} />}
          {tab === "documents" && <Documents api={api} onNext={() => openStage("fill")} />}
          {tab === "rag" && <RagExplorer />}
          {tab === "trace" && <Trace live={live} />}
          {tab === "metrics" && <Metrics goTab={goTab} />}
          {tab === "security" && <Security />}
          {tab === "mydata" && <MyData api={api} onStartOver={startOver} />}
          {tab === "learn" && <Learn goTab={goTab} />}
          {tab === "settings" && <Settings onDirtyChange={onSettingsDirty} />}
          <p className="mt-8 pb-16 text-center text-xs text-subtle xl:pb-0">ElternPilot is a learning project and gives information, not legal advice. Official form © Hessisches Amt für Versorgung und Soziales. Check everything with your Elterngeldstelle.</p>
        </main>

        <aside className={chatOpen ? "fixed inset-0 z-30 flex bg-black/30 p-2 sm:p-6 xl:static xl:z-auto xl:block xl:bg-transparent xl:p-0" : chatHidden ? "hidden" : "hidden xl:block"}>
          <div className="ml-auto flex h-full w-full max-w-[460px] animate-fade-in flex-col overflow-hidden rounded-card border border-line bg-surface shadow-lg xl:sticky xl:top-[76px] xl:h-[calc(100vh-92px)] xl:max-w-none xl:shadow-card">
            <button className="flex items-center gap-1 self-end px-3 pt-2 text-sm text-muted xl:hidden" onClick={() => setChatOpen(false)}>
              Close <Icon name="x" className="h-3.5 w-3.5" />
            </button>
            <div className="min-h-0 flex-1">
              <Chat
                api={api}
                ask={ask}
                onAsked={() => setAsk(null)}
                onLiveEvent={(e) => setLive((l) => [...l, e])}
                currentStep={tab === "form" ? s.currentStep : undefined}
                onDocuments={tab === "documents"}
                admin={admin}
                onCollapse={() => {
                  setChatOpen(false);
                  toggleChat(true);
                }}
              />
            </div>
          </div>
        </aside>
      </div>
      {toast ? (
        <div role="status" className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 animate-fade-in items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900">
          <Icon name="check" className="h-4 w-4" />
          {toast}
        </div>
      ) : null}
      {!chatOpen && (
        <button
          onClick={() => {
            setChatOpen(true);
            if (chatHidden && window.matchMedia("(min-width: 1280px)").matches) {
              setChatOpen(false);
              toggleChat(false);
            }
          }}
          className={`fixed bottom-20 right-4 z-20 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-white shadow-lg hover:bg-primary-hover dark:text-zinc-950 ${chatHidden ? "" : "xl:hidden"}`}
        >
          <Icon name="bot" /> Ask ElternPilot
        </button>
      )}
    </div>
    </AdminContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Journey stepper: Documents → Fill in → Plan months → Review & PDF
// ---------------------------------------------------------------------------
const STAGE_ICON: Record<JourneyId, IconName> = { fill: "form", plan: "calendar", documents: "paperclip", review: "review" };

function StageMarker({ st, active }: { st: JourneyStage; active: boolean }) {
  const base = "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold";
  if (st.state === "done") return <span className={`${base} bg-primary text-white dark:text-zinc-950`}><Icon name="check" className="h-3.5 w-3.5" /></span>;
  if (st.state === "attention") return <span className={`${base} bg-danger text-white dark:text-zinc-950`}>!</span>;
  return <span className={`${base} ${active ? "bg-primary text-white dark:text-zinc-950" : "border border-line-strong text-muted"}`}>{st.n}</span>;
}

function JourneyStepper({ stages, active, onOpen }: { stages: JourneyStage[]; active: JourneyId | null; onOpen: (id: JourneyId) => void }) {
  return (
    <nav aria-label="Application progress" className="hidden min-w-0 flex-1 justify-center lg:flex">
      {/* min-w-0 all the way down: when space runs out, labels truncate instead of spilling over the right-hand header items */}
      <ol className="flex min-w-0 items-center">
        {stages.map((st, i) => {
          const isActive = st.id === active;
          return (
            <li key={st.id} className="flex min-w-0 items-center">
              {i > 0 ? <span className={`mx-1 h-px w-3 shrink-0 xl:w-5 2xl:w-8 ${stages[i - 1].state === "done" ? "bg-primary" : "bg-line-strong"}`} aria-hidden /> : null}
              <button
                onClick={() => onOpen(st.id)}
                aria-current={isActive ? "step" : undefined}
                title={`${st.title}: ${st.detail}`}
                className={`flex min-w-0 items-center gap-2 rounded-full py-1 pl-1 text-left transition ${isActive ? "pr-3" : "pr-1 xl:pr-3"} ${isActive ? "bg-primary-soft ring-1 ring-primary/40" : "hover:bg-surface-sunken"}`}
              >
                <StageMarker st={st} active={isActive} />
                {/* below xl only the current stage shows its name; the others show just their marker */}
                <span className={`min-w-0 leading-tight ${isActive ? "block" : "hidden xl:block"}`}>
                  <span className={`block truncate text-sm ${isActive ? "font-semibold text-primary-ink" : "font-medium"}`}>{st.title}</span>
                  <span className={`hidden truncate text-xs 2xl:block ${st.state === "attention" ? "text-danger" : "text-subtle"}`}>{st.detail}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function MobileJourney({ stages, active, onOpen }: { stages: JourneyStage[]; active: JourneyId | null; onOpen: (id: JourneyId) => void }) {
  const cur = stages.find((s) => s.id === active);
  return (
    <nav aria-label="Application progress" className="flex items-center gap-2 border-t border-line px-4 py-1.5 lg:hidden">
      <ol className="flex gap-1.5">
        {stages.map((st) => (
          <li key={st.id}>
            <button onClick={() => onOpen(st.id)} aria-current={st.id === active ? "step" : undefined} aria-label={`${st.n}. ${st.title}: ${st.detail}`} className={`rounded-full ${st.id === active ? "ring-2 ring-primary/40" : ""}`}>
              <StageMarker st={st} active={st.id === active} />
            </button>
          </li>
        ))}
      </ol>
      <span className="min-w-0 truncate text-sm">
        {cur ? (
          <>
            <b>
              {cur.n}/4 {cur.title}
            </b>{" "}
            <span className="text-subtle">· {cur.detail}</span>
          </>
        ) : (
          <span className="text-subtle">Under the hood</span>
        )}
      </span>
      <Icon name={cur ? STAGE_ICON[cur.id] : "cpu"} className="ml-auto h-4 w-4 text-subtle" />
    </nav>
  );
}

// ---------------------------------------------------------------------------
// Deadline, saving status, menus
// ---------------------------------------------------------------------------
function DeadlineChip({ dl, onClick }: { dl: DeadlineInfo; onClick: () => void }) {
  if (dl.daysLeft < 0 && dl.level !== "lost") return null;
  const cls = dl.level === "lost" || dl.level === "urgent" ? "bg-danger-soft text-danger" : dl.level === "soon" ? "bg-warning-soft text-warning" : "bg-surface-sunken text-muted";
  return (
    <button onClick={onClick} className={`hidden items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium sm:inline-flex ${cls}`} title="Latest date the application must arrive so that the first month of life is still paid">
      <Icon name="clock" className="h-3.5 w-3.5" />
      {dl.level === "lost" ? "Submit now" : `Submit by ${dl.label}`}
    </button>
  );
}

function DeadlineBanner({ dl, onPlan, onDismiss }: { dl: DeadlineInfo; onPlan: () => void; onDismiss?: () => void }) {
  const lost = dl.level === "lost";
  const cls = lost || dl.level === "urgent" ? "border-red-300 bg-danger-soft text-danger dark:border-red-900" : "border-amber-300 bg-warning-soft text-warning dark:border-amber-900";
  return (
    <div role="alert" className={`flex animate-fade-in flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border px-4 py-2.5 text-sm ${cls}`}>
      <Icon name="clock" className="h-5 w-5" />
      <span className="text-foreground">
        {lost ? (
          <>
            <b>Submit immediately.</b> Planned months of life {dl.lostMonths.join(", ")} can no longer be paid – Elterngeld is paid retroactively for only 3 months before the month your application arrives.
          </>
        ) : (
          <>
            <b>
              {dl.daysLeft === 0 ? "Today" : `${dl.daysLeft} day${dl.daysLeft === 1 ? "" : "s"}`} left:
            </b>{" "}
            your application must arrive by <b>{dl.label}</b> so that the first month of life is still paid.
          </>
        )}
      </span>
      <span className="ml-auto flex gap-3 text-foreground">
        <button className="font-medium underline" onClick={onPlan}>
          Check the month plan
        </button>
        {onDismiss ? (
          <button className="text-xs hover:underline" onClick={onDismiss}>
            Dismiss
          </button>
        ) : null}
      </span>
    </div>
  );
}

function SaveStatus({ api }: { api: AppApi }) {
  const { status } = api.save;
  const at = api.save.at;
  const [fadedAt, setFadedAt] = useState<typeof at>();
  useEffect(() => {
    if (status !== "saved") return;
    const t = setTimeout(() => setFadedAt(at), 2500); // fade "Saved" back to the quiet state
    return () => clearTimeout(t);
  }, [status, at]);
  const fresh = status === "saved" && fadedAt !== at;
  const text = status === "error" ? "Not saved – check connection" : status === "pending" || status === "saving" ? "Saving…" : fresh ? "Saved" : "All changes saved";
  return (
    <span aria-live="polite" className={`hidden items-center gap-1 whitespace-nowrap text-xs 2xl:inline-flex ${status === "error" ? "font-medium text-danger" : fresh ? "text-success" : "text-subtle"}`}>
      {status === "error" ? <Icon name="alert" className="h-3.5 w-3.5" /> : status === "pending" || status === "saving" ? <span className="h-2 w-2 animate-pulse rounded-full bg-current" /> : <Icon name="check" className="h-3.5 w-3.5" />}
      {text}
    </span>
  );
}

function Menu({ label, title, active, children }: { label: React.ReactNode; title: string; active?: boolean; children: (close: () => void) => React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="menu" title={title} className={`rounded-lg px-2.5 py-1.5 text-sm transition ${active ? "bg-primary-soft font-medium" : "text-muted hover:bg-surface-sunken hover:text-foreground"}`}>
        {label}
      </button>
      {open ? (
        <div role="menu" className="absolute right-0 top-full z-40 mt-1 w-72 animate-fade-in overflow-hidden rounded-lg border border-line bg-surface-raised py-1 shadow-xl">
          {children(() => setOpen(false))}
        </div>
      ) : null}
    </div>
  );
}

function MenuItem({ icon, children, hint, onClick, active, danger }: { icon: IconName; children: React.ReactNode; hint?: string; onClick: () => void; active?: boolean; danger?: boolean }) {
  return (
    <button role="menuitem" onClick={onClick} className={`flex w-full items-start gap-2.5 px-3 py-2 text-left text-sm transition hover:bg-surface-sunken ${active ? "bg-primary-soft text-primary-ink" : danger ? "text-danger" : ""}`}>
      <Icon name={icon} className="mt-0.5" />
      <span>
        <span className="block font-medium">{children}</span>
        {hint ? <span className="block text-xs text-subtle">{hint}</span> : null}
      </span>
    </button>
  );
}
