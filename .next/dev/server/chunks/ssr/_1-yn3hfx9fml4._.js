module.exports = [
"[project]/app/components/App.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "App",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$useAppState$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/useAppState.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Wizard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Wizard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Chat$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Chat.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Documents$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Documents.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$RagExplorer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/RagExplorer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Trace$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Trace.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$MyData$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/MyData.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Learn$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Learn.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Planner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Planner.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Review$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Review.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/estimate.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const TABS = [
    {
        id: "form",
        label: "📝 Application"
    },
    {
        id: "planner",
        label: "📅 Month planner"
    },
    {
        id: "documents",
        label: "📎 Documents"
    },
    {
        id: "review",
        label: "✅ Review & PDF"
    },
    {
        id: "rag",
        label: "📚 Knowledge (RAG)"
    },
    {
        id: "trace",
        label: "🔍 Agent trace"
    },
    {
        id: "mydata",
        label: "🔒 My data"
    },
    {
        id: "learn",
        label: "🎓 How it works"
    }
];
function App() {
    const api = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$useAppState$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppState"])();
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        const h = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : "";
        return TABS.some((t)=>t.id === h) ? h : "form";
    });
    const [ask, setAsk] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [live, setLive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [chatOpen, setChatOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const s = api.state;
    const est = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>s ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["estimatePlan"])(s.answers) : null, [
        s
    ]);
    const prog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>s ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["progress"])(s.answers) : null, [
        s
    ]);
    const sessionCost = live.filter((e)=>e.type === "final").reduce((x, e)=>x + Number(e.cost ?? 0), 0);
    if (!s) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-10 text-center text-zinc-500",
        children: "Loading ElternPilot…"
    }, void 0, false, {
        fileName: "[project]/app/components/App.tsx",
        lineNumber: 43,
        columnNumber: 18
    }, this);
    const askAgent = (m)=>{
        setAsk(m);
        setChatOpen(true);
    };
    const goTab = (t)=>{
        setTab(t);
        history.replaceState(null, "", `#${t}`);
        window.scrollTo({
            top: 0
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-20 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto flex max-w-[1500px] flex-wrap items-center gap-3 px-4 py-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mr-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-lg font-bold tracking-tight",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-teal-700 dark:text-teal-400",
                                                children: "Eltern"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/App.tsx",
                                                lineNumber: 61,
                                                columnNumber: 15
                                            }, this),
                                            "Pilot"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 60,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-zinc-500",
                                        children: "AI assistant for the Hessen Elterngeld application · learning project"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 63,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this),
                            prog && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden items-center gap-2 text-xs text-zinc-500 sm:flex",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-1.5 w-24 overflow-hidden rounded bg-zinc-200 dark:bg-zinc-800",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-full bg-teal-600",
                                            style: {
                                                width: `${prog.pct}%`
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/App.tsx",
                                            lineNumber: 68,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 67,
                                        columnNumber: 15
                                    }, this),
                                    prog.pct,
                                    "% complete"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 66,
                                columnNumber: 13
                            }, this),
                            est && est.total > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden text-xs text-zinc-500 md:block",
                                children: [
                                    "Estimate: ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "text-zinc-800 dark:text-zinc-100",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtEUR"])(est.total)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 73,
                                        columnNumber: 101
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 73,
                                columnNumber: 36
                            }, this),
                            sessionCost > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden text-xs text-zinc-500 md:block",
                                children: [
                                    "AI cost this session: ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(sessionCost)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 74,
                                columnNumber: 31
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ml-auto flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "ghost",
                                        className: "text-xs",
                                        title: "Fill in a fictional family to explore all features",
                                        onClick: ()=>{
                                            if (Object.keys(s.answers).length === 0 || confirm("Replace your answers with the fictional demo family?")) api.action("demo");
                                        },
                                        children: "Load demo family"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 76,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "ghost",
                                        className: "text-xs",
                                        onClick: ()=>{
                                            if (confirm("Start over? This deletes all your local data.")) api.action("reset");
                                        },
                                        children: "Start over"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 86,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 75,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/App.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "mx-auto flex max-w-[1500px] gap-1 overflow-x-auto px-3 pb-1.5",
                        "aria-label": "Tabs",
                        children: TABS.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>goTab(t.id),
                                className: `whitespace-nowrap rounded-lg px-3 py-1.5 text-sm transition ${tab === t.id ? "bg-teal-700 font-medium text-white" : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"}`,
                                children: t.label
                            }, t.id, false, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 99,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/App.tsx",
                        lineNumber: 97,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/App.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto grid max-w-[1500px] gap-4 px-4 py-4 xl:grid-cols-[1fr_400px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "min-w-0",
                        children: [
                            tab === "form" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Wizard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Wizard"], {
                                api: api,
                                onAsk: askAgent,
                                goTab: goTab
                            }, void 0, false, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 108,
                                columnNumber: 30
                            }, this),
                            tab === "planner" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl font-semibold",
                                        children: "Month planner – section 10 for both parents"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 111,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Planner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Planner"], {
                                        api: api
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 112,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 110,
                                columnNumber: 13
                            }, this),
                            tab === "documents" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Documents$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Documents"], {
                                api: api
                            }, void 0, false, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 115,
                                columnNumber: 35
                            }, this),
                            tab === "review" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "mb-3 text-xl font-semibold",
                                        children: "Review & generate PDFs"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 118,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Review$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Review"], {
                                        api: api,
                                        goTab: goTab
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 119,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 117,
                                columnNumber: 13
                            }, this),
                            tab === "rag" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$RagExplorer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RagExplorer"], {}, void 0, false, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 122,
                                columnNumber: 29
                            }, this),
                            tab === "trace" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Trace$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Trace"], {
                                live: live
                            }, void 0, false, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 123,
                                columnNumber: 31
                            }, this),
                            tab === "mydata" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$MyData$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MyData"], {
                                api: api
                            }, void 0, false, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 124,
                                columnNumber: 32
                            }, this),
                            tab === "learn" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Learn$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Learn"], {
                                goTab: goTab
                            }, void 0, false, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 125,
                                columnNumber: 31
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-6 text-center text-[11px] text-zinc-400",
                                children: "ElternPilot is a learning project and gives information, not legal advice. Official form © Hessisches Amt für Versorgung und Soziales. Check everything with your Elterngeldstelle."
                            }, void 0, false, {
                                fileName: "[project]/app/components/App.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/App.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: `${chatOpen ? "fixed inset-0 z-30 flex bg-black/30 p-2 sm:p-6" : "hidden"} xl:static xl:z-auto xl:block xl:bg-transparent xl:p-0`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ml-auto flex h-full w-full max-w-[460px] flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg xl:sticky xl:top-[108px] xl:h-[calc(100vh-124px)] xl:max-w-none xl:shadow-sm dark:border-zinc-800 dark:bg-zinc-900",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "self-end px-3 pt-2 text-sm text-zinc-500 xl:hidden",
                                    onClick: ()=>setChatOpen(false),
                                    children: "Close ✕"
                                }, void 0, false, {
                                    fileName: "[project]/app/components/App.tsx",
                                    lineNumber: 131,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-h-0 flex-1",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Chat$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Chat"], {
                                        api: api,
                                        ask: ask,
                                        onAsked: ()=>setAsk(null),
                                        onLiveEvent: (e)=>setLive((l)=>[
                                                    ...l,
                                                    e
                                                ]),
                                        currentStep: s.currentStep
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/App.tsx",
                                        lineNumber: 135,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/App.tsx",
                                    lineNumber: 134,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/App.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/App.tsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/App.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            !chatOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setChatOpen(true),
                className: "fixed bottom-4 right-4 z-20 rounded-full bg-teal-700 px-4 py-3 text-sm font-medium text-white shadow-lg xl:hidden",
                children: "🤖 Ask ElternPilot"
            }, void 0, false, {
                fileName: "[project]/app/components/App.tsx",
                lineNumber: 141,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/App.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/Chat.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Chat",
    ()=>Chat
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Wizard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Wizard.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const SUGGESTIONS = [
    "What documents do we need to prepare?",
    "Can we both receive Basiselterngeld at the same time?",
    "Which month plan gives us the most Elterngeld?",
    "What do other parents say are common mistakes?"
];
const TOOL_LABEL = {
    get_form_status: "checking the form status",
    get_step_details: "reading the current step",
    search_public_knowledge: "searching public sources (RAG)",
    search_user_memory: "searching your private data",
    remember_user_fact: "saving a private note",
    propose_answers: "preparing suggestions",
    life_months: "calculating months of life",
    check_month_plan: "checking the month plan",
    estimate_elterngeld: "estimating amounts",
    optimise_plan: "comparing plan options",
    document_checklist: "building the checklist",
    deadline_check: "checking deadlines",
    review_application: "reviewing answers",
    find_office: "finding your Elterngeld office",
    research_web: "researching the web",
    navigate_to_step: "moving the form",
    generate_pdf: "preparing the PDF"
};
function Chat({ api, ask, onAsked, onLiveEvent, currentStep }) {
    const s = api.state;
    const [input, setInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [live, setLive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [optimisticUser, setOptimisticUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [allowWeb, setAllowWeb] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [lastCost, setLastCost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const endRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const busyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const prevStep = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(currentStep);
    const pending = s.proposals.filter((p)=>p.status === "pending");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        endRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });
    }, [
        s.chat.length,
        live.length,
        busy
    ]);
    const send = async (text)=>{
        if (!text.trim() || busy) return;
        setBusy(true);
        busyRef.current = true;
        setInput("");
        setLive([]);
        setOptimisticUser(text);
        await api.flush();
        try {
            const res = await fetch("/api/agent", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: text,
                    currentStep,
                    allowWeb
                })
            });
            const reader = res.body.getReader();
            const dec = new TextDecoder();
            let buf = "";
            for(;;){
                const { done, value } = await reader.read();
                if (done) break;
                buf += dec.decode(value, {
                    stream: true
                });
                const lines = buf.split("\n");
                buf = lines.pop() ?? "";
                for (const line of lines){
                    if (!line.trim()) continue;
                    const ev = JSON.parse(line);
                    onLiveEvent(ev);
                    setLive((l)=>[
                            ...l,
                            ev
                        ]);
                    if (ev.type === "ui_action" && ev.action === "navigate") api.setCurrentStep(String(ev.step));
                    if (ev.type === "final") setLastCost(Number(ev.cost));
                }
            }
        } finally{
            await api.refresh();
            setOptimisticUser(null);
            setLive([]);
            setBusy(false);
            busyRef.current = false;
        }
    };
    // A new step starts with an empty panel. Not while the agent is answering: it may have moved the form itself
    // (navigate_to_step), and its answer belongs with that move.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (prevStep.current === currentStep) return;
        prevStep.current = currentStep;
        if (busyRef.current) return;
        const t = setTimeout(()=>{
            setLastCost(null);
            if (api.state?.chat.length) api.action("clearChat");
        }, 0);
        return ()=>clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        currentStep
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!ask) return;
        const t = setTimeout(()=>{
            send(ask);
            onAsked();
        }, 0);
        return ()=>clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        ask
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-full flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between border-b border-zinc-200 px-3 py-2 dark:border-zinc-800",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-semibold",
                                children: "🤖 ElternPilot"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 117,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px] text-zinc-500",
                                children: "AI agent · tools · RAG · cites sources"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 118,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Chat.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "ghost",
                        className: "text-xs",
                        onClick: ()=>api.action("clearChat"),
                        children: "Clear"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Chat.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Chat.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 space-y-3 overflow-y-auto px-3 py-3",
                children: [
                    s.chat.length === 0 && !optimisticUser && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2 text-sm text-zinc-600 dark:text-zinc-400",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Hi! I can explain any step, answer questions with official sources and experiences of other parents, plan your months and read your documents."
                            }, void 0, false, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 127,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-1.5",
                                children: SUGGESTIONS.map((q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>send(q),
                                        className: "rounded-full border border-zinc-300 px-2.5 py-1 text-xs hover:border-teal-500 dark:border-zinc-700",
                                        children: q
                                    }, q, false, {
                                        fileName: "[project]/app/components/Chat.tsx",
                                        lineNumber: 130,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Chat.tsx",
                        lineNumber: 126,
                        columnNumber: 11
                    }, this),
                    s.chat.map((m, i)=>m.role === "user" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ml-8 rounded-xl rounded-br-sm bg-teal-700 px-3 py-2 text-sm text-white",
                            children: m.content
                        }, i, false, {
                            fileName: "[project]/app/components/Chat.tsx",
                            lineNumber: 139,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mr-4 rounded-xl rounded-bl-sm bg-zinc-100 px-3 py-2 dark:bg-zinc-800",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Markdown"], {
                                text: m.content,
                                citations: m.citations
                            }, void 0, false, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 144,
                                columnNumber: 15
                            }, this)
                        }, i, false, {
                            fileName: "[project]/app/components/Chat.tsx",
                            lineNumber: 143,
                            columnNumber: 13
                        }, this)),
                    optimisticUser && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ml-8 rounded-xl rounded-br-sm bg-teal-700 px-3 py-2 text-sm text-white",
                        children: optimisticUser
                    }, void 0, false, {
                        fileName: "[project]/app/components/Chat.tsx",
                        lineNumber: 148,
                        columnNumber: 28
                    }, this),
                    busy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mr-4 space-y-1 rounded-xl border border-dashed border-zinc-300 px-3 py-2 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "animate-pulse font-medium",
                                children: "Thinking…"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 151,
                                columnNumber: 13
                            }, this),
                            live.filter((e)=>e.type === "tool_call" || e.type === "llm_call" || e.type === "retrieval").map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: e.type === "llm_call" ? `🧠 LLM call #${e.round} (${e.inputTokens} → ${e.outputTokens} tokens)` : e.type === "tool_call" ? `🔧 ${TOOL_LABEL[String(e.name)] ?? e.name}` : `📚 ${e.hits.length} chunks retrieved for “${String(e.query).slice(0, 50)}”`
                                }, i, false, {
                                    fileName: "[project]/app/components/Chat.tsx",
                                    lineNumber: 155,
                                    columnNumber: 17
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Chat.tsx",
                        lineNumber: 150,
                        columnNumber: 11
                    }, this),
                    pending.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs font-medium text-zinc-500",
                                children: "Suggestions waiting for your confirmation (human-in-the-loop):"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 163,
                                columnNumber: 13
                            }, this),
                            pending.slice(0, 6).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Wizard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProposalCard"], {
                                    p: p,
                                    onResolve: api.resolveProposal
                                }, p.id, false, {
                                    fileName: "[project]/app/components/Chat.tsx",
                                    lineNumber: 165,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Chat.tsx",
                        lineNumber: 162,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: endRef
                    }, void 0, false, {
                        fileName: "[project]/app/components/Chat.tsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Chat.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "space-y-1.5 border-t border-zinc-200 p-2 dark:border-zinc-800",
                onSubmit: (e)=>{
                    e.preventDefault();
                    send(input);
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        value: input,
                        onChange: (e)=>setInput(e.target.value),
                        onKeyDown: (e)=>{
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                send(input);
                            }
                        },
                        rows: 2,
                        placeholder: "Ask anything, or tell me facts (e.g. “Anna was born on 8 March 1991”)…",
                        className: "w-full resize-none rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 dark:border-zinc-700 dark:bg-zinc-950"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Chat.tsx",
                        lineNumber: 178,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "flex items-center gap-1.5 text-[11px] text-zinc-500",
                                title: "Lets the agent search the web and add pages to the public knowledge base (costs a little more)",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: allowWeb,
                                        onChange: (e)=>setAllowWeb(e.target.checked)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Chat.tsx",
                                        lineNumber: 193,
                                        columnNumber: 13
                                    }, this),
                                    " allow web research"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 192,
                                columnNumber: 11
                            }, this),
                            lastCost !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] text-zinc-400",
                                children: [
                                    "last answer ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(lastCost)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 195,
                                columnNumber: 33
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                type: "submit",
                                variant: "primary",
                                disabled: busy || !input.trim(),
                                children: "Send"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Chat.tsx",
                                lineNumber: 196,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Chat.tsx",
                        lineNumber: 191,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Chat.tsx",
                lineNumber: 171,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Chat.tsx",
        lineNumber: 114,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/Documents.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Documents",
    ()=>Documents
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$checks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/checks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Wizard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Wizard.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function Documents({ api }) {
    const s = api.state;
    const a = s.answers;
    const docs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$checks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["checklist"])(a, s.uploads.map((u)=>({
                id: u.id,
                filename: u.filename,
                docType: u.docType,
                parent: u.parent
            }))), [
        a,
        s.uploads
    ]);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [msg, setMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const fileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({});
    const pending = s.proposals.filter((p)=>p.status === "pending" && p.origin === "extraction");
    const pick = (docType, parent)=>{
        target.current = {
            docType,
            parent
        };
        fileRef.current?.click();
    };
    const upload = async (file)=>{
        setBusy(file.name);
        setMsg(null);
        await api.flush();
        const fd = new FormData();
        fd.append("file", file);
        if (target.current.docType) fd.append("docType", target.current.docType);
        if (target.current.parent) fd.append("parent", target.current.parent);
        const r = await fetch("/api/upload", {
            method: "POST",
            body: fd
        }).then((x)=>x.json());
        setBusy(null);
        if (r.error && !r.upload) setMsg(`Upload failed: ${r.error}`);
        else setMsg(r.error ? `Stored, but extraction failed: ${r.error}` : `Read “${file.name}” – ${r.extraction?.summary ?? ""} (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(r.cost)})`);
        if (r.state) api.setState(r.state);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Explainer"], {
                title: "What does the AI do with my documents?",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Images are sent to a ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "vision-capable LLM"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Documents.tsx",
                                lineNumber: 42,
                                columnNumber: 32
                            }, this),
                            ", PDFs are converted to text first. The model must answer in a fixed JSON schema (",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "structured output"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Documents.tsx",
                                lineNumber: 42,
                                columnNumber: 139
                            }, this),
                            "): document type, which parent it belongs to, extracted values (name, dates, IBAN, net pay…) with a confidence, and warnings (e.g. “copy of Mutterpass is not sufficient”)."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Extracted values ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "pre-fill empty fields"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Documents.tsx",
                                lineNumber: 45,
                                columnNumber: 28
                            }, this),
                            " when the model is confident (≥ 80 %) and no other value is known. Each pre-filled field is labelled with the document it came from. When documents (or your earlier answers) disagree, nothing is filled – the field shows a dropdown and you choose. Your own entries are never overwritten, and deleting a document removes the values that came only from it. Values below the threshold or in conflict also stay listed here to accept or reject. A short summary is stored in your ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "private memory"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Documents.tsx",
                                lineNumber: 45,
                                columnNumber: 529
                            }, this),
                            " so the agent can answer questions about your documents. Files stay in the local ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: ".data/uploads"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Documents.tsx",
                                lineNumber: 45,
                                columnNumber: 631
                            }, this),
                            " folder."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Documents.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ref: fileRef,
                type: "file",
                accept: ".pdf,.png,.jpg,.jpeg,.webp,.txt",
                className: "hidden",
                onChange: (e)=>{
                    const f = e.target.files?.[0];
                    if (f) upload(f);
                    e.target.value = "";
                }
            }, void 0, false, {
                fileName: "[project]/app/components/Documents.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "primary",
                        onClick: ()=>pick(),
                        disabled: !!busy,
                        children: busy ? `Reading ${busy}…` : "Upload a document"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs text-zinc-500",
                        children: "PDF, JPG, PNG or TXT · max 10 MB · the AI detects the document type"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Documents.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            msg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-lg bg-zinc-100 px-3 py-2 text-sm dark:bg-zinc-800",
                children: msg
            }, void 0, false, {
                fileName: "[project]/app/components/Documents.tsx",
                lineNumber: 65,
                columnNumber: 15
            }, this),
            pending.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-1.5",
                children: pending.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Wizard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ProposalCard"], {
                        p: p,
                        onResolve: api.resolveProposal
                    }, p.id, false, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 69,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/components/Documents.tsx",
                lineNumber: 67,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mb-2 font-semibold",
                        children: [
                            "Your checklist (",
                            docs.filter((d)=>d.uploaded).length,
                            "/",
                            docs.length,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-3 text-xs text-zinc-500",
                        children: "Generated from your answers – the paper form's checklist (page 21) filtered to what applies to your family."
                    }, void 0, false, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "divide-y divide-zinc-100 dark:divide-zinc-800",
                        children: docs.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "flex flex-wrap items-center gap-2 py-2 text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: d.uploaded ? "✅" : "⬜"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Documents.tsx",
                                        lineNumber: 80,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "min-w-0 flex-1",
                                        children: [
                                            d.label,
                                            d.parent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "ml-1 rounded bg-zinc-100 px-1 text-xs dark:bg-zinc-800",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, d.parent)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Documents.tsx",
                                                lineNumber: 83,
                                                columnNumber: 29
                                            }, this) : null,
                                            d.de ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block text-xs italic text-zinc-500",
                                                children: d.de
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Documents.tsx",
                                                lineNumber: 84,
                                                columnNumber: 25
                                            }, this) : null,
                                            d.uploadedFiles.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block text-xs text-teal-700 dark:text-teal-400",
                                                children: d.uploadedFiles.join(", ")
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Documents.tsx",
                                                lineNumber: 85,
                                                columnNumber: 43
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Documents.tsx",
                                        lineNumber: 81,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        className: "text-xs",
                                        onClick: ()=>pick(d.docId, d.parent),
                                        disabled: !!busy,
                                        children: "Upload"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Documents.tsx",
                                        lineNumber: 87,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, d.id, true, {
                                fileName: "[project]/app/components/Documents.tsx",
                                lineNumber: 79,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Documents.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            s.uploads.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mb-2 font-semibold",
                        children: "Uploaded files"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 97,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "space-y-2 text-sm",
                        children: s.uploads.map((u)=>{
                            const ex = u.extracted;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "rounded-lg border border-zinc-200 p-2 dark:border-zinc-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                className: "font-medium hover:underline",
                                                href: `/api/upload?id=${u.id}`,
                                                target: "_blank",
                                                rel: "noreferrer",
                                                children: u.filename
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Documents.tsx",
                                                lineNumber: 104,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-zinc-500",
                                                children: [
                                                    u.docType ?? "unclassified",
                                                    " ",
                                                    u.parent ? `· ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, u.parent)}` : ""
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Documents.tsx",
                                                lineNumber: 107,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "ml-auto rounded border px-1 py-0.5 text-xs dark:border-zinc-700 dark:bg-zinc-900",
                                                value: u.docType ?? "",
                                                onChange: async (e)=>{
                                                    const r = await fetch("/api/upload", {
                                                        method: "PATCH",
                                                        headers: {
                                                            "Content-Type": "application/json"
                                                        },
                                                        body: JSON.stringify({
                                                            id: u.id,
                                                            docType: e.target.value
                                                        })
                                                    }).then((x)=>x.json());
                                                    api.setState(r);
                                                },
                                                title: "Correct the document type",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "type…"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Documents.tsx",
                                                        lineNumber: 119,
                                                        columnNumber: 23
                                                    }, this),
                                                    [
                                                        ...new Set(docs.map((d)=>d.docId))
                                                    ].map((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: id,
                                                            children: id
                                                        }, id, false, {
                                                            fileName: "[project]/app/components/Documents.tsx",
                                                            lineNumber: 121,
                                                            columnNumber: 25
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Documents.tsx",
                                                lineNumber: 110,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "ghost",
                                                className: "text-xs",
                                                onClick: async ()=>{
                                                    const r = await fetch(`/api/upload?id=${u.id}`, {
                                                        method: "DELETE"
                                                    }).then((x)=>x.json());
                                                    api.setState(r);
                                                },
                                                children: "Delete"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Documents.tsx",
                                                lineNumber: 126,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Documents.tsx",
                                        lineNumber: 103,
                                        columnNumber: 19
                                    }, this),
                                    u.summary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-xs text-zinc-600 dark:text-zinc-400",
                                        children: u.summary
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Documents.tsx",
                                        lineNumber: 137,
                                        columnNumber: 33
                                    }, this),
                                    ex?.warnings?.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-xs text-amber-700",
                                        children: [
                                            "⚠ ",
                                            ex.warnings.join(" · ")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Documents.tsx",
                                        lineNumber: 138,
                                        columnNumber: 43
                                    }, this) : null
                                ]
                            }, u.id, true, {
                                fileName: "[project]/app/components/Documents.tsx",
                                lineNumber: 102,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/app/components/Documents.tsx",
                        lineNumber: 98,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Documents.tsx",
                lineNumber: 96,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs text-zinc-500",
                children: "Tip: no real documents at hand? Write a short text file such as “Gehaltsabrechnung März 2026 – Anna Muster – Netto 2.580,00 €” and upload it to see the extraction in action."
            }, void 0, false, {
                fileName: "[project]/app/components/Documents.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Documents.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/FieldInput.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FieldInput",
    ()=>FieldInput,
    "OriginBadge",
    ()=>OriginBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$checks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/checks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/autofill.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$demo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/demo.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const ORIGIN_ICON = {
    upload: "📄",
    copied: "↪",
    agent: "🤖",
    you: "✎",
    demo: "🧪"
};
function OriginBadge({ origin }) {
    if (origin.kind === "you") return null;
    if (origin.kind === "demo") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-xs",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "rounded-full bg-violet-50 px-2 py-0.5 text-violet-800 dark:bg-violet-950 dark:text-violet-300",
            children: [
                "🧪 ",
                origin.label
            ]
        }, void 0, true, {
            fileName: "[project]/app/components/FieldInput.tsx",
            lineNumber: 17,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/FieldInput.tsx",
        lineNumber: 16,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap items-center gap-1.5 text-xs text-teal-800 dark:text-teal-300",
        title: origin.at ? `Filled ${new Date(origin.at).toLocaleString()}` : undefined,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "rounded-full bg-teal-50 px-2 py-0.5 dark:bg-teal-950",
                children: [
                    ORIGIN_ICON[origin.kind],
                    " Pre-filled: ",
                    origin.label
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            origin.uploadIds?.map((id, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: `/api/upload?id=${id}`,
                    target: "_blank",
                    rel: "noreferrer",
                    className: "underline",
                    children: [
                        "view document",
                        origin.uploadIds.length > 1 ? ` ${i + 1}` : ""
                    ]
                }, id, true, {
                    fileName: "[project]/app/components/FieldInput.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this)),
            origin.kind === "copied" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-zinc-500",
                children: "· follows the original until you change it"
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 30,
                columnNumber: 35
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-zinc-500",
                children: "· please check"
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/FieldInput.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
/** Dropdown shown when several different values are known for a field (or one that was not certain enough to pre-fill). */ function ChoicePicker({ field, choices, onChoose }) {
    const cur = choices.findIndex((c)=>c.current);
    const many = choices.length > 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs dark:border-amber-800 dark:bg-amber-950/40",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "mb-1 block font-medium text-amber-900 dark:text-amber-200",
                children: many ? `⚠ ${choices.length} different values are known for this field – choose one:` : "Suggested value (not certain enough to pre-fill) – choose it to use it:"
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                className: "w-full rounded border border-amber-300 bg-white px-2 py-1.5 text-sm dark:border-amber-800 dark:bg-zinc-950",
                value: cur >= 0 ? String(cur) : "",
                onChange: (e)=>{
                    const c = choices[Number(e.target.value)];
                    if (c && !c.current) onChoose(c.value, c.origin);
                },
                children: [
                    cur < 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: "",
                        children: "– choose a value –"
                    }, void 0, false, {
                        fileName: "[project]/app/components/FieldInput.tsx",
                        lineNumber: 53,
                        columnNumber: 20
                    }, this) : null,
                    choices.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: i,
                            children: [
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["displayValue"])(field, c.value),
                                " — ",
                                c.current ? `current (${c.label})` : c.label
                            ]
                        }, i, true, {
                            fileName: "[project]/app/components/FieldInput.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/FieldInput.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
const DEMO_ORIGIN = {
    kind: "demo",
    label: "Demo data – a made-up but valid number. Replace it with your own before submitting."
};
const inputCls = "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950";
function FieldInput({ field, value, onChange, fieldKey, proposal, origin, choices = [], onChoose }) {
    const id = `f-${fieldKey}`;
    const v = value ?? "";
    let control;
    let warn = null;
    switch(field.type){
        case "select":
            control = (field.options?.length ?? 0) <= 4 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2",
                role: "radiogroup",
                "aria-labelledby": `${id}-l`,
                children: field.options.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        title: o.de,
                        className: `cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition ${v === o.value ? "border-teal-600 bg-teal-50 font-medium text-teal-900 dark:bg-teal-950 dark:text-teal-100" : "border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "radio",
                                className: "sr-only",
                                name: id,
                                checked: v === o.value,
                                onChange: ()=>onChange(o.value)
                            }, void 0, false, {
                                fileName: "[project]/app/components/FieldInput.tsx",
                                lineNumber: 102,
                                columnNumber: 17
                            }, this),
                            o.label
                        ]
                    }, o.value, true, {
                        fileName: "[project]/app/components/FieldInput.tsx",
                        lineNumber: 101,
                        columnNumber: 15
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 99,
                columnNumber: 11
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                id: id,
                className: inputCls,
                value: String(v),
                onChange: (e)=>onChange(e.target.value),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: "",
                        children: "– please choose –"
                    }, void 0, false, {
                        fileName: "[project]/app/components/FieldInput.tsx",
                        lineNumber: 109,
                        columnNumber: 13
                    }, this),
                    field.options.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: o.value,
                            children: [
                                o.label,
                                o.de ? `  (${o.de})` : ""
                            ]
                        }, o.value, true, {
                            fileName: "[project]/app/components/FieldInput.tsx",
                            lineNumber: 111,
                            columnNumber: 15
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 108,
                columnNumber: 11
            }, this);
            break;
        case "multiselect":
            {
                const arr = Array.isArray(v) ? v : [];
                control = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid gap-1.5",
                    children: field.options.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "flex cursor-pointer items-start gap-2 text-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "checkbox",
                                    className: "mt-0.5 accent-teal-700",
                                    checked: arr.includes(o.value),
                                    onChange: (e)=>onChange(e.target.checked ? [
                                            ...arr,
                                            o.value
                                        ] : arr.filter((x)=>x !== o.value))
                                }, void 0, false, {
                                    fileName: "[project]/app/components/FieldInput.tsx",
                                    lineNumber: 125,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        o.label,
                                        o.de ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block text-xs text-zinc-500",
                                            children: o.de
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/FieldInput.tsx",
                                            lineNumber: 128,
                                            columnNumber: 25
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/FieldInput.tsx",
                                    lineNumber: 126,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, o.value, true, {
                            fileName: "[project]/app/components/FieldInput.tsx",
                            lineNumber: 124,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/components/FieldInput.tsx",
                    lineNumber: 122,
                    columnNumber: 9
                }, this);
                break;
            }
        case "date":
            control = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                id: id,
                type: "date",
                className: inputCls,
                value: String(v),
                onChange: (e)=>onChange(e.target.value)
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 137,
                columnNumber: 17
            }, this);
            break;
        case "number":
            control = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                id: id,
                type: "number",
                inputMode: "decimal",
                className: inputCls,
                value: String(v),
                onChange: (e)=>onChange(e.target.value === "" ? "" : Number(e.target.value)),
                placeholder: field.placeholder
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 140,
                columnNumber: 17
            }, this);
            break;
        case "taxid":
            {
                const digits = String(v).replace(/\D/g, "");
                if (digits && digits.length !== 11) warn = `${digits.length}/11 digits`;
                else if (digits && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$demo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["taxIdValid"])(digits)) warn = "Tax ID check digit is not valid";
                control = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    id: id,
                    className: `${inputCls} font-mono tracking-widest`,
                    maxLength: 14,
                    value: String(v),
                    onChange: (e)=>onChange(e.target.value.replace(/[^\d ]/g, "")),
                    placeholder: "12 345 678 901"
                }, void 0, false, {
                    fileName: "[project]/app/components/FieldInput.tsx",
                    lineNumber: 146,
                    columnNumber: 17
                }, this);
                break;
            }
        case "iban":
            {
                const clean = String(v).replace(/\s/g, "").toUpperCase();
                if (clean.length > 10 && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$checks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ibanValid"])(clean)) warn = "IBAN checksum is not valid";
                control = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    id: id,
                    className: `${inputCls} font-mono uppercase tracking-wider`,
                    value: String(v),
                    onChange: (e)=>onChange(e.target.value.toUpperCase()),
                    placeholder: "DE00 0000 0000 0000 0000 00"
                }, void 0, false, {
                    fileName: "[project]/app/components/FieldInput.tsx",
                    lineNumber: 152,
                    columnNumber: 17
                }, this);
                break;
            }
        case "textarea":
            control = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                id: id,
                className: inputCls,
                rows: 3,
                value: String(v),
                onChange: (e)=>onChange(e.target.value)
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 156,
                columnNumber: 17
            }, this);
            break;
        case "siblings":
            {
                const list = Array.isArray(v) ? v : [];
                const upd = (i, patch)=>onChange(list.map((s, j)=>j === i ? {
                            ...s,
                            ...patch
                        } : s));
                control = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: [
                        list.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-2 rounded-lg border border-zinc-200 p-2 sm:grid-cols-[2fr_1.3fr_0.8fr_auto] dark:border-zinc-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: inputCls,
                                        placeholder: "Last name, first name(s)",
                                        value: s.name ?? "",
                                        onChange: (e)=>upd(i, {
                                                name: e.target.value
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/FieldInput.tsx",
                                        lineNumber: 165,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: inputCls,
                                        type: "date",
                                        value: s.birthDate ?? "",
                                        onChange: (e)=>upd(i, {
                                                birthDate: e.target.value
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/FieldInput.tsx",
                                        lineNumber: 166,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: inputCls,
                                        placeholder: "GdB (opt.)",
                                        value: s.disabilityDegree ?? "",
                                        onChange: (e)=>upd(i, {
                                                disabilityDegree: e.target.value
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/FieldInput.tsx",
                                        lineNumber: 167,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "text-sm text-red-600",
                                        onClick: ()=>onChange(list.filter((_, j)=>j !== i)),
                                        children: "Remove"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/FieldInput.tsx",
                                        lineNumber: 168,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/app/components/FieldInput.tsx",
                                lineNumber: 164,
                                columnNumber: 13
                            }, this)),
                        list.length < 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "text-sm font-medium text-teal-700 dark:text-teal-400",
                            onClick: ()=>onChange([
                                    ...list,
                                    {}
                                ]),
                            children: "+ Add sibling"
                        }, void 0, false, {
                            fileName: "[project]/app/components/FieldInput.tsx",
                            lineNumber: 174,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/FieldInput.tsx",
                    lineNumber: 162,
                    columnNumber: 9
                }, this);
                break;
            }
        default:
            control = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                id: id,
                className: inputCls,
                value: String(v),
                onChange: (e)=>onChange(e.target.value),
                placeholder: field.placeholder
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 183,
                columnNumber: 17
            }, this);
    }
    const demo = onChoose ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$demo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demoValueFor"])(field) : undefined;
    if (demo !== undefined) control = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: control
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 190,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>onChoose((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$demo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demoValueFor"])(field), DEMO_ORIGIN),
                className: "shrink-0 rounded-lg border border-violet-300 px-2.5 text-xs font-medium text-violet-700 hover:bg-violet-50 dark:border-violet-800 dark:text-violet-300 dark:hover:bg-violet-950",
                title: "Fill in a made-up number that passes the validity check – for demonstrations only, not for a real application",
                children: "🧪 Add demo data"
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 191,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/FieldInput.tsx",
        lineNumber: 189,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-1.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                id: `${id}-l`,
                htmlFor: id,
                className: "block text-sm font-medium text-zinc-800 dark:text-zinc-100",
                children: [
                    field.label,
                    field.required ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ml-0.5 text-red-600",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/app/components/FieldInput.tsx",
                        lineNumber: 206,
                        columnNumber: 27
                    }, this) : null,
                    field.estimateOnly ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ml-2 rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-zinc-500 dark:bg-zinc-800",
                        children: "estimate only – not printed"
                    }, void 0, false, {
                        fileName: "[project]/app/components/FieldInput.tsx",
                        lineNumber: 207,
                        columnNumber: 31
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 204,
                columnNumber: 7
            }, this),
            field.de ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "-mt-1 text-xs italic text-zinc-500",
                children: [
                    "Form: „",
                    field.de,
                    "“"
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 209,
                columnNumber: 19
            }, this) : null,
            control,
            origin ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(OriginBadge, {
                origin: origin
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 211,
                columnNumber: 17
            }, this) : null,
            onChoose && (choices.length > 1 || choices.length === 1 && !choices[0].current) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ChoicePicker, {
                field: field,
                choices: choices,
                onChoose: onChoose
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 212,
                columnNumber: 92
            }, this) : null,
            warn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs text-amber-700 dark:text-amber-400",
                children: [
                    "⚠ ",
                    warn
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 213,
                columnNumber: 15
            }, this) : null,
            field.help ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs text-zinc-500 dark:text-zinc-400",
                children: field.help
            }, void 0, false, {
                fileName: "[project]/app/components/FieldInput.tsx",
                lineNumber: 214,
                columnNumber: 21
            }, this) : null,
            proposal
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/FieldInput.tsx",
        lineNumber: 203,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/Learn.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Learn",
    ()=>Learn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
"use client";
;
;
const TOPICS = [
    {
        icon: "🧠",
        title: "Large Language Model (LLM)",
        body: "A model that predicts text. ElternPilot uses Claude Haiku 5.5 via OpenRouter ($0.10 / $0.50 per million input/output tokens) – cheap but good at tool use. It has no memory between calls: everything it should know must be in the prompt.",
        where: "Every “LLM call” card shows tokens and cost.",
        tab: "trace"
    },
    {
        icon: "🤖",
        title: "AI agent",
        body: "An LLM in a loop that can decide to use tools. The loop is: model → tool calls → results → model … until it answers. ElternPilot's loop is written out explicitly in lib/agent/run.ts (max 8 tool rounds) so each step is visible.",
        where: "Ask something in the chat and open Agent Trace.",
        tab: "trace"
    },
    {
        icon: "🔧",
        title: "Tools / function calling",
        body: "Tools are normal functions with a name, description and JSON schema (zod). The model only outputs “call search_public_knowledge with {query: …}”; the server executes it. ElternPilot has 17 tools: retrieval, rules engine, estimate, optimiser, checklist, deadline, proposals, memory, web research, navigation, PDF.",
        where: "Tool call cards show the exact JSON arguments.",
        tab: "trace"
    },
    {
        icon: "📚",
        title: "RAG – Retrieval-Augmented Generation",
        body: "Documents are split into chunks, turned into embedding vectors and stored. For a question, the most similar chunks are retrieved and put into the prompt, and the model must cite them. This grounds answers in the law and official sheets instead of the model's memory.",
        where: "Knowledge tab: sources, chunks, search playground.",
        tab: "rag"
    },
    {
        icon: "📐",
        title: "Embeddings & vector search",
        body: "An embedding model (bge-m3, multilingual, 1024 dimensions) maps text to a vector; similar meaning → similar direction. Cosine similarity ranks chunks. ElternPilot adds a keyword score and a small trust bonus (hybrid search) and limits results per source for diversity.",
        where: "Score bars in the search playground.",
        tab: "rag"
    },
    {
        icon: "🌍",
        title: "Multilingual retrieval",
        body: "Most official sources are German, the UI is English. The agent searches with an English AND a German query (multi-query retrieval) and the multilingual embedding model matches across languages. Compare the two retrieval evals.",
        where: "Evaluation: EN+DE vs English only.",
        tab: "rag"
    },
    {
        icon: "🔒",
        title: "Public vs. private knowledge",
        body: "Public knowledge (law, forms, experience reports) lives in rag/public. Your facts, uploads and answers live in .data/ with a separate retriever (search_user_memory). They are never mixed, and sensitive IDs are masked before reaching the LLM.",
        where: "My data tab.",
        tab: "mydata"
    },
    {
        icon: "🌐",
        title: "Agentic research → growing knowledge base",
        body: "If public knowledge is missing, the agent can use OpenRouter's web-search plugin, fetch the best pages, chunk + embed them and add them to the public index (marked ‘added by agent’, lower trust). Switch on “allow web research” in the chat.",
        where: "Knowledge tab → filter “added by agent”.",
        tab: "rag"
    },
    {
        icon: "🧾",
        title: "Structured output & vision",
        body: "For document extraction and the AI review the model must answer in a JSON schema (zod → JSON schema). That makes the output machine-readable: document type, fields with confidence, warnings, findings with step and sources.",
        where: "Upload a document, then check the trace.",
        tab: "documents"
    },
    {
        icon: "🙋",
        title: "Human-in-the-loop",
        body: "The agent and the extractor can only PROPOSE answers. You accept or reject each one. Deterministic code (rules engine) decides which steps are shown, validates the month plan and fills the PDF – the AI explains and assists.",
        where: "Suggestion cards in the form and chat.",
        tab: "form"
    },
    {
        icon: "⚖️",
        title: "Rules engine vs. LLM",
        body: "Legal rules (parallel Basiselterngeld, 14-month limit, partnership bonus hours, deadlines) are implemented as tested TypeScript code and exposed to the agent as tools. LLMs are bad at exact rule checking and arithmetic; tools make them reliable.",
        where: "Month planner rule check.",
        tab: "form"
    },
    {
        icon: "🧪",
        title: "Evaluation",
        body: "Retrieval is measured with a small test set (hit rate, MRR, keyword coverage). Answer quality is scored by a second LLM call (LLM-as-judge) for faithfulness and relevance. Run it after changing chunking, prompts or models.",
        where: "Knowledge tab → Evaluation.",
        tab: "rag"
    },
    {
        icon: "🦜",
        title: "LangChain",
        body: "Used for: ChatOpenAI (pointed at OpenRouter's OpenAI-compatible API), tool() definitions with zod, message types (System/Human/AI/Tool), bindTools, withStructuredOutput, and the RecursiveCharacterTextSplitter for chunking. Embeddings are called directly to show their cost.",
        where: "lib/llm.ts, lib/agent/*.ts, lib/rag/extract.ts",
        tab: "trace"
    },
    {
        icon: "💶",
        title: "Cost control",
        body: "Cheap models, short outputs (max 1,200 tokens), max 8 tool rounds, history trimmed to 8 messages, retrieval without LLM for the ‘Why is this asked?’ buttons, web research off by default. A typical chat answer costs about $0.002; the whole knowledge base cost $0.002 to embed.",
        where: "Costs are shown on every run.",
        tab: "trace"
    }
];
function Learn({ goTab }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-lg font-semibold",
                        children: "How ElternPilot works – the AI concepts inside"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Learn.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-sm text-zinc-600 dark:text-zinc-400",
                        children: "This app is both a helper for the Elterngeld application and a hands-on demo of modern AI engineering. Each card links to the place in the app where you can see the concept working."
                    }, void 0, false, {
                        fileName: "[project]/app/components/Learn.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                        className: "mt-3 overflow-x-auto rounded-lg bg-zinc-50 p-3 text-[11px] leading-snug dark:bg-zinc-950",
                        children: `Browser (Next.js)                       Server (Next.js route handlers)
 ├ Form wizard ──── answers ─────────▶  .data/state.json  (private, local)
 ├ Month planner ─ rules engine (TS) ◀─ shared code lib/form/*
 ├ Chat ────────── POST /api/agent ──▶  Agent loop (LangChain + OpenRouter LLM)
 │   ◀── live NDJSON trace events ───    ├ tools: rules, estimate, checklist, proposals…
 │                                       ├ search_public_knowledge ─▶ rag/public (vectors)
 │                                       ├ search_user_memory ──────▶ .data/memory.json
 │                                       └ research_web ─▶ web ─▶ add to rag/public/agent-added
 ├ Documents ───── /api/upload ───────▶  vision LLM + structured output ─▶ proposals
 └ Review ──────── /api/pdf ──────────▶  pdf-lib fills the official Hessen form`
                    }, void 0, false, {
                        fileName: "[project]/app/components/Learn.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Learn.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 md:grid-cols-2",
                children: TOPICS.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        className: "space-y-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-semibold",
                                children: [
                                    t.icon,
                                    " ",
                                    t.title
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Learn.tsx",
                                lineNumber: 41,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-zinc-700 dark:text-zinc-300",
                                children: t.body
                            }, void 0, false, {
                                fileName: "[project]/app/components/Learn.tsx",
                                lineNumber: 44,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>goTab(t.tab),
                                className: "text-xs font-medium text-teal-700 hover:underline dark:text-teal-400",
                                children: [
                                    "See it: ",
                                    t.where,
                                    " →"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Learn.tsx",
                                lineNumber: 45,
                                columnNumber: 13
                            }, this)
                        ]
                    }, t.title, true, {
                        fileName: "[project]/app/components/Learn.tsx",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/components/Learn.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Learn.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/MyData.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MyData",
    ()=>MyData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function MyData({ api }) {
    const s = api.state;
    const [facts, setFacts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [note, setNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const load = ()=>fetch("/api/memory").then((r)=>r.json()).then((d)=>setFacts(d.facts));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        load();
    }, [
        s.uploads.length,
        s.chat.length
    ]);
    const entries = Object.entries(s.answers).filter(([, v])=>v !== "" && v !== null && v !== undefined);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Explainer"], {
                title: "Where is my data and who sees it?",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Everything specific to you is stored ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "locally"
                            }, void 0, false, {
                                fileName: "[project]/app/components/MyData.tsx",
                                lineNumber: 23,
                                columnNumber: 48
                            }, this),
                            " in the project folder ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: ".data/"
                            }, void 0, false, {
                                fileName: "[project]/app/components/MyData.tsx",
                                lineNumber: 23,
                                columnNumber: 85
                            }, this),
                            " (git-ignored): answers, uploads, private memory, chat and traces. It survives restarts (“save locally between visits”) and is never added to the public knowledge base."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "When the agent works, the relevant parts are sent to the LLM via OpenRouter. Sensitive identifiers (tax ID, IBAN, insurance number) are ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "masked"
                            }, void 0, false, {
                                fileName: "[project]/app/components/MyData.tsx",
                                lineNumber: 26,
                                columnNumber: 147
                            }, this),
                            " before being sent (see the context note in the Agent Trace); they are only inserted into the PDF locally."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/MyData.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-2 flex items-center justify-between",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "font-semibold",
                            children: [
                                "🔒 Private memory (",
                                facts.length,
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/MyData.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-2 text-xs text-zinc-500",
                        children: [
                            "A small private vector store: facts from chat and document summaries. The agent searches it with the tool ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "search_user_memory"
                            }, void 0, false, {
                                fileName: "[project]/app/components/MyData.tsx",
                                lineNumber: 34,
                                columnNumber: 157
                            }, this),
                            "."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 34,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "mb-2 flex gap-2",
                        onSubmit: async (e)=>{
                            e.preventDefault();
                            if (!note.trim()) return;
                            const r = await fetch("/api/memory", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    text: note
                                })
                            }).then((x)=>x.json());
                            setFacts(r.facts);
                            setNote("");
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: note,
                                onChange: (e)=>setNote(e.target.value),
                                placeholder: "Add a private note, e.g. “Ben's contract ends on 31.12.2026”",
                                className: "flex-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-950"
                            }, void 0, false, {
                                fileName: "[project]/app/components/MyData.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                type: "submit",
                                children: "Add"
                            }, void 0, false, {
                                fileName: "[project]/app/components/MyData.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "divide-y divide-zinc-100 text-sm dark:divide-zinc-800",
                        children: facts.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "flex items-start gap-2 py-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex-1",
                                        children: [
                                            f.text,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block text-[11px] text-zinc-400",
                                                children: [
                                                    f.source,
                                                    " · ",
                                                    new Date(f.createdAt).toLocaleString()
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/MyData.tsx",
                                                lineNumber: 53,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/MyData.tsx",
                                        lineNumber: 51,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "text-xs text-red-600",
                                        onClick: async ()=>{
                                            const r = await fetch(`/api/memory?id=${f.id}`, {
                                                method: "DELETE"
                                            }).then((x)=>x.json());
                                            setFacts(r.facts);
                                        },
                                        children: "delete"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/MyData.tsx",
                                        lineNumber: 57,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, f.id, true, {
                                fileName: "[project]/app/components/MyData.tsx",
                                lineNumber: 50,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/MyData.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mb-2 font-semibold",
                        children: [
                            "📝 Your answers (",
                            entries.length,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-h-[420px] overflow-auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                            className: "w-full text-xs",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                children: entries.map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "border-t border-zinc-100 align-top dark:border-zinc-800",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-1 pr-2 font-mono text-zinc-500",
                                                children: k
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/MyData.tsx",
                                                lineNumber: 78,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "pr-2",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findField"])(k)?.field.label ?? ""
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/MyData.tsx",
                                                lineNumber: 79,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "break-all",
                                                children: typeof v === "object" ? JSON.stringify(v).slice(0, 160) : String(v)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/MyData.tsx",
                                                lineNumber: 80,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, k, true, {
                                        fileName: "[project]/app/components/MyData.tsx",
                                        lineNumber: 77,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/components/MyData.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/components/MyData.tsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/MyData.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mb-2 font-semibold",
                        children: "📜 Suggestion history"
                    }, void 0, false, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "space-y-1 text-xs",
                        children: [
                            s.proposals.slice().reverse().slice(0, 30).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: p.status === "accepted" ? "text-teal-700" : p.status === "rejected" ? "text-red-600" : "text-amber-700",
                                            children: p.status
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/MyData.tsx",
                                            lineNumber: 97,
                                            columnNumber: 17
                                        }, this),
                                        " · ",
                                        p.label,
                                        " = ",
                                        JSON.stringify(p.value),
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-zinc-400",
                                            children: [
                                                "(",
                                                p.origin,
                                                ": ",
                                                p.reason,
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/MyData.tsx",
                                            lineNumber: 97,
                                            columnNumber: 197
                                        }, this)
                                    ]
                                }, p.id, true, {
                                    fileName: "[project]/app/components/MyData.tsx",
                                    lineNumber: 96,
                                    columnNumber: 15
                                }, this)),
                            s.proposals.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "text-zinc-500",
                                children: "No suggestions yet."
                            }, void 0, false, {
                                fileName: "[project]/app/components/MyData.tsx",
                                lineNumber: 100,
                                columnNumber: 40
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/MyData.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "border-red-200 dark:border-red-900",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-semibold text-red-700 dark:text-red-400",
                        children: "Delete everything"
                    }, void 0, false, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-2 text-sm text-zinc-600 dark:text-zinc-400",
                        children: "Removes all answers, uploads, private memory, chat and traces from this computer. The public knowledge base is kept."
                    }, void 0, false, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "danger",
                        onClick: async ()=>{
                            if (confirm("Delete ALL your local data (answers, uploads, memory, chat, traces)?")) {
                                await api.action("reset");
                                load();
                            }
                        },
                        children: "Delete all my data"
                    }, void 0, false, {
                        fileName: "[project]/app/components/MyData.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/MyData.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/MyData.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/Planner.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Planner",
    ()=>Planner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/planner.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/estimate.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const KIND_STYLE = {
    "": "bg-zinc-50 text-zinc-400 dark:bg-zinc-800/60",
    BEG: "bg-teal-600 text-white",
    EGP: "bg-sky-500 text-white",
    PB: "bg-violet-600 text-white"
};
const NEXT = {
    "": "BEG",
    BEG: "EGP",
    EGP: "PB",
    PB: ""
};
function Planner({ api }) {
    const a = api.state.answers;
    const ps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicants"])(a);
    const months = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planMonths"])(a);
    const hours = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planHours"])(a);
    const birth = String(a["child.birthDate"] ?? "");
    const lms = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>birth ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lifeMonths"])(birth) : [], [
        birth
    ]);
    const issues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validatePlan"])(a), [
        a
    ]);
    const est = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["estimatePlan"])(a), [
        a
    ]);
    const dl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deadline"])(a), [
        a
    ]);
    const [opts, setOpts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [range, setRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        p: "A",
        kind: "BEG",
        from: 1,
        to: 12
    });
    const mother = a["setup.birthParent"];
    const maternity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motherHasMaternityBenefit"])(a);
    const setMonths = (p, arr)=>api.setAnswers({
            "plan.months": {
                ...months,
                [p]: arr
            }
        });
    const setHour = (p, lm, h)=>{
        const arr = [
            ...hours[p]
        ];
        arr[lm] = h;
        api.setAnswers({
            "plan.hours": {
                ...hours,
                [p]: arr
            }
        });
    };
    const cycle = (p, lm)=>{
        const arr = [
            ...months[p]
        ];
        arr[lm] = NEXT[arr[lm] || ""];
        if (arr[lm] === "BEG" && lm > 14 + 4) arr[lm] = "EGP";
        setMonths(p, arr);
    };
    const applyRange = ()=>{
        const arr = [
            ...months[range.p]
        ];
        for(let lm = Math.max(1, range.from); lm <= Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_LM"], range.to); lm++)arr[lm] = range.kind;
        setMonths(range.p, arr);
    };
    const lastUsed = Math.max(14, ...ps.map((p)=>months[p].reduce((acc, v, i)=>v ? i : acc, 0)));
    const showTo = Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_LM"], Math.max(lastUsed + 4, 18));
    const amountFor = (p, lm)=>est.rows.find((r)=>r.parent === p && r.lm === lm)?.amount;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Explainer"], {
                title: "How the planner works (and where the rules come from)",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Click a month to cycle: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "text-teal-700",
                                children: "BEG"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 58,
                                columnNumber: 35
                            }, this),
                            " Basiselterngeld → ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "text-sky-600",
                                children: "EGP"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 58,
                                columnNumber: 90
                            }, this),
                            " ElterngeldPlus → ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "text-violet-700",
                                children: "PB"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 58,
                                columnNumber: 143
                            }, this),
                            " Partnerschaftsbonus → empty. Enter weekly working hours if you work in that month."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "The checks below are a deterministic ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "rules engine"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 60,
                                columnNumber: 49
                            }, this),
                            " (TypeScript code implementing § 4 BEEG) – not the AI. The AI agent calls the same code via its ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "check_month_plan"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 60,
                                columnNumber: 164
                            }, this),
                            " tool, so it never has to “guess” legal rules. The estimate uses the same principle."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Planner.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            dl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `rounded-lg px-3 py-2 text-sm ${dl.lostPlannedMonths.length ? "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200" : "bg-sky-50 text-sky-900 dark:bg-sky-950 dark:text-sky-200"}`,
                children: [
                    "⏰ ",
                    dl.beforeBirth ? "The child is not born yet – you can prepare everything now and submit right after the birth." : `Today is in LM ${dl.todayLM}. An application arriving today is paid from LM ${dl.firstPayableLM}.`,
                    " ",
                    dl.deadlineForLM1 && !dl.beforeBirth ? `To keep LM 1, the application must arrive by ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDE"])(dl.deadlineForLM1)}.` : "",
                    dl.lostPlannedMonths.length ? ` Planned months ${dl.lostPlannedMonths.join(", ")} would be LOST – submit immediately!` : ""
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Planner.tsx",
                lineNumber: 64,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-end gap-2 rounded-lg border border-dashed border-zinc-300 p-2 text-sm dark:border-zinc-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-medium",
                        children: "Quick fill:"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        className: "rounded border px-2 py-1 dark:border-zinc-700 dark:bg-zinc-900",
                        value: range.p,
                        onChange: (e)=>setRange({
                                ...range,
                                p: e.target.value
                            }),
                        children: ps.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: p,
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, p)
                            }, p, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 74,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        className: "rounded border px-2 py-1 dark:border-zinc-700 dark:bg-zinc-900",
                        value: range.kind,
                        onChange: (e)=>setRange({
                                ...range,
                                kind: e.target.value
                            }),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "BEG",
                                children: "Basiselterngeld"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "EGP",
                                children: "ElterngeldPlus"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "PB",
                                children: "Partnership bonus"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "(clear)"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    "LM ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "number",
                        min: 1,
                        max: 32,
                        className: "w-14 rounded border px-1 py-1 dark:border-zinc-700 dark:bg-zinc-900",
                        value: range.from,
                        onChange: (e)=>setRange({
                                ...range,
                                from: +e.target.value
                            })
                    }, void 0, false, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 85,
                        columnNumber: 12
                    }, this),
                    "to ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "number",
                        min: 1,
                        max: 32,
                        className: "w-14 rounded border px-1 py-1 dark:border-zinc-700 dark:bg-zinc-900",
                        value: range.to,
                        onChange: (e)=>setRange({
                                ...range,
                                to: +e.target.value
                            })
                    }, void 0, false, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 86,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: applyRange,
                        children: "Apply"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "ghost",
                        onClick: ()=>api.setAnswers({
                                "plan.months": {},
                                "plan.hours": {}
                            }),
                        children: "Clear plan"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Planner.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-4 xl:grid-cols-[1fr_300px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                            className: "w-full text-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                    className: "bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/60",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                className: "px-2 py-1.5 text-left",
                                                children: "LM"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Planner.tsx",
                                                lineNumber: 98,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                className: "px-2 py-1.5 text-left",
                                                children: "Dates"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Planner.tsx",
                                                lineNumber: 99,
                                                columnNumber: 17
                                            }, this),
                                            ps.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "px-2 py-1.5 text-left",
                                                    colSpan: 2,
                                                    children: [
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, p),
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-normal",
                                                            children: "(kind · h/week)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/Planner.tsx",
                                                            lineNumber: 102,
                                                            columnNumber: 40
                                                        }, this)
                                                    ]
                                                }, p, true, {
                                                    fileName: "[project]/app/components/Planner.tsx",
                                                    lineNumber: 101,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 97,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/Planner.tsx",
                                    lineNumber: 96,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                    children: Array.from({
                                        length: showTo
                                    }, (_, i)=>i + 1).map((lm)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            className: `border-t border-zinc-100 dark:border-zinc-800 ${lm === 15 ? "border-t-2 border-t-zinc-300" : ""}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "px-2 py-1 font-mono text-xs",
                                                    children: lm
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Planner.tsx",
                                                    lineNumber: 110,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "whitespace-nowrap px-2 py-1 text-xs text-zinc-500",
                                                    children: [
                                                        lms[lm - 1] ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDE"])(lms[lm - 1].start).slice(0, 6)}–${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtDE"])(lms[lm - 1].end)}` : "–",
                                                        maternity && mother && lm <= 2 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-1 rounded bg-pink-100 px-1 text-[10px] text-pink-800 dark:bg-pink-950 dark:text-pink-200",
                                                            children: "maternity"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/Planner.tsx",
                                                            lineNumber: 113,
                                                            columnNumber: 55
                                                        }, this) : null
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/components/Planner.tsx",
                                                    lineNumber: 111,
                                                    columnNumber: 19
                                                }, this),
                                                ps.map((p)=>{
                                                    const k = months[p][lm];
                                                    const amt = amountFor(p, lm);
                                                    return [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "px-1 py-0.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: ()=>cycle(p, lm),
                                                                    className: `w-16 rounded px-1 py-1 text-xs font-semibold ${KIND_STYLE[k]}`,
                                                                    title: amt !== undefined ? `≈ ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtEUR"])(amt)}` : "click to set",
                                                                    children: k || "–"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/components/Planner.tsx",
                                                                    lineNumber: 120,
                                                                    columnNumber: 25
                                                                }, this),
                                                                amt !== undefined ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "ml-1 text-[10px] text-zinc-500",
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtEUR"])(amt)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/components/Planner.tsx",
                                                                    lineNumber: 123,
                                                                    columnNumber: 46
                                                                }, this) : null
                                                            ]
                                                        }, `${p}k`, true, {
                                                            fileName: "[project]/app/components/Planner.tsx",
                                                            lineNumber: 119,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "px-1 py-0.5",
                                                            children: k ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                "aria-label": `hours ${p} LM ${lm}`,
                                                                type: "number",
                                                                min: 0,
                                                                max: 40,
                                                                value: hours[p][lm] || "",
                                                                placeholder: "0",
                                                                onChange: (e)=>setHour(p, lm, Number(e.target.value)),
                                                                className: "w-12 rounded border border-zinc-200 px-1 py-0.5 text-xs dark:border-zinc-700 dark:bg-zinc-900"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Planner.tsx",
                                                                lineNumber: 126,
                                                                columnNumber: 30
                                                            }, this) : null
                                                        }, `${p}h`, false, {
                                                            fileName: "[project]/app/components/Planner.tsx",
                                                            lineNumber: 125,
                                                            columnNumber: 23
                                                        }, this)
                                                    ];
                                                })
                                            ]
                                        }, lm, true, {
                                            fileName: "[project]/app/components/Planner.tsx",
                                            lineNumber: 109,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/components/Planner.tsx",
                                    lineNumber: 107,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/Planner.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-1 font-medium",
                                        children: "Rule check"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, this),
                                    issues.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-teal-700 dark:text-teal-400",
                                        children: "✓ No rule violations found."
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 139,
                                        columnNumber: 36
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-1.5",
                                        children: issues.map((i, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: `rounded px-2 py-1 text-xs ${i.level === "error" ? "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200" : i.level === "warning" ? "bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200" : "bg-sky-50 text-sky-900 dark:bg-sky-950 dark:text-sky-200"}`,
                                                children: [
                                                    i.message,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "opacity-60",
                                                        children: [
                                                            "(",
                                                            i.rule,
                                                            ")"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/Planner.tsx",
                                                        lineNumber: 143,
                                                        columnNumber: 31
                                                    }, this)
                                                ]
                                            }, n, true, {
                                                fileName: "[project]/app/components/Planner.tsx",
                                                lineNumber: 142,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 140,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-1 font-medium",
                                        children: "Estimate"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 149,
                                        columnNumber: 13
                                    }, this),
                                    ps.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, p),
                                                        " ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-zinc-500",
                                                            children: [
                                                                "(",
                                                                est.perParent[p]?.months ?? 0,
                                                                " months)"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/components/Planner.tsx",
                                                            lineNumber: 153,
                                                            columnNumber: 38
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/components/Planner.tsx",
                                                    lineNumber: 152,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtEUR"])(est.perParent[p]?.total ?? 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Planner.tsx",
                                                    lineNumber: 155,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, p, true, {
                                            fileName: "[project]/app/components/Planner.tsx",
                                            lineNumber: 151,
                                            columnNumber: 15
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-1 flex justify-between border-t pt-1 font-semibold dark:border-zinc-700",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Total"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Planner.tsx",
                                                lineNumber: 159,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtEUR"])(est.total)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Planner.tsx",
                                                lineNumber: 160,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-1 text-[11px] text-zinc-500",
                                        children: [
                                            "Based on the net income entered in step 11 (and 13 for part-time). ",
                                            est.siblingBonus ? "Includes sibling bonus. " : "",
                                            "Maternity-benefit months count as 0 €. Not an official decision."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 162,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this),
                            ps.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "flex items-start gap-2 text-xs",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "checkbox",
                                            checked: a[`${p}.incomeReduced`] === "yes",
                                            onChange: (e)=>api.setAnswers({
                                                    [`${p}.incomeReduced`]: e.target.checked ? "yes" : "no"
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/Planner.tsx",
                                            lineNumber: 168,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, p),
                                                ": earned income is reduced after the birth in at least 2 claimed months (needed for the 2 partner months → 14 in total)"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/Planner.tsx",
                                            lineNumber: 169,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, p, true, {
                                    fileName: "[project]/app/components/Planner.tsx",
                                    lineNumber: 167,
                                    columnNumber: 13
                                }, this)),
                            ps.length === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "flex items-start gap-2 text-xs",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: a["A.singleParentRelief"] === "yes",
                                        onChange: (e)=>api.setAnswers({
                                                "A.singleParentRelief": e.target.checked ? "yes" : "no"
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 174,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Single parent with tax relief (§ 24b EStG) – may claim all 14 months alone"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 175,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 173,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-lg border border-violet-200 p-3 text-sm dark:border-violet-900",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-medium",
                                                children: "Plan optimiser"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Planner.tsx",
                                                lineNumber: 180,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: ()=>setOpts((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["optimise"])(a)),
                                                children: "Compare options"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Planner.tsx",
                                                lineNumber: 181,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this),
                                    opts && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-2 space-y-2",
                                        children: opts.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: `rounded border p-2 text-xs ${o.valid ? "border-zinc-200 dark:border-zinc-700" : "border-red-200 opacity-70 dark:border-red-900"}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between font-medium",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: o.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Planner.tsx",
                                                                lineNumber: 188,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtEUR"])(o.total)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Planner.tsx",
                                                                lineNumber: 189,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/Planner.tsx",
                                                        lineNumber: 187,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-zinc-500",
                                                        children: [
                                                            o.description,
                                                            " Covers until LM ",
                                                            o.coveredUntilLM,
                                                            ".",
                                                            o.needsWork ? " Requires both to work 24–32 h/week in bonus months." : ""
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/Planner.tsx",
                                                        lineNumber: 191,
                                                        columnNumber: 21
                                                    }, this),
                                                    !o.valid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-red-600",
                                                        children: o.issues[0]
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Planner.tsx",
                                                        lineNumber: 194,
                                                        columnNumber: 34
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "mt-1 font-medium text-teal-700 dark:text-teal-400",
                                                        onClick: ()=>api.setAnswers({
                                                                "plan.months": o.months,
                                                                "plan.hours": o.hours
                                                            }),
                                                        children: "Use this plan"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Planner.tsx",
                                                        lineNumber: 195,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, o.name, true, {
                                                fileName: "[project]/app/components/Planner.tsx",
                                                lineNumber: 186,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Planner.tsx",
                                        lineNumber: 184,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Planner.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Planner.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Planner.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Planner.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/RagExplorer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RagExplorer",
    ()=>RagExplorer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$SourceText$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/SourceText.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function RagExplorer() {
    const [meta, setMeta] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sel, setSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [chunks, setChunks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [kind, setKind] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("How long can I receive ElterngeldPlus?");
    const [official, setOfficial] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hits, setHits] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [searchInfo, setSearchInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [ev, setEv] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [evBusy, setEvBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const loadMeta = ()=>fetch("/api/rag?sources=1").then((r)=>r.json()).then(setMeta);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        loadMeta();
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (sel) fetch(`/api/rag?source=${encodeURIComponent(sel)}`).then((r)=>r.json()).then((d)=>setChunks(d.chunks));
    }, [
        sel
    ]);
    const search = async ()=>{
        const r = await fetch(`/api/rag?q=${encodeURIComponent(q)}&k=8${official ? "&official=1" : ""}`).then((x)=>x.json());
        setHits(r.hits);
        setSearchInfo({
            cost: r.embedding?.cost,
            ms: r.embedding?.ms,
            tokens: r.embedding?.tokens
        });
    };
    const runEval = async (mode)=>{
        setEvBusy(mode);
        const body = mode === "answers" ? {
            mode: "answers"
        } : {
            mode: "retrieval",
            bilingual: mode === "retrieval"
        };
        setEv({
            mode,
            ...await fetch("/api/eval", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(body)
            }).then((r)=>r.json())
        });
        setEvBusy(null);
    };
    const sources = (meta?.sources ?? []).filter((s)=>kind === "all" || s.kind === kind || kind === "agent" && s.addedBy === "agent");
    const maxScore = Math.max(0.0001, ...(hits ?? []).map((h)=>h.score));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-lg font-semibold",
                        children: "Knowledge base (RAG)"
                    }, void 0, false, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-sm text-zinc-600 dark:text-zinc-400",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Retrieval-Augmented Generation"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this),
                            ": instead of relying on what the language model memorised, ElternPilot first ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: "retrieves"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 50,
                                columnNumber: 125
                            }, this),
                            " relevant passages from trusted documents and gives them to the model, which must cite them. This page shows exactly what is in the knowledge base."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 flex flex-wrap items-center gap-1.5 text-xs",
                        children: [
                            "Sources (web pages, PDFs)",
                            "Clean & split into chunks (~1,100 chars)",
                            `Embeddings (${meta?.model ?? "…"}, ${meta?.dims ?? "…"} dims)`,
                            "Vector store (rag/public/*.bin)",
                            "Query → embedding",
                            "Similarity + keywords + trust",
                            "Top-k chunks → LLM prompt",
                            "Answer with [[citations]]"
                        ].map((t, i, arr)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded-lg border border-zinc-300 bg-zinc-50 px-2 py-1 dark:border-zinc-700 dark:bg-zinc-800",
                                        children: t
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 55,
                                        columnNumber: 15
                                    }, this),
                                    i < arr.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-zinc-400",
                                        children: "→"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 56,
                                        columnNumber: 38
                                    }, this)
                                ]
                            }, t, true, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    meta && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                label: "Sources",
                                value: meta.sources.length
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 62,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                label: "Chunks",
                                value: meta.totalChunks
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 63,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                label: "Official / law / form",
                                value: meta.sources.filter((s)=>s.kind !== "community").length
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 64,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                label: "Experience reports",
                                value: meta.sources.filter((s)=>s.kind === "community").length
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 65,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 61,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Explainer"], {
                            title: "Public knowledge vs. your private data",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "This index contains only ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "public"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 71,
                                        columnNumber: 40
                                    }, this),
                                    " documents (law, official forms and information, community experience). Your own answers, uploads and notes live in a separate ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "private store"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 71,
                                        columnNumber: 180
                                    }, this),
                                    " (tab “My data”) with its own retriever – they are never written into this index. When the agent researches the web, the new page is added here, marked “added by agent”."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 70,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/components/RagExplorer.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/RagExplorer.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mb-2 font-semibold",
                        children: "🔎 Search playground"
                    }, void 0, false, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "flex flex-wrap gap-2",
                        onSubmit: (e)=>{
                            e.preventDefault();
                            search();
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: q,
                                onChange: (e)=>setQ(e.target.value),
                                className: "min-w-[240px] flex-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-950"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 86,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "flex items-center gap-1 text-xs",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: official,
                                        onChange: (e)=>setOfficial(e.target.checked)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 88,
                                        columnNumber: 13
                                    }, this),
                                    " official only"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "primary",
                                type: "submit",
                                children: "Search"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 90,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    searchInfo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 text-xs text-zinc-500",
                        children: [
                            "Query embedded in ",
                            searchInfo.ms,
                            " ms · ",
                            searchInfo.tokens,
                            " tokens · ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(searchInfo.cost),
                            " · score = cosine similarity + 0.12 × keyword overlap + trust bonus. Try asking in German and English – the multilingual embedding model maps both into the same vector space."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 95,
                        columnNumber: 11
                    }, this),
                    hits && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "mt-3 space-y-2",
                        children: hits.map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "rounded-lg border border-zinc-200 p-2.5 text-sm dark:border-zinc-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KindBadge"], {
                                                kind: h.chunk.kind
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 104,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: h.chunk.url,
                                                target: "_blank",
                                                rel: "noreferrer",
                                                className: "font-medium hover:underline",
                                                children: h.chunk.title
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 105,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-zinc-400",
                                                children: h.chunk.id
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 108,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 103,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-1.5 flex h-2 overflow-hidden rounded bg-zinc-100 dark:bg-zinc-800",
                                        title: `vector ${h.vectorScore} · keyword ${h.keywordScore} · trust ${h.trustBonus}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-teal-600",
                                                style: {
                                                    width: `${h.vectorScore / maxScore * 100}%`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 111,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-amber-500",
                                                style: {
                                                    width: `${0.12 * h.keywordScore / maxScore * 100}%`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 112,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-violet-500",
                                                style: {
                                                    width: `${h.trustBonus / maxScore * 100}%`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 113,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 110,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-0.5 text-[11px] text-zinc-500",
                                        children: [
                                            "score ",
                                            h.score,
                                            " = ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-teal-700",
                                                children: [
                                                    "vector ",
                                                    h.vectorScore
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 116,
                                                columnNumber: 37
                                            }, this),
                                            " + ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-amber-700",
                                                children: [
                                                    "keyword ",
                                                    h.keywordScore,
                                                    "×0.12"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 116,
                                                columnNumber: 101
                                            }, this),
                                            " + ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-violet-700",
                                                children: [
                                                    "trust ",
                                                    h.trustBonus
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 116,
                                                columnNumber: 173
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 115,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$SourceText$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SourceText"], {
                                        id: h.chunk.id,
                                        text: h.chunk.text,
                                        section: h.chunk.section,
                                        className: "mt-1",
                                        textClassName: "line-clamp-4 text-xs text-zinc-600 dark:text-zinc-400"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 118,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, h.chunk.id, true, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 102,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/RagExplorer.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-2 flex flex-wrap items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-semibold",
                                children: "📚 Sources"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 127,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-1 text-xs",
                                children: [
                                    "all",
                                    "law",
                                    "official",
                                    "form",
                                    "community",
                                    "agent"
                                ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setKind(k),
                                        className: `rounded-full px-2.5 py-1 ${kind === k ? "bg-teal-700 text-white" : "bg-zinc-100 dark:bg-zinc-800"}`,
                                        children: k === "agent" ? "added by agent" : k
                                    }, k, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 130,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "overflow-x-auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                            className: "w-full text-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                    className: "text-left text-xs text-zinc-500",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                className: "py-1",
                                                children: "Source"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 140,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Type"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 141,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Trust"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 142,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Lang"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 143,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Chunks"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 144,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 139,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                    lineNumber: 138,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                    children: sources.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            className: `cursor-pointer border-t border-zinc-100 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50 ${sel === s.id ? "bg-teal-50 dark:bg-teal-950" : ""}`,
                                            onClick: ()=>setSel(s.id),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "py-1.5 pr-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "font-medium",
                                                            children: s.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/RagExplorer.tsx",
                                                            lineNumber: 151,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                            href: s.url,
                                                            target: "_blank",
                                                            rel: "noreferrer",
                                                            className: "text-xs text-sky-700 hover:underline dark:text-sky-300",
                                                            onClick: (e)=>e.stopPropagation(),
                                                            children: s.url.replace(/^https?:\/\//, "").slice(0, 60)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/RagExplorer.tsx",
                                                            lineNumber: 152,
                                                            columnNumber: 21
                                                        }, this),
                                                        s.note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-zinc-500",
                                                            children: s.note
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/RagExplorer.tsx",
                                                            lineNumber: 155,
                                                            columnNumber: 32
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                                    lineNumber: 150,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KindBadge"], {
                                                            kind: s.kind
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/RagExplorer.tsx",
                                                            lineNumber: 158,
                                                            columnNumber: 21
                                                        }, this),
                                                        s.addedBy === "agent" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-[10px] text-violet-600",
                                                            children: "added by agent"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/RagExplorer.tsx",
                                                            lineNumber: 159,
                                                            columnNumber: 47
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                                    lineNumber: 157,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: "★".repeat(s.trust)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                                    lineNumber: 161,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: s.lang
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                                    lineNumber: 162,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: s.chunkCount
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                                    lineNumber: 163,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, s.id, true, {
                                            fileName: "[project]/app/components/RagExplorer.tsx",
                                            lineNumber: 149,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                    lineNumber: 147,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/RagExplorer.tsx",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this),
                    sel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "mb-2 text-sm font-semibold",
                                children: [
                                    "Chunks of “",
                                    sel,
                                    "” (",
                                    chunks.length,
                                    ") – this is exactly what the model can see"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 171,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-h-[480px] space-y-2 overflow-y-auto pr-1",
                                children: chunks.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-lg bg-zinc-50 p-2.5 text-xs dark:bg-zinc-800/60",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-1 flex flex-wrap items-center gap-2 text-zinc-500",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-mono",
                                                        children: c.id
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                                        lineNumber: 178,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: c.url,
                                                        target: "_blank",
                                                        rel: "noreferrer",
                                                        className: "text-sky-700 hover:underline dark:text-sky-300",
                                                        children: "open ↗"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                                        lineNumber: 179,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 177,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$SourceText$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SourceText"], {
                                                id: c.id,
                                                text: c.text,
                                                section: c.section
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/RagExplorer.tsx",
                                                lineNumber: 183,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, c.id, true, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 176,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 174,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 170,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/RagExplorer.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mb-1 font-semibold",
                        children: "🧪 Evaluation"
                    }, void 0, false, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 192,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-2 text-sm text-zinc-600 dark:text-zinc-400",
                        children: [
                            "How good is retrieval? 10 test questions with expected sources/keywords (",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "rag/eval/questions.json"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 194,
                                columnNumber: 84
                            }, this),
                            "). ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Hit rate"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 194,
                                columnNumber: 123
                            }, this),
                            " = an expected source is in the top 5; ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "MRR"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 194,
                                columnNumber: 177
                            }, this),
                            " = how high it ranks; ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "keyword coverage"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 194,
                                columnNumber: 209
                            }, this),
                            " = expected facts present. The answer eval uses ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "LLM-as-judge"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 194,
                                columnNumber: 280
                            }, this),
                            " to rate faithfulness to the retrieved context."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: ()=>runEval("retrieval"),
                                disabled: !!evBusy,
                                children: evBusy === "retrieval" ? "Running…" : "Retrieval eval (EN + DE queries)"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 197,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: ()=>runEval("retrieval-en"),
                                disabled: !!evBusy,
                                children: evBusy === "retrieval-en" ? "Running…" : "Retrieval eval (English only)"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: ()=>runEval("answers"),
                                disabled: !!evBusy,
                                children: evBusy === "answers" ? "Running…" : "Answer eval (LLM-as-judge, ~$0.01)"
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 203,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this),
                    ev && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-3",
                                children: [
                                    "hitRate" in ev && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                        label: "Hit rate @5",
                                        value: `${Math.round(Number(ev.hitRate) * 100)} %`
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 210,
                                        columnNumber: 35
                                    }, this),
                                    "mrr" in ev && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                        label: "MRR",
                                        value: String(ev.mrr)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 211,
                                        columnNumber: 31
                                    }, this),
                                    "keywordCoverage" in ev && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                        label: "Keyword coverage",
                                        value: `${Math.round(Number(ev.keywordCoverage) * 100)} %`
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 212,
                                        columnNumber: 43
                                    }, this),
                                    "faithful" in ev && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                        label: "Faithfulness (1-5)",
                                        value: String(ev.faithful)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 213,
                                        columnNumber: 36
                                    }, this),
                                    "relevant" in ev && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                        label: "Relevance (1-5)",
                                        value: String(ev.relevant)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 214,
                                        columnNumber: 36
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                        label: "Cost",
                                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(Number(ev.cost))
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/RagExplorer.tsx",
                                        lineNumber: 215,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 209,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                className: "mt-2 w-full text-xs",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                    children: ev.rows.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            className: "border-t border-zinc-100 align-top dark:border-zinc-800",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "py-1 pr-2",
                                                    children: String(r.question)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                                    lineNumber: 221,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "pr-2",
                                                    children: "hit" in r ? r.hit ? `✓ rank ${r.rank}` : "✗" : `faithful ${r.faithful} · relevant ${r.relevant}`
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                                    lineNumber: 222,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "text-zinc-500",
                                                    children: "top" in r ? r.top.join(", ") : String(r.comment)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                                    lineNumber: 223,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/app/components/RagExplorer.tsx",
                                            lineNumber: 220,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/components/RagExplorer.tsx",
                                    lineNumber: 218,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/components/RagExplorer.tsx",
                                lineNumber: 217,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/RagExplorer.tsx",
                        lineNumber: 208,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/RagExplorer.tsx",
                lineNumber: 191,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/RagExplorer.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
function Stat({ label, value }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[11px] uppercase tracking-wide text-zinc-500",
                children: label
            }, void 0, false, {
                fileName: "[project]/app/components/RagExplorer.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-lg font-semibold",
                children: value
            }, void 0, false, {
                fileName: "[project]/app/components/RagExplorer.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/RagExplorer.tsx",
        lineNumber: 237,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/Review.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Review",
    ()=>Review
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$checks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/checks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/estimate.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function Review({ api, goTab }) {
    const a = api.state.answers;
    const uploads = api.state.uploads;
    const rules = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$checks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["consistencyChecks"])(a), [
        a
    ]);
    const docs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$checks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["checklist"])(a, uploads.map((u)=>({
                id: u.id,
                filename: u.filename,
                docType: u.docType,
                parent: u.parent
            }))), [
        a,
        uploads
    ]);
    const est = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$estimate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["estimatePlan"])(a), [
        a
    ]);
    const [ai, setAi] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [info, setInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const ps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicants"])(a);
    const errors = rules.filter((r)=>r.level === "error");
    const stepKeyFor = (stepId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildSteps"])(a).find((i)=>i.step.id === stepId && i.visible)?.key;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (async ()=>{
            await api.flush();
            const out = {};
            for (const p of ps)out[p] = await fetch(`/api/pdf?parent=${p}&info=1`).then((r)=>r.json());
            setInfo(out);
        })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        ps.join(",")
    ]);
    const runAi = async ()=>{
        setBusy(true);
        await api.flush();
        const r = await fetch("/api/review", {
            method: "POST"
        }).then((x)=>x.json());
        if (r.error) alert(`AI review failed: ${r.error}`);
        else setAi(r);
        setBusy(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mb-2 font-semibold",
                        children: [
                            "1 · Rule-engine checks ",
                            errors.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-red-600",
                                children: [
                                    "(",
                                    errors.length,
                                    " to fix)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 52,
                                columnNumber: 84
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-teal-600",
                                children: "✓"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 52,
                                columnNumber: 149
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "space-y-1",
                        children: [
                            rules.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "text-sm text-teal-700",
                                children: "No problems found by the deterministic checks."
                            }, void 0, false, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 54,
                                columnNumber: 34
                            }, this),
                            rules.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: `flex items-start justify-between gap-2 rounded px-2 py-1.5 text-sm ${r.level === "error" ? "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200" : r.level === "warning" ? "bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200" : "bg-sky-50 text-sky-900 dark:bg-sky-950 dark:text-sky-200"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: r.message
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/Review.tsx",
                                            lineNumber: 57,
                                            columnNumber: 15
                                        }, this),
                                        stepKeyFor(r.stepId) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "shrink-0 text-xs font-medium underline",
                                            onClick: ()=>api.setCurrentStep(stepKeyFor(r.stepId)),
                                            children: "fix →"
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/Review.tsx",
                                            lineNumber: 59,
                                            columnNumber: 17
                                        }, this) : null
                                    ]
                                }, i, true, {
                                    fileName: "[project]/app/components/Review.tsx",
                                    lineNumber: 56,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Review.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-2 flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-semibold",
                                children: "2 · AI review (LLM + RAG, structured output)"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: runAi,
                                disabled: busy,
                                children: busy ? "Reviewing…" : ai ? "Run again" : "Run AI review"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Explainer"], {
                        title: "What happens when you click this?",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "The server retrieves “common mistakes” and rule chunks from the public knowledge base (RAG), sends them with your (masked) answers and the rule-engine results to the LLM, and forces the answer into a JSON schema (structured output) – so the UI can render each finding with its level, the step to fix and the supporting sources."
                        }, void 0, false, {
                            fileName: "[project]/app/components/Review.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    ai && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs text-zinc-500",
                                children: [
                                    (ai.ms / 1000).toFixed(1),
                                    " s · ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(ai.cost)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Markdown"], {
                                text: ai.ai.overall
                            }, void 0, false, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 83,
                                columnNumber: 13
                            }, this),
                            ai.ai.findings.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `rounded-lg border p-2.5 text-sm ${f.level === "error" ? "border-red-300" : f.level === "warning" ? "border-amber-300" : "border-sky-300"} dark:border-zinc-700`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 font-medium",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: f.level === "error" ? "⛔" : f.level === "warning" ? "⚠️" : "💡"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Review.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 19
                                                }, this),
                                                f.title,
                                                stepKeyFor(f.stepId) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "ml-auto text-xs font-normal underline",
                                                    onClick: ()=>api.setCurrentStep(stepKeyFor(f.stepId)),
                                                    children: "go to step →"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Review.tsx",
                                                    lineNumber: 90,
                                                    columnNumber: 21
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/Review.tsx",
                                            lineNumber: 86,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Markdown"], {
                                            text: `${f.detail} ${f.citations.map((c)=>`[[${c}]]`).join(" ")}`,
                                            citations: ai.citations
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/Review.tsx",
                                            lineNumber: 95,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/app/components/Review.tsx",
                                    lineNumber: 85,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 79,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Review.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mb-2 font-semibold",
                        children: [
                            "3 · Documents (",
                            docs.filter((d)=>d.uploaded).length,
                            "/",
                            docs.length,
                            " uploaded)"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "grid gap-1 text-sm sm:grid-cols-2",
                        children: docs.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "flex gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: d.uploaded ? "✅" : "⬜"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Review.tsx",
                                        lineNumber: 107,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            d.label,
                                            d.parent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-zinc-500",
                                                children: [
                                                    " – ",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, d.parent)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Review.tsx",
                                                lineNumber: 110,
                                                columnNumber: 29
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Review.tsx",
                                        lineNumber: 108,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, d.id, true, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 106,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 104,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "mt-1 text-xs font-medium text-teal-700 dark:text-teal-400",
                        onClick: ()=>goTab("documents"),
                        children: "Manage documents →"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Review.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mb-2 font-semibold",
                        children: "4 · Your filled applications"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-2 text-sm text-zinc-600 dark:text-zinc-400",
                        children: [
                            "One official Hessen PDF per applying parent, filled with your answers (blue “ink”). Estimated Elterngeld for your plan: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtEUR"])(est.total)
                            }, void 0, false, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 123,
                                columnNumber: 131
                            }, this),
                            "."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-3 sm:grid-cols-2",
                        children: ps.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-lg border border-zinc-200 p-3 dark:border-zinc-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "font-medium",
                                        children: [
                                            "Application of ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, p)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Review.tsx",
                                        lineNumber: 128,
                                        columnNumber: 15
                                    }, this),
                                    info[p] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-1 text-xs text-zinc-500",
                                        children: [
                                            "Pages ",
                                            info[p].pages.join(", "),
                                            " · ",
                                            info[p].filled,
                                            " entries",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "mt-1 list-disc pl-4",
                                                children: info[p].manual.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: m
                                                    }, m, false, {
                                                        fileName: "[project]/app/components/Review.tsx",
                                                        lineNumber: 134,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Review.tsx",
                                                lineNumber: 132,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Review.tsx",
                                        lineNumber: 130,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-2 flex gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: `/api/pdf?parent=${p}`,
                                                target: "_blank",
                                                rel: "noreferrer",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "primary",
                                                    children: "View PDF"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Review.tsx",
                                                    lineNumber: 141,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Review.tsx",
                                                lineNumber: 140,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: `/api/pdf?parent=${p}&download=1`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                    children: "Download"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Review.tsx",
                                                    lineNumber: 144,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Review.tsx",
                                                lineNumber: 143,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Review.tsx",
                                        lineNumber: 139,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, p, true, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 127,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    errors.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-xs text-amber-700",
                        children: [
                            "You can already generate the PDFs to check them, but fix the ",
                            errors.length,
                            " error(s) above before submitting."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 150,
                        columnNumber: 26
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 flex items-center gap-1.5 text-xs text-zinc-500",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KindBadge"], {
                                kind: "form"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Review.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this),
                            " Source form: Hessisches Amt für Versorgung und Soziales, Stand 04.2025 (familienatlas.de). Submit to your Elterngeldstelle by post – Hessen also offers its own online application at elterngeld.hessen.de."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Review.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Review.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Review.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/SourceText.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SourceText",
    ()=>SourceText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
// Shows a knowledge-base passage in ENGLISH by default (AI translation, cached on the server) with a button to
// switch to the German original. Translations are requested only when the passage scrolls into view, and
// requests from the same moment are batched into one call.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const cache = new Map(); // null = not available (private item, error)
const waiting = new Map();
const queue = [];
let timer = null;
async function flush() {
    timer = null;
    const ids = queue.splice(0, 12);
    if (queue.length) timer = setTimeout(flush, 0);
    let got = {};
    try {
        const r = await fetch("/api/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ids
            })
        });
        got = (await r.json()).translations ?? {};
    } catch  {
    // network error → show the original
    }
    for (const id of ids){
        const t = got[id] ?? null;
        cache.set(id, t);
        for (const cb of waiting.get(id) ?? [])cb(t);
        waiting.delete(id);
    }
}
function requestTranslation(id) {
    if (cache.has(id)) return Promise.resolve(cache.get(id));
    return new Promise((resolve)=>{
        const list = waiting.get(id);
        if (list) return void list.push(resolve);
        waiting.set(id, [
            resolve
        ]);
        queue.push(id);
        if (!timer) timer = setTimeout(flush, 60);
    });
}
function SourceText({ id, text, section, textClassName = "", className = "" }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [tr, setTr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>cache.get(id));
    const [german, setGerman] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (tr !== undefined || !ref.current) return;
        let alive = true;
        const el = ref.current;
        const io = new IntersectionObserver((entries)=>{
            if (!entries.some((e)=>e.isIntersecting)) return;
            io.disconnect();
            requestTranslation(id).then((t)=>alive && setTr(t));
        });
        io.observe(el);
        return ()=>{
            alive = false;
            io.disconnect();
        };
    }, [
        id,
        tr
    ]);
    const showEn = !german && tr && !tr.same;
    const shownSection = showEn ? tr.section ?? section : section;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: className,
        children: [
            shownSection || tr === undefined || tr && !tr.same ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-500",
                children: [
                    shownSection ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-medium text-zinc-600 dark:text-zinc-400",
                        children: shownSection.slice(0, 120)
                    }, void 0, false, {
                        fileName: "[project]/app/components/SourceText.tsx",
                        lineNumber: 92,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ml-auto flex items-center gap-1.5",
                        children: [
                            tr === undefined ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "animate-pulse",
                                children: "translating…"
                            }, void 0, false, {
                                fileName: "[project]/app/components/SourceText.tsx",
                                lineNumber: 98,
                                columnNumber: 15
                            }, this) : null,
                            tr && !tr.same ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: german ? "German original" : "English · AI translation"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/SourceText.tsx",
                                        lineNumber: 102,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: (e)=>{
                                            e.preventDefault();
                                            e.stopPropagation();
                                            setGerman((g)=>!g);
                                        },
                                        className: "rounded border border-zinc-300 px-1.5 py-px font-medium text-teal-700 hover:border-teal-500 dark:border-zinc-600 dark:text-teal-400",
                                        title: german ? "Show the English translation" : "Show the original German text",
                                        children: german ? "Show English" : "Show German original"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/SourceText.tsx",
                                        lineNumber: 105,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/SourceText.tsx",
                                lineNumber: 101,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/SourceText.tsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/SourceText.tsx",
                lineNumber: 90,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: `mt-0.5 whitespace-pre-line ${textClassName}`,
                lang: showEn ? "en" : "de",
                children: showEn ? tr.text : text
            }, void 0, false, {
                fileName: "[project]/app/components/SourceText.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/SourceText.tsx",
        lineNumber: 88,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/Trace.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Trace",
    ()=>Trace
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$SourceText$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/SourceText.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const EXPLAIN = {
    run_start: [
        "▶️ Run started",
        "The user's message is combined with the system prompt (role + rules), a context note (current step, masked answers), recent chat history and the JSON schemas of all tools."
    ],
    llm_call: [
        "🧠 LLM call",
        "The language model reads all messages so far and decides: answer directly, or request one or more tool calls (function calling). Every call costs input + output tokens."
    ],
    tool_call: [
        "🔧 Tool call",
        "The model produced a function name + JSON arguments. It cannot execute anything itself – our server code runs the function."
    ],
    tool_result: [
        "📤 Tool result",
        "The function's output is sent back to the model as a ‘tool message’. The loop continues until the model answers without tool calls."
    ],
    retrieval: [
        "📚 Retrieval (RAG)",
        "The query is turned into an embedding vector and compared with all chunk vectors. The best chunks become evidence the model can cite."
    ],
    memory_write: [
        "🔒 Private memory write",
        "A user-specific fact was stored in the PRIVATE store (never in the public knowledge base)."
    ],
    ui_action: [
        "🖥️ UI action",
        "The agent acted on the interface: moved the wizard or created suggestions that you must confirm (human-in-the-loop)."
    ],
    web_research: [
        "🌐 Web research",
        "OpenRouter's web-search plugin found pages; the best ones were fetched, chunked, embedded and ADDED to the public knowledge base."
    ],
    extraction: [
        "🧾 Document extraction",
        "A vision-capable model read the document and answered in a fixed JSON schema (structured output)."
    ],
    review: [
        "✅ AI review",
        "Rules engine + retrieved sources + LLM with structured output."
    ],
    final: [
        "🏁 Final answer",
        "The final text, the sources it cites, total tokens and cost of this run."
    ],
    error: [
        "⛔ Error",
        "Something failed – the agent reports it instead of guessing."
    ]
};
function Trace({ live }) {
    const [stored, setStored] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [sel, setSel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        fetch("/api/traces").then((r)=>r.json()).then((d)=>setStored(d.events));
    }, [
        live.length
    ]);
    const events = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const seen = new Set(stored.map((e)=>`${e.runId}-${e.t}-${e.type}`));
        return [
            ...stored,
            ...live.filter((e)=>!seen.has(`${e.runId}-${e.t}-${e.type}`))
        ];
    }, [
        stored,
        live
    ]);
    const runs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const m = new Map();
        for (const e of events)m.set(e.runId, [
            ...m.get(e.runId) ?? [],
            e
        ]);
        return [
            ...m.entries()
        ].reverse();
    }, [
        events
    ]);
    const current = sel ?? runs[0]?.[0];
    const evs = runs.find(([id])=>id === current)?.[1] ?? [];
    const totalCost = runs.reduce((s, [, es])=>s + Number(es.find((e)=>e.type === "final")?.cost ?? 0), 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid gap-4 lg:grid-cols-[260px_1fr]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        className: "p-3 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-semibold",
                                children: "Agent runs"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Trace.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs text-zinc-500",
                                children: [
                                    runs.length,
                                    " runs · total ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(totalCost)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Trace.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Trace.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "space-y-1",
                        children: [
                            runs.map(([id, es])=>{
                                const start = es.find((e)=>e.type === "run_start");
                                const fin = es.find((e)=>e.type === "final");
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setSel(id),
                                        className: `w-full rounded-lg px-2 py-1.5 text-left text-xs ${id === current ? "bg-teal-50 dark:bg-teal-950" : "hover:bg-zinc-100 dark:hover:bg-zinc-800"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "line-clamp-2 font-medium",
                                                children: String(start?.message ?? id)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Trace.tsx",
                                                lineNumber: 57,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-zinc-500",
                                                children: [
                                                    es.filter((e)=>e.type === "tool_call").length,
                                                    " tools · ",
                                                    es.filter((e)=>e.type === "llm_call").length,
                                                    " LLM calls · ",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(Number(fin?.cost ?? 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Trace.tsx",
                                                lineNumber: 58,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Trace.tsx",
                                        lineNumber: 56,
                                        columnNumber: 17
                                    }, this)
                                }, id, false, {
                                    fileName: "[project]/app/components/Trace.tsx",
                                    lineNumber: 55,
                                    columnNumber: 15
                                }, this);
                            }),
                            runs.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "text-sm text-zinc-500",
                                children: "No runs yet – ask ElternPilot something in the chat."
                            }, void 0, false, {
                                fileName: "[project]/app/components/Trace.tsx",
                                lineNumber: 65,
                                columnNumber: 33
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Trace.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Trace.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 space-y-2",
                children: evs.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(EventCard, {
                        e: e
                    }, i, false, {
                        fileName: "[project]/app/components/Trace.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/components/Trace.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Trace.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
function EventCard({ e }) {
    const [title, explain] = EXPLAIN[e.type] ?? [
        e.type,
        ""
    ];
    const body = (()=>{
        switch(e.type){
            case "run_start":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-sm",
                            children: [
                                "“",
                                String(e.message),
                                "” · model ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                    children: String(e.model)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/Trace.tsx",
                                    lineNumber: 85,
                                    columnNumber: 45
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 84,
                            columnNumber: 13
                        }, this),
                        Array.isArray(e.tools) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-1 text-xs text-zinc-500",
                            children: [
                                "Tools offered: ",
                                e.tools.join(", ")
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 87,
                            columnNumber: 40
                        }, this),
                        e.contextNote ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                            className: "mt-1 max-h-40 overflow-auto whitespace-pre-wrap rounded bg-zinc-50 p-2 text-[11px] dark:bg-zinc-950",
                            children: String(e.contextNote)
                        }, void 0, false, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 88,
                            columnNumber: 30
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/Trace.tsx",
                    lineNumber: 83,
                    columnNumber: 11
                }, this);
            case "llm_call":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-xs text-zinc-500",
                            children: [
                                "round ",
                                String(e.round),
                                " · ",
                                String(e.inputTokens),
                                " in / ",
                                String(e.outputTokens),
                                " out tokens · ",
                                String(e.ms),
                                " ms · ",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(Number(e.cost)),
                                " · ",
                                String(e.messagesSent),
                                " messages sent"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 94,
                            columnNumber: 13
                        }, this),
                        e.toolCalls.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-1 text-sm",
                            children: [
                                "Requested tools:",
                                " ",
                                e.toolCalls.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        className: "mr-1 rounded bg-zinc-100 px-1 dark:bg-zinc-800",
                                        children: t.name
                                    }, t.name, false, {
                                        fileName: "[project]/app/components/Trace.tsx",
                                        lineNumber: 101,
                                        columnNumber: 19
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 98,
                            columnNumber: 15
                        }, this) : null,
                        e.text ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1 line-clamp-6 text-sm text-zinc-700 dark:text-zinc-300",
                            children: String(e.text)
                        }, void 0, false, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 107,
                            columnNumber: 23
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/Trace.tsx",
                    lineNumber: 93,
                    columnNumber: 11
                }, this);
            case "tool_call":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                    className: "overflow-auto rounded bg-zinc-50 p-2 text-[11px] dark:bg-zinc-950",
                    children: [
                        String(e.name),
                        "(",
                        JSON.stringify(e.args, null, 1),
                        ")"
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/Trace.tsx",
                    lineNumber: 112,
                    columnNumber: 11
                }, this);
            case "tool_result":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                            className: "cursor-pointer text-xs text-zinc-500",
                            children: [
                                String(e.name),
                                " · ",
                                String(e.ms),
                                " ms · ",
                                String(e.chars),
                                " chars (click to expand)"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 119,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                            className: "mt-1 max-h-72 overflow-auto whitespace-pre-wrap rounded bg-zinc-50 p-2 text-[11px] dark:bg-zinc-950",
                            children: pretty(String(e.result))
                        }, void 0, false, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 122,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/Trace.tsx",
                    lineNumber: 118,
                    columnNumber: 11
                }, this);
            case "retrieval":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-xs text-zinc-500",
                            children: [
                                "store: ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: String(e.store)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/Trace.tsx",
                                    lineNumber: 129,
                                    columnNumber: 22
                                }, this),
                                " · query “",
                                String(e.query),
                                "”",
                                e.searched ? ` · ${String(e.searched)} chunks compared` : "",
                                e.embedding?.cost !== undefined ? ` · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(e.embedding.cost)}` : ""
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 128,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                            className: "mt-1 w-full text-xs",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                children: e.hits.map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "border-t border-zinc-100 align-top dark:border-zinc-800",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "py-1 pr-2 font-mono",
                                                children: h.score?.toFixed?.(3)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Trace.tsx",
                                                lineNumber: 136,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "pr-2",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KindBadge"], {
                                                    kind: h.kind
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Trace.tsx",
                                                    lineNumber: 138,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Trace.tsx",
                                                lineNumber: 137,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "font-medium",
                                                        children: [
                                                            h.title,
                                                            " ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-normal text-zinc-400",
                                                                children: h.id
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Trace.tsx",
                                                                lineNumber: 142,
                                                                columnNumber: 35
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/Trace.tsx",
                                                        lineNumber: 141,
                                                        columnNumber: 23
                                                    }, this),
                                                    h.preview ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$SourceText$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SourceText"], {
                                                        id: h.id,
                                                        text: h.preview,
                                                        textClassName: "line-clamp-2 text-zinc-500"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Trace.tsx",
                                                        lineNumber: 144,
                                                        columnNumber: 36
                                                    }, this) : null
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Trace.tsx",
                                                lineNumber: 140,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, h.id, true, {
                                        fileName: "[project]/app/components/Trace.tsx",
                                        lineNumber: 135,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/components/Trace.tsx",
                                lineNumber: 133,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 132,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/Trace.tsx",
                    lineNumber: 127,
                    columnNumber: 11
                }, this);
            case "final":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-xs text-zinc-500",
                            children: [
                                e.tokensIn !== undefined ? `${String(e.tokensIn)} in / ${String(e.tokensOut)} out tokens · ` : "",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(Number(e.cost)),
                                " · ",
                                ((Number(e.ms) || 0) / 1000).toFixed(1),
                                " s"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 155,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-1",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Markdown"], {
                                text: String(e.text ?? ""),
                                citations: e.citations ?? {}
                            }, void 0, false, {
                                fileName: "[project]/app/components/Trace.tsx",
                                lineNumber: 160,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/components/Trace.tsx",
                            lineNumber: 159,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/Trace.tsx",
                    lineNumber: 154,
                    columnNumber: 11
                }, this);
            default:
                {
                    const { runId: _r, t: _t, type: _ty, ...rest } = e;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                        className: "max-h-60 overflow-auto whitespace-pre-wrap rounded bg-zinc-50 p-2 text-[11px] dark:bg-zinc-950",
                        children: JSON.stringify(rest, null, 1)
                    }, void 0, false, {
                        fileName: "[project]/app/components/Trace.tsx",
                        lineNumber: 166,
                        columnNumber: 16
                    }, this);
                }
        }
    })();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "p-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-1 flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-medium",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/app/components/Trace.tsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[11px] text-zinc-400",
                        children: [
                            "+",
                            (e.t / 1000).toFixed(2),
                            " s"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Trace.tsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Trace.tsx",
                lineNumber: 172,
                columnNumber: 7
            }, this),
            explain && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mb-1.5 text-xs text-violet-700 dark:text-violet-300",
                children: explain
            }, void 0, false, {
                fileName: "[project]/app/components/Trace.tsx",
                lineNumber: 176,
                columnNumber: 19
            }, this),
            body
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Trace.tsx",
        lineNumber: 171,
        columnNumber: 5
    }, this);
}
function pretty(s) {
    try {
        return JSON.stringify(JSON.parse(s), null, 1);
    } catch  {
        return s;
    }
}
}),
"[project]/app/components/Wizard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProposalCard",
    ()=>ProposalCard,
    "Wizard",
    ()=>Wizard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/autofill.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$FieldInput$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/FieldInput.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/ui.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Planner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Planner.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$SourceText$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/SourceText.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Review$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Review.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
function ProposalCard({ p, onResolve }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap items-center gap-2 rounded-lg border border-teal-300 bg-teal-50 px-3 py-2 text-sm dark:border-teal-800 dark:bg-teal-950/50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "✨"
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-medium",
                        children: [
                            p.origin === "extraction" ? "Found in your document" : "ElternPilot suggests",
                            ":"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 19,
                        columnNumber: 9
                    }, this),
                    " ",
                    p.label,
                    " = ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono font-semibold",
                        children: Array.isArray(p.value) ? p.value.map((x)=>typeof x === "object" ? JSON.stringify(x) : String(x)).join(", ") : String(p.value)
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 19,
                        columnNumber: 139
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block text-xs text-zinc-600 dark:text-zinc-400",
                        children: p.reason
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                variant: "primary",
                onClick: ()=>onResolve(p.id, true),
                children: "Accept"
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                variant: "ghost",
                onClick: ()=>onResolve(p.id, false),
                children: "Reject"
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
function statusIcon(i, current, passed) {
    if (!i.visible) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "text-zinc-400",
        children: "⤼"
    }, void 0, false, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 33,
        columnNumber: 26
    }, this);
    if (i.complete) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "text-teal-600",
        children: "✓"
    }, void 0, false, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 34,
        columnNumber: 26
    }, this);
    if (current) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "text-teal-700",
        children: "●"
    }, void 0, false, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 35,
        columnNumber: 23
    }, this);
    if (passed) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "font-bold text-red-600",
        "aria-label": "incomplete",
        children: "!"
    }, void 0, false, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 36,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "text-zinc-400",
        children: "○"
    }, void 0, false, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 37,
        columnNumber: 10
    }, this);
}
/** Field keys that belong to a step instance (incl. the planner's month grid). */ function stepKeys(i) {
    const keys = i.step.fields.map((f)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fieldKey"])(i.step, f, i.parent));
    if (i.step.custom === "planner") keys.push("plan.months", "plan.hours");
    return keys;
}
/**
 * Index (in `visible`) of the last step where the user entered something themselves (typed, chose or accepted).
 * Incomplete steps before it were "passed" and get a red mark. Pre-filled values don't count.
 */ function lastManualIndex(visible, meta = {}) {
    const manual = new Set(Object.entries(meta).filter(([, m])=>m.kind === "you" || m.kind === "agent" || m.kind === "demo").map(([k])=>k));
    let last = -1;
    visible.forEach((inst, idx)=>{
        if (stepKeys(inst).some((k)=>manual.has(k))) last = idx;
    });
    return last;
}
function Wizard({ api, onAsk, goTab }) {
    const s = api.state;
    const a = s.answers;
    const steps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildSteps"])(a), [
        a
    ]);
    const visible = steps.filter((x)=>x.visible);
    const current = steps.find((x)=>x.key === s.currentStep && x.visible) ?? visible[0];
    const idx = visible.findIndex((x)=>x.key === current.key);
    const prog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["progress"])(a);
    const lastManual = lastManualIndex(visible, s.answerMeta);
    const passed = (i)=>i.visible && !i.complete && visible.indexOf(i) < lastManual;
    const [showSkipped, setShowSkipped] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const go = (key)=>{
        api.setCurrentStep(key);
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid gap-4 lg:grid-cols-[230px_1fr]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "space-y-2",
                "aria-label": "Form steps",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        className: "p-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-1 flex items-center justify-between text-xs font-medium text-zinc-500",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Progress"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Wizard.tsx",
                                        lineNumber: 81,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            prog.done,
                                            "/",
                                            prog.total,
                                            " steps"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Wizard.tsx",
                                        lineNumber: 82,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full bg-teal-600 transition-all",
                                    style: {
                                        width: `${prog.pct}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/app/components/Wizard.tsx",
                                    lineNumber: 87,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 86,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "mt-2 flex items-center gap-1.5 text-xs text-zinc-500",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: showSkipped,
                                        onChange: (e)=>setShowSkipped(e.target.checked)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Wizard.tsx",
                                        lineNumber: 90,
                                        columnNumber: 13
                                    }, this),
                                    " show skipped steps"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 89,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "space-y-0.5 text-sm",
                        children: steps.filter((i)=>i.visible || showSkipped).map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    disabled: !i.visible,
                                    onClick: ()=>go(i.key),
                                    title: i.skippedBecause ? `Skipped: ${i.skippedBecause}` : i.missing.length ? `${passed(i) ? "Passed but incomplete – missing" : "Missing"}: ${i.missing.join(", ")}` : undefined,
                                    className: `flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left transition ${i.key === current.key ? "bg-teal-50 font-medium text-teal-900 dark:bg-teal-950 dark:text-teal-100" : i.visible ? "hover:bg-zinc-100 dark:hover:bg-zinc-800" : "cursor-help text-zinc-400"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-4 shrink-0 text-center",
                                            children: statusIcon(i, i.key === current.key, passed(i))
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/Wizard.tsx",
                                            lineNumber: 104,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mr-1 text-[11px] text-zinc-400",
                                                    children: i.step.section
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Wizard.tsx",
                                                    lineNumber: 106,
                                                    columnNumber: 21
                                                }, this),
                                                i.step.title,
                                                i.parent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-1 rounded bg-zinc-100 px-1 text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, i.parent)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Wizard.tsx",
                                                    lineNumber: 108,
                                                    columnNumber: 33
                                                }, this) : null,
                                                !i.visible && i.skippedBecause ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "block text-[11px] leading-tight",
                                                    children: i.skippedBecause
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Wizard.tsx",
                                                    lineNumber: 109,
                                                    columnNumber: 55
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/Wizard.tsx",
                                            lineNumber: 105,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/Wizard.tsx",
                                    lineNumber: 98,
                                    columnNumber: 17
                                }, this)
                            }, i.key, false, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 97,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 93,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StepView, {
                        inst: current,
                        api: api,
                        onAsk: onAsk,
                        goTab: goTab
                    }, current.key, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                disabled: idx <= 0,
                                onClick: ()=>go(visible[idx - 1].key),
                                children: "← Back"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 120,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "primary",
                                disabled: idx >= visible.length - 1,
                                onClick: ()=>go(visible[idx + 1].key),
                                children: "Next step →"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
function WhyAsked({ query }) {
    const [hits, setHits] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [cost, setCost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])();
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const load = async ()=>{
        setLoading(true);
        const r = await fetch(`/api/rag?q=${encodeURIComponent(query)}&k=4`).then((x)=>x.json());
        setHits(r.hits);
        setCost(r.embedding?.cost);
        setLoading(false);
    };
    if (!hits) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
        onClick: load,
        disabled: loading,
        title: "Runs a vector search (RAG retrieval) over the public knowledge base – no LLM involved",
        children: loading ? "Searching…" : "📚 Why is this asked? (show sources)"
    }, void 0, false, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 147,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs text-zinc-500",
                children: [
                    "Retrieved by RAG: the query “",
                    query,
                    "” was embedded and compared with ",
                    "~",
                    "1,100 chunks · embedding cost ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtUSD"])(cost)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this),
            hits.map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-lg border border-zinc-200 p-2.5 text-sm dark:border-zinc-800",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KindBadge"], {
                                    kind: h.chunk.kind
                                }, void 0, false, {
                                    fileName: "[project]/app/components/Wizard.tsx",
                                    lineNumber: 159,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: h.chunk.url,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    className: "font-medium hover:text-teal-700 hover:underline",
                                    children: [
                                        h.chunk.title,
                                        " ↗"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/Wizard.tsx",
                                    lineNumber: 160,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ml-auto text-[11px] text-zinc-400",
                                    children: [
                                        "score ",
                                        h.score.toFixed(2)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/Wizard.tsx",
                                    lineNumber: 163,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/Wizard.tsx",
                            lineNumber: 158,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$SourceText$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SourceText"], {
                            id: h.chunk.id,
                            text: h.chunk.text,
                            section: h.chunk.section,
                            className: "mt-1",
                            textClassName: "line-clamp-4 text-xs text-zinc-600 dark:text-zinc-400"
                        }, void 0, false, {
                            fileName: "[project]/app/components/Wizard.tsx",
                            lineNumber: 165,
                            columnNumber: 11
                        }, this)
                    ]
                }, h.chunk.id, true, {
                    fileName: "[project]/app/components/Wizard.tsx",
                    lineNumber: 157,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 152,
        columnNumber: 5
    }, this);
}
const ADVICE_MIN_SCORE = 0.55; // below this, community passages were found to be off-topic (e.g. bank-account ads on "Bank details")
/** Experience reports (community sources only) relevant to the step. Searched when the box scrolls into view. */ function ParentsSay({ query, onAsk }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [hits, setHits] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [more, setMore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el || hits) return;
        let alive = true;
        const io = new IntersectionObserver((entries)=>{
            if (!entries.some((e)=>e.isIntersecting)) return;
            io.disconnect();
            fetch(`/api/rag?q=${encodeURIComponent(query)}&k=6&kinds=community&advice=1`).then((r)=>r.json()).then((r)=>alive && setHits((r.hits ?? []).filter((h)=>h.score >= ADVICE_MIN_SCORE && h.chunk.text.length >= 120))).catch(()=>alive && setError(true));
        });
        io.observe(el);
        return ()=>{
            alive = false;
            io.disconnect();
        };
    }, [
        query,
        hits
    ]);
    const shown = hits ? more ? hits : hits.slice(0, 2) : [];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "rounded-lg border border-amber-200 bg-amber-50/60 p-3 text-sm dark:border-amber-900 dark:bg-amber-950/20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-baseline gap-x-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-medium text-amber-900 dark:text-amber-200",
                        children: "💬 What other parents say"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 202,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[11px] text-amber-800/80 dark:text-amber-300/70",
                        children: "experience reports, guides and comments – not official rules, may be out of date"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 203,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 201,
                columnNumber: 7
            }, this),
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1 text-xs text-zinc-500",
                children: "Could not load experience reports."
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 205,
                columnNumber: 16
            }, this) : null,
            !hits && !error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1 animate-pulse text-xs text-zinc-500",
                children: "Searching experience reports…"
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 206,
                columnNumber: 26
            }, this) : null,
            hits && !hits.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1 text-xs text-zinc-500",
                children: "No experience reports in the knowledge base match this step closely enough."
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 207,
                columnNumber: 31
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 space-y-2",
                children: shown.map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-md border border-amber-200/70 bg-white p-2.5 dark:border-amber-900/60 dark:bg-zinc-900",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: h.chunk.url,
                                target: "_blank",
                                rel: "noreferrer",
                                className: "text-xs font-medium text-amber-900 hover:underline dark:text-amber-200",
                                title: `relevance ${h.score.toFixed(2)}`,
                                children: [
                                    h.chunk.title,
                                    " ↗"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 211,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$SourceText$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SourceText"], {
                                id: h.chunk.id,
                                text: h.chunk.text,
                                section: h.chunk.section,
                                textClassName: `text-xs text-zinc-700 dark:text-zinc-300 ${more ? "" : "line-clamp-5"}`
                            }, void 0, false, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this)
                        ]
                    }, h.chunk.id, true, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 210,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, this),
            hits?.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 flex flex-wrap gap-3 text-xs font-medium",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "text-amber-800 hover:underline dark:text-amber-300",
                        onClick: ()=>setMore((m)=>!m),
                        children: more ? "Show less" : hits.length > 2 ? `Show all ${hits.length} in full` : "Show full text"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 220,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "text-teal-700 hover:underline dark:text-teal-400",
                        onClick: ()=>onAsk(`What do other parents report about this step ("${query.split(":")[0]}")? Please check their experiences against the official rules.`),
                        children: "🤖 Ask ElternPilot to check this against the rules"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 223,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 219,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 200,
        columnNumber: 5
    }, this);
}
function StepView({ inst, api, onAsk, goTab }) {
    const s = api.state;
    const a = s.answers;
    const { step, parent } = inst;
    const pending = s.proposals.filter((p)=>p.status === "pending");
    const keysHere = new Set(step.fields.map((f)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fieldKey"])(step, f, parent)));
    const proposalsHere = pending.filter((p)=>keysHere.has(p.key) && p.origin === "agent"); // document values appear as choices instead
    const cands = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["candidatesByKey"])(s), [
        s
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // apply default values once so they are saved
        const patch = {};
        for (const f of step.fields){
            const k = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fieldKey"])(step, f, parent);
            if (f.defaultValue !== undefined && a[k] === undefined) patch[k] = f.defaultValue;
        }
        if (Object.keys(patch).length) api.setAnswers(patch, Object.fromEntries(Object.keys(patch).map((k)=>[
                k,
                null
            ])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        inst.key
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "space-y-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "space-y-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-teal-700 dark:text-teal-400",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Section ",
                                    step.section
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 255,
                                columnNumber: 11
                            }, this),
                            parent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded bg-teal-100 px-1.5 py-0.5 normal-case dark:bg-teal-900",
                                children: [
                                    "Application of ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, parent)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 256,
                                columnNumber: 21
                            }, this) : null,
                            step.pdfPages ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "normal-case text-zinc-400",
                                children: [
                                    "PDF page ",
                                    step.pdfPages.join(", ")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 257,
                                columnNumber: 28
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 254,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-xl font-semibold",
                        children: step.title
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 259,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-sm italic text-zinc-500",
                        children: [
                            "German form: „",
                            step.de,
                            "“"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 260,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "pt-1 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300",
                        children: step.description
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 261,
                        columnNumber: 9
                    }, this),
                    step.sources?.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2 pt-1",
                        children: step.sources.map((src)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: src.url,
                                target: "_blank",
                                rel: "noreferrer",
                                className: "inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-2.5 py-0.5 text-xs hover:border-teal-500 dark:border-zinc-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KindBadge"], {
                                        kind: src.kind
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Wizard.tsx",
                                        lineNumber: 266,
                                        columnNumber: 17
                                    }, this),
                                    " ",
                                    src.title
                                ]
                            }, src.url, true, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 265,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 263,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2 pt-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WhyAsked, {
                                query: step.ragQuery
                            }, void 0, false, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 272,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: ()=>onAsk(`Please explain the step "${step.title}" (section ${step.section}) and what I need to prepare for it.`),
                                children: "🤖 Ask ElternPilot about this step"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 273,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 271,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 253,
                columnNumber: 7
            }, this),
            step.custom === "planner" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Planner$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Planner"], {
                api: api
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 277,
                columnNumber: 36
            }, this) : null,
            step.custom === "review" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Review$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Review"], {
                api: api,
                goTab: goTab
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 278,
                columnNumber: 35
            }, this) : null,
            step.fields.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-5",
                children: step.fields.filter((f)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isFieldVisible"])(step, f, a, parent)).map((f)=>{
                    const k = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fieldKey"])(step, f, parent);
                    const prop = proposalsHere.find((p)=>p.key === k);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$FieldInput$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FieldInput"], {
                        field: f,
                        fieldKey: k,
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["valueOf"])(a, k),
                        onChange: (v)=>api.setAnswers({
                                [k]: v
                            }),
                        origin: s.answerMeta?.[k],
                        choices: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["choicesFor"])(s, k, cands),
                        onChoose: (v, origin)=>api.setAnswers({
                                [k]: v
                            }, {
                                [k]: origin
                            }),
                        proposal: prop ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ProposalCard, {
                            p: prop,
                            onResolve: api.resolveProposal
                        }, void 0, false, {
                            fileName: "[project]/app/components/Wizard.tsx",
                            lineNumber: 297,
                            columnNumber: 36
                        }, this) : null
                    }, k, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 288,
                        columnNumber: 17
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 281,
                columnNumber: 9
            }, this) : null,
            step.docs?.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-lg bg-zinc-50 p-3 text-sm dark:bg-zinc-800/50",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-1 font-medium",
                        children: "📎 Documents for this step"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 306,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "list-disc space-y-0.5 pl-5 text-zinc-700 dark:text-zinc-300",
                        children: step.docs.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: d.label
                            }, d.id, false, {
                                fileName: "[project]/app/components/Wizard.tsx",
                                lineNumber: 309,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 307,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "mt-1 text-xs font-medium text-teal-700 dark:text-teal-400",
                        onClick: ()=>goTab("documents"),
                        children: "Upload in the Documents tab →"
                    }, void 0, false, {
                        fileName: "[project]/app/components/Wizard.tsx",
                        lineNumber: 312,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 305,
                columnNumber: 9
            }, this) : null,
            step.custom !== "review" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ParentsSay, {
                query: `${step.title}: ${step.ragQuery}`,
                onAsk: onAsk
            }, inst.step.id, false, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 317,
                columnNumber: 35
            }, this) : null,
            inst.missing.length && step.custom !== "review" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs text-amber-700 dark:text-amber-400",
                children: [
                    "Still missing: ",
                    inst.missing.join(", ")
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Wizard.tsx",
                lineNumber: 318,
                columnNumber: 58
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/Wizard.tsx",
        lineNumber: 252,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/ui.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "Card",
    ()=>Card,
    "CiteChip",
    ()=>CiteChip,
    "Explainer",
    ()=>Explainer,
    "KindBadge",
    ()=>KindBadge,
    "Markdown",
    ()=>Markdown,
    "fmtEUR",
    ()=>fmtEUR,
    "fmtUSD",
    ()=>fmtUSD
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function KindBadge({ kind }) {
    const map = {
        law: [
            "Law",
            "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200"
        ],
        official: [
            "Official",
            "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
        ],
        form: [
            "Form",
            "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200"
        ],
        community: [
            "Experience",
            "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200"
        ],
        private: [
            "Your data",
            "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-200"
        ],
        upload: [
            "Your upload",
            "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-200"
        ]
    };
    const [label, cls] = map[kind] ?? [
        kind,
        "bg-zinc-100 text-zinc-700"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${cls}`,
        children: label
    }, void 0, false, {
        fileName: "[project]/app/components/ui.tsx",
        lineNumber: 16,
        columnNumber: 10
    }, this);
}
function CiteChip({ id, c, n }) {
    if (!c) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("sup", {
        className: "text-zinc-400",
        title: `Unknown source ${id}`,
        children: [
            "[",
            n,
            "]"
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/ui.tsx",
        lineNumber: 22,
        columnNumber: 7
    }, this);
    const color = c.kind === "community" ? "border-amber-400 text-amber-700 dark:text-amber-300" : c.kind === "private" || c.kind === "upload" ? "border-fuchsia-400 text-fuchsia-700 dark:text-fuchsia-300" : "border-emerald-500 text-emerald-700 dark:text-emerald-300";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: c.url,
        target: c.url.startsWith("http") || c.url.startsWith("/api") ? "_blank" : undefined,
        rel: "noreferrer",
        title: `${c.title}${c.section ? ` – ${c.section}` : ""}`,
        className: `mx-0.5 inline-flex items-center rounded border px-1 text-[10px] font-semibold no-underline align-super ${color}`,
        children: n
    }, void 0, false, {
        fileName: "[project]/app/components/ui.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
function Markdown({ text, citations = {} }) {
    const order = [];
    const numberOf = (id)=>{
        let i = order.indexOf(id);
        if (i < 0) {
            order.push(id);
            i = order.length - 1;
        }
        return i + 1;
    };
    const inline = (s, key)=>{
        const out = [];
        const re = /(\[\[[^\]]+\]\]|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|https?:\/\/[^\s)]+)/g;
        let last = 0;
        let m;
        let i = 0;
        while(m = re.exec(s)){
            if (m.index > last) out.push(s.slice(last, m.index));
            const t = m[0];
            const k = `${key}-${i++}`;
            if (t.startsWith("[[")) {
                const id = t.slice(2, -2).trim();
                out.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CiteChip, {
                    id: id,
                    c: citations[id],
                    n: numberOf(id)
                }, k, false, {
                    fileName: "[project]/app/components/ui.tsx",
                    lineNumber: 57,
                    columnNumber: 18
                }, this));
            } else if (t.startsWith("**")) out.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: t.slice(2, -2)
            }, k, false, {
                fileName: "[project]/app/components/ui.tsx",
                lineNumber: 58,
                columnNumber: 47
            }, this));
            else if (t.startsWith("`")) out.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                className: "rounded bg-zinc-100 px-1 text-[0.9em] dark:bg-zinc-800",
                children: t.slice(1, -1)
            }, k, false, {
                fileName: "[project]/app/components/ui.tsx",
                lineNumber: 59,
                columnNumber: 44
            }, this));
            else if (t.startsWith("http")) out.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: t,
                target: "_blank",
                rel: "noreferrer",
                className: "text-sky-700 underline dark:text-sky-300",
                children: t.replace(/^https?:\/\//, "").slice(0, 40)
            }, k, false, {
                fileName: "[project]/app/components/ui.tsx",
                lineNumber: 62,
                columnNumber: 11
            }, this));
            else out.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                children: t.slice(1, -1)
            }, k, false, {
                fileName: "[project]/app/components/ui.tsx",
                lineNumber: 66,
                columnNumber: 21
            }, this));
            last = m.index + t.length;
        }
        if (last < s.length) out.push(s.slice(last));
        return out;
    };
    const blocks = text.split(/\n{2,}/);
    const sources = ()=>order.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-2 border-t border-zinc-200 pt-1.5 text-[11px] text-zinc-500 dark:border-zinc-700",
            children: order.map((id, i)=>{
                const c = citations[id];
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-1.5 py-0.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-semibold",
                            children: [
                                i + 1,
                                "."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/ui.tsx",
                            lineNumber: 80,
                            columnNumber: 15
                        }, this),
                        c ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(KindBadge, {
                            kind: c.kind
                        }, void 0, false, {
                            fileName: "[project]/app/components/ui.tsx",
                            lineNumber: 81,
                            columnNumber: 20
                        }, this) : null,
                        c ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: c.url,
                            target: "_blank",
                            rel: "noreferrer",
                            className: "hover:underline",
                            children: [
                                c.title,
                                c.section ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-zinc-400",
                                    children: [
                                        " – ",
                                        c.section.slice(0, 60)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/ui.tsx",
                                    lineNumber: 85,
                                    columnNumber: 32
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/ui.tsx",
                            lineNumber: 83,
                            columnNumber: 17
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: id
                        }, void 0, false, {
                            fileName: "[project]/app/components/ui.tsx",
                            lineNumber: 88,
                            columnNumber: 17
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/app/components/ui.tsx",
                    lineNumber: 79,
                    columnNumber: 13
                }, this);
            })
        }, void 0, false, {
            fileName: "[project]/app/components/ui.tsx",
            lineNumber: 75,
            columnNumber: 7
        }, this) : null;
    const rendered = blocks.map((b, bi)=>{
        const lines = b.split("\n");
        if (lines.every((l)=>/^\s*([-•*]|\d+\.)\s+/.test(l) || !l.trim())) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "my-1 list-disc space-y-0.5 pl-5",
            children: lines.filter((l)=>l.trim()).map((l, li)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    children: inline(l.replace(/^\s*([-•*]|\d+\.)\s+/, ""), `${bi}-${li}`)
                }, li, false, {
                    fileName: "[project]/app/components/ui.tsx",
                    lineNumber: 101,
                    columnNumber: 13
                }, this))
        }, bi, false, {
            fileName: "[project]/app/components/ui.tsx",
            lineNumber: 99,
            columnNumber: 9
        }, this);
        if (/^#{1,4}\s/.test(b)) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "mt-2 font-semibold",
            children: inline(b.replace(/^#+\s/, ""), `${bi}`)
        }, bi, false, {
            fileName: "[project]/app/components/ui.tsx",
            lineNumber: 105,
            columnNumber: 37
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "my-1",
            children: lines.map((l, li)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Fragment, {
                    children: [
                        li > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/app/components/ui.tsx",
                            lineNumber: 110,
                            columnNumber: 24
                        }, this),
                        inline(l, `${bi}-${li}`)
                    ]
                }, li, true, {
                    fileName: "[project]/app/components/ui.tsx",
                    lineNumber: 109,
                    columnNumber: 11
                }, this))
        }, bi, false, {
            fileName: "[project]/app/components/ui.tsx",
            lineNumber: 107,
            columnNumber: 7
        }, this);
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "text-sm leading-relaxed",
        children: [
            rendered,
            sources()
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/ui.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, this);
}
function Card({ children, className = "" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/app/components/ui.tsx",
        lineNumber: 126,
        columnNumber: 10
    }, this);
}
function Button({ children, onClick, variant = "secondary", disabled, className = "", title, type = "button" }) {
    const v = {
        primary: "bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500",
        secondary: "border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800",
        ghost: "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800",
        danger: "border border-red-300 text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950"
    }[variant];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: type,
        title: title,
        disabled: disabled,
        onClick: onClick,
        className: `inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${v} ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/app/components/ui.tsx",
        lineNumber: 137,
        columnNumber: 5
    }, this);
}
function Explainer({ title, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
        className: "group rounded-lg border border-violet-200 bg-violet-50/60 px-3 py-2 text-sm dark:border-violet-900 dark:bg-violet-950/30",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                className: "cursor-pointer select-none font-medium text-violet-800 dark:text-violet-300",
                children: [
                    "💡 ",
                    title
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/ui.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1.5 space-y-1.5 text-zinc-700 dark:text-zinc-300",
                children: children
            }, void 0, false, {
                fileName: "[project]/app/components/ui.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/ui.tsx",
        lineNumber: 145,
        columnNumber: 5
    }, this);
}
const fmtUSD = (x)=>x === undefined || x === null ? "–" : x < 0.01 ? `$${x.toFixed(5)}` : `$${x.toFixed(3)}`;
const fmtEUR = (x)=>x.toLocaleString("en-GB", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0
    });
}),
"[project]/app/components/useAppState.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAppState",
    ()=>useAppState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/autofill.ts [app-ssr] (ecmascript)");
"use client";
;
;
function useAppState() {
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const pending = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({});
    const pendingMeta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({});
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const refresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        const r = await fetch("/api/state", {
            cache: "no-store"
        });
        setState(await r.json());
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let alive = true;
        fetch("/api/state", {
            cache: "no-store"
        }).then((r)=>r.json()).then((d)=>alive && setState(d));
        return ()=>{
            alive = false;
        };
    }, []);
    const flush = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async ()=>{
        const patch = pending.current;
        const meta = pendingMeta.current;
        pending.current = {};
        pendingMeta.current = {};
        if (!Object.keys(patch).length) return;
        await fetch("/api/state", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                answers: patch,
                meta
            })
        });
    }, []);
    /**
   * Optimistic local update + debounced save to .data/state.json.
   * `meta` = where the values came from; omitted → typed by the user; null → no provenance (defaults).
   * The same auto-fill pass as on the server runs locally so pre-filled fields appear instantly.
   */ const setAnswers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((patch, meta)=>{
        const m = {};
        for (const k of Object.keys(patch))m[k] = meta ? meta[k] ?? null : {
            kind: "you",
            label: "Your entry"
        };
        setState((s)=>{
            if (!s) return s;
            const n = {
                ...s,
                answers: {
                    ...s.answers,
                    ...patch
                },
                answerMeta: {
                    ...s.answerMeta
                },
                proposals: s.proposals.map((p)=>({
                        ...p
                    }))
            };
            for (const [k, v] of Object.entries(m)){
                if (v) n.answerMeta[k] = v;
                else delete n.answerMeta[k];
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applyAutofill"])(n);
            return n;
        });
        pending.current = {
            ...pending.current,
            ...patch
        };
        pendingMeta.current = {
            ...pendingMeta.current,
            ...m
        };
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(flush, 400);
    }, [
        flush
    ]);
    const setCurrentStep = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((step)=>{
        setState((s)=>s ? {
                ...s,
                currentStep: step
            } : s);
        fetch("/api/state", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                currentStep: step
            })
        });
    }, []);
    const resolveProposal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (id, accept)=>{
        await flush();
        const r = await fetch("/api/proposals", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id,
                accept
            })
        });
        setState(await r.json());
    }, [
        flush
    ]);
    const action = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (a)=>{
        await flush();
        const r = await fetch("/api/state", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                action: a
            })
        });
        setState(await r.json());
    }, [
        flush
    ]);
    return {
        state,
        setState,
        refresh,
        setAnswers,
        setCurrentStep,
        resolveProposal,
        action,
        flush
    };
}
}),
"[project]/lib/form/autofill.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AUTO_CONFIDENCE",
    ()=>AUTO_CONFIDENCE,
    "applyAutofill",
    ()=>applyAutofill,
    "candidatesByKey",
    ()=>candidatesByKey,
    "choicesFor",
    ()=>choicesFor,
    "displayValue",
    ()=>displayValue,
    "forgetUpload",
    ()=>forgetUpload,
    "normalizeValue",
    ()=>normalizeValue,
    "parseNumber",
    ()=>parseNumber,
    "sameValue",
    ()=>sameValue,
    "visibleFieldKeys",
    ()=>visibleFieldKeys
]);
// AUTO-FILL with PROVENANCE.
// Every form field can get its value from several places: the user's own typing, values read from uploaded
// documents (extraction proposals), or answers already given elsewhere in the form (e.g. the other parent's
// address). This module collects those CANDIDATES per field, pre-fills empty fields when exactly one
// trustworthy candidate exists, records where each value came from (answerMeta), and leaves the choice to the
// user when several different values are known.
// Pure TypeScript: runs on the server (after every state update) and in the browser (instant feedback).
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-ssr] (ecmascript)");
;
const AUTO_CONFIDENCE = 0.8;
function parseNumber(value) {
    if (typeof value === "number") return value;
    let s = String(value).replace(/[^\d.,-]/g, "");
    if (s.includes(",")) s = s.replace(/\./g, "").replace(",", "."); // German 2.992,87
    else if ((s.match(/\./g) ?? []).length > 1 || /^\d{1,3}\.\d{3}$/.test(s)) s = s.replace(/\./g, ""); // 12.500
    return Number(s);
}
function normalizeValue(f, value) {
    if (f.type === "select") {
        const v = String(value);
        const opt = f.options?.find((o)=>o.value === v || o.label.toLowerCase() === v.toLowerCase());
        return opt ? {
            ok: true,
            value: opt.value
        } : {
            ok: false,
            error: `invalid option "${v}" – allowed: ${f.options?.map((o)=>o.value).join(", ")}`
        };
    }
    if (f.type === "multiselect") {
        const arr = Array.isArray(value) ? value.map(String) : String(value).split(",").map((s)=>s.trim());
        const bad = arr.filter((x)=>!f.options?.some((o)=>o.value === x));
        return bad.length ? {
            ok: false,
            error: `invalid options ${bad.join(", ")}`
        } : {
            ok: true,
            value: arr
        };
    }
    if (f.type === "date") {
        const s = String(value);
        const de = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(s);
        const iso = de ? `${de[3]}-${de[2].padStart(2, "0")}-${de[1].padStart(2, "0")}` : s;
        return /^\d{4}-\d{2}-\d{2}$/.test(iso) ? {
            ok: true,
            value: iso
        } : {
            ok: false,
            error: "date must be YYYY-MM-DD"
        };
    }
    if (f.type === "number") {
        const n = parseNumber(value);
        return Number.isFinite(n) ? {
            ok: true,
            value: n
        } : {
            ok: false,
            error: "not a number"
        };
    }
    if (f.type === "taxid") {
        const d = String(value).replace(/\D/g, "");
        return d.length === 11 ? {
            ok: true,
            value: d
        } : {
            ok: false,
            error: "tax ID must have 11 digits"
        };
    }
    if (f.type === "iban") return {
        ok: true,
        value: String(value).replace(/\s/g, "").toUpperCase()
    };
    if (f.type === "siblings") return Array.isArray(value) ? {
        ok: true,
        value
    } : {
        ok: false,
        error: "siblings must be a list of {name, birthDate, disabilityDegree}"
    };
    return {
        ok: true,
        value: String(value).trim()
    };
}
function sameValue(a, b) {
    return norm(a) === norm(b);
}
function norm(v) {
    if (v === undefined || v === null) return "";
    if (Array.isArray(v)) return v.map(norm).sort().join("|");
    if (typeof v === "number") return v.toFixed(2);
    if (typeof v === "object") return JSON.stringify(v);
    const s = String(v);
    if (/^-?[\d.,]+$/.test(s.trim()) && /\d/.test(s)) {
        const n = parseNumber(s);
        if (Number.isFinite(n)) return n.toFixed(2);
    }
    return s.toLowerCase().replace(/[\s.,;:\-–/()]/g, "");
}
function displayValue(f, v) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isEmpty"])(v)) return "–";
    if (f?.type === "select") return f.options?.find((o)=>o.value === v)?.label ?? String(v);
    if (f?.type === "multiselect" && Array.isArray(v)) return v.map((x)=>f.options?.find((o)=>o.value === x)?.label ?? x).join(", ");
    if (f?.type === "number" && typeof v === "number") return v.toLocaleString("de-DE");
    if (f?.type === "date") {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v));
        if (m) return `${m[3]}.${m[2]}.${m[1]}`;
    }
    if (Array.isArray(v)) return v.map((x)=>typeof x === "object" ? Object.values(x).filter(Boolean).join(" ") : String(x)).join("; ");
    return String(v);
}
const str = (a, k)=>typeof a[k] === "string" ? a[k].trim() : a[k] === undefined || a[k] === null ? "" : String(a[k]);
const town = (pc)=>pc.replace(/^\s*\d{4,5}\s*/, "").trim();
const RULES = (()=>{
    const r = [];
    for (const p of [
        "A",
        "B"
    ]){
        const o = p === "A" ? "B" : "A";
        const n = (a)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, p);
        r.push({
            target: `${p}.firstNames`,
            source: [
                `setup.name${p}`
            ],
            value: (a)=>str(a, `setup.name${p}`),
            label: ()=>"From your answer in “Getting started”"
        });
        // same household → same address; parents who are married to each other share the marital status
        r.push({
            target: `${o}.street`,
            source: [
                `${p}.street`
            ],
            value: (a)=>str(a, `${p}.street`),
            label: (a)=>`Copied from ${n(a)}'s address`
        });
        r.push({
            target: `${o}.postcodeCity`,
            source: [
                `${p}.postcodeCity`
            ],
            value: (a)=>str(a, `${p}.postcodeCity`),
            label: (a)=>`Copied from ${n(a)}'s address`
        });
        r.push({
            target: `${o}.maritalStatus`,
            source: [
                `${p}.maritalStatus`
            ],
            value: (a)=>[
                    "married",
                    "cohabiting"
                ].includes(str(a, `${p}.maritalStatus`)) ? str(a, `${p}.maritalStatus`) : "",
            label: (a)=>`Copied from ${n(a)}'s answer`
        });
        r.push({
            target: `${o}.maritalSince`,
            source: [
                `${p}.maritalSince`
            ],
            value: (a)=>str(a, `${p}.maritalStatus`) === "married" ? str(a, `${p}.maritalSince`) : "",
            label: (a)=>`Copied from ${n(a)}'s answer`
        });
        r.push({
            target: `${o}.childrenInHousehold`,
            source: [
                `${p}.childrenInHousehold`
            ],
            value: (a)=>a[`${p}.childrenInHousehold`],
            label: (a)=>`Copied from ${n(a)}'s answer (same household)`
        });
        r.push({
            target: "child.lastName",
            source: [
                `${p}.lastName`
            ],
            value: (a)=>str(a, `${p}.lastName`),
            label: (a)=>`Same as ${n(a)}'s last name`
        });
        r.push({
            target: "child.address",
            source: [
                `${p}.street`,
                `${p}.postcodeCity`
            ],
            value: (a)=>str(a, `${p}.street`) && str(a, `${p}.postcodeCity`) ? `${str(a, `${p}.street`)}, ${str(a, `${p}.postcodeCity`)}` : "",
            label: (a)=>`${n(a)}'s address`
        });
        r.push({
            target: `${p}.signPlace`,
            source: [
                `${p}.postcodeCity`
            ],
            value: (a)=>town(str(a, `${p}.postcodeCity`)),
            label: ()=>"Town from your address"
        });
    }
    return r;
})();
function visibleFieldKeys(a) {
    const keys = new Set();
    for (const inst of (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildSteps"])(a)){
        if (!inst.visible) continue;
        for (const f of inst.step.fields)if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isFieldVisible"])(inst.step, f, a, inst.parent)) keys.add((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fieldKey"])(inst.step, f, inst.parent));
    }
    return keys;
}
function candidatesByKey(s) {
    const out = new Map();
    const add = (key, c)=>{
        const list = out.get(key) ?? [];
        const same = list.find((x)=>x.kind === c.kind && sameValue(x.value, c.value));
        if (same && c.kind === "upload") {
            same.uploadIds = [
                ...new Set([
                    ...same.uploadIds ?? [],
                    ...c.uploadIds ?? []
                ])
            ];
            same.confidence = Math.max(same.confidence, c.confidence);
            same.label = same.uploadIds.length > 1 ? `Found in ${same.uploadIds.length} documents` : same.label;
        } else if (!same) list.push(c);
        out.set(key, list);
    };
    const files = new Map(s.uploads.map((u)=>[
            u.id,
            u.filename
        ]));
    for (const p of s.proposals){
        if (p.origin !== "extraction" || p.status === "rejected") continue;
        const uploadIds = p.sources.filter((x)=>x.startsWith("upload:")).map((x)=>x.slice(7)).filter((id)=>files.has(id));
        if (!uploadIds.length) continue; // document was deleted
        add(p.key, {
            value: p.value,
            kind: "upload",
            label: `Found in “${files.get(uploadIds[0])}”`,
            uploadIds,
            confidence: p.confidence ?? 1
        });
    }
    for (const r of RULES){
        const v = r.value(s.answers);
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isEmpty"])(v)) continue;
        const def = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findField"])(r.target);
        if (!def) continue;
        const n = normalizeValue(def.field, v);
        if (n.ok) add(r.target, {
            value: n.value,
            kind: "copied",
            label: r.label(s.answers),
            sourceId: r.source[0],
            confidence: 1
        });
    }
    return out;
}
function choicesFor(s, key, cands = candidatesByKey(s)) {
    const cur = s.answers[key];
    const meta = s.answerMeta?.[key];
    const list = [];
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isEmpty"])(cur)) list.push({
        value: cur,
        label: meta?.label ?? "Your entry",
        origin: meta ?? {
            kind: "you",
            label: "Your entry"
        },
        current: true
    });
    for (const c of cands.get(key) ?? []){
        if (list.some((x)=>sameValue(x.value, c.value))) continue;
        list.push({
            value: c.value,
            label: c.label,
            origin: originOf(c),
            current: false
        });
    }
    return list;
}
function originOf(c) {
    return {
        kind: c.kind,
        label: c.label,
        sourceId: c.sourceId,
        uploadIds: c.uploadIds
    };
}
function applyAutofill(s) {
    const meta = s.answerMeta ??= {};
    const changed = [];
    for(let round = 0; round < 4; round++){
        // values can chain (A.street → B.street → child.address), so repeat until nothing changes
        const vis = visibleFieldKeys(s.answers);
        const cands = candidatesByKey(s);
        let any = false;
        for (const key of vis){
            const list = cands.get(key) ?? [];
            const m = meta[key];
            const cur = s.answers[key];
            if (m?.kind === "copied") {
                // a copied value follows its source until the user edits it
                const c = list.find((x)=>x.kind === "copied" && x.sourceId === m.sourceId);
                if (c && !sameValue(c.value, cur)) {
                    s.answers[key] = c.value;
                    meta[key] = {
                        ...originOf(c),
                        at: new Date().toISOString()
                    };
                    changed.push(key);
                    any = true;
                }
                continue;
            }
            if (m || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isEmpty"])(cur) || !list.length) continue;
            if (list.some((c)=>!sameValue(c.value, list[0].value))) continue; // conflicting values → the user chooses
            // the same value from several places: prefer the document as the stated source
            const best = list.find((c)=>c.kind === "upload") ?? list[0];
            if (Math.max(...list.map((c)=>c.confidence)) < AUTO_CONFIDENCE) continue;
            s.answers[key] = best.value;
            meta[key] = {
                ...originOf(best),
                at: new Date().toISOString()
            };
            changed.push(key);
            any = true;
        }
        if (!any) break;
    }
    // extraction suggestions that are now the field's value need no separate confirmation
    for (const p of s.proposals)if (p.status === "pending" && p.origin === "extraction" && sameValue(p.value, s.answers[p.key])) p.status = "accepted";
    return changed;
}
function forgetUpload(s, uploadId) {
    const meta = s.answerMeta ??= {};
    for (const [key, m] of Object.entries(meta)){
        if (m.kind !== "upload" || !m.uploadIds?.includes(uploadId)) continue;
        const rest = m.uploadIds.filter((x)=>x !== uploadId);
        const name = s.uploads.find((u)=>u.id === rest[0])?.filename;
        if (rest.length) meta[key] = {
            ...m,
            uploadIds: rest,
            label: rest.length > 1 ? `Found in ${rest.length} documents` : `Found in “${name ?? "another document"}”`
        };
        else {
            delete s.answers[key];
            delete meta[key];
        }
    }
    s.proposals = s.proposals.filter((p)=>!(p.origin === "extraction" && p.sources.includes(`upload:${uploadId}`)));
}
}),
"[project]/lib/form/checks.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ALL_DOC_TYPES",
    ()=>ALL_DOC_TYPES,
    "checklist",
    ()=>checklist,
    "consistencyChecks",
    ()=>consistencyChecks,
    "ibanValid",
    ()=>ibanValid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/schema.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$demo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/demo.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/planner.ts [app-ssr] (ecmascript)");
;
;
;
;
function checklist(a, uploads = []) {
    const out = [];
    const ps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicants"])(a);
    const steps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildSteps"])(a);
    for (const inst of steps){
        if (!inst.visible) continue;
        for (const d of inst.step.docs ?? []){
            const parentsFor = inst.parent ? [
                inst.parent
            ] : d.perParent ? ps : [
                undefined
            ];
            for (const p of parentsFor){
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["evalCond"])(d.when, a, p)) continue;
                const id = p ? `${d.id}@${p}` : d.id;
                if (out.some((x)=>x.id === id)) continue;
                const files = uploads.filter((u)=>u.docType === d.id && (!p || !u.parent || u.parent === p)).map((u)=>u.filename);
                out.push({
                    id,
                    docId: d.id,
                    label: d.label,
                    de: d.de,
                    parent: p,
                    stepId: inst.step.id,
                    uploaded: files.length > 0,
                    uploadedFiles: files
                });
            }
        }
    }
    return out;
}
function consistencyChecks(a) {
    const f = [];
    const ps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applicants"])(a);
    const birth = String(a["child.birthDate"] ?? "");
    const b = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseDate"])(birth);
    for (const inst of (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildSteps"])(a))if (inst.visible && inst.missing.length && inst.step.custom !== "review") f.push({
        level: "error",
        stepId: inst.step.id,
        message: `${inst.step.title}${inst.parent ? ` (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, inst.parent)})` : ""}: missing ${inst.missing.join(", ")}`
    });
    for (const i of (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validatePlan"])(a))f.push({
        level: i.level,
        message: i.message,
        rule: i.rule,
        stepId: "plan"
    });
    if (b && b.getTime() > Date.now()) f.push({
        level: "info",
        message: "The child's date of birth is in the future – you can prepare everything now, but the application can only be submitted after the birth.",
        stepId: "child"
    });
    const dl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deadline"])(a);
    if (dl && dl.lostPlannedMonths.length) f.push({
        level: "error",
        message: `If the application arrives today (LM ${dl.todayLM}), planned months ${dl.lostPlannedMonths.join(", ")} can no longer be paid (max. 3 months retroactively). Submit immediately and re-plan these months.`,
        rule: "§ 7 Abs. 1 BEEG",
        stepId: "plan"
    });
    for (const p of ps){
        const n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parentName"])(a, p);
        const tax = String(a[`${p}.taxId`] ?? "").replace(/\s/g, "");
        if (tax && !/^\d{11}$/.test(tax)) f.push({
            level: "error",
            stepId: "personal",
            message: `${n}: the tax ID must have exactly 11 digits.`
        });
        else if (tax && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$demo$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["taxIdValid"])(tax)) f.push({
            level: "warning",
            stepId: "personal",
            message: `${n}: the tax ID's check digit does not match – please double-check it.`
        });
        const iban = String(a[`${p}.iban`] ?? "").replace(/\s/g, "").toUpperCase();
        if (iban && !ibanValid(iban)) f.push({
            level: "error",
            stepId: "bank",
            message: `${n}: the IBAN checksum is invalid – please double-check it.`
        });
        const pb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planMonths"])(a)[p].includes("PB");
        const kinds = a[`${p}.pbKinds`] ?? [];
        if (pb && Array.isArray(kinds) && kinds.includes("none")) f.push({
            level: "error",
            stepId: "partnerBonus",
            message: `${n}: partnership bonus planned but 'not working' selected – the bonus requires 24–32 h/week.`
        });
        const pbH = Number(a[`${p}.pbHours`] || 0);
        if (pb && pbH && (pbH < 24 || pbH > 32)) f.push({
            level: "error",
            stepId: "partnerBonus",
            message: `${n}: ${pbH} h/week entered for the partnership bonus – must be between 24 and 32.`
        });
        const wh = Number(a[`${p}.workAfterHours`] || 0);
        if (wh > 32) f.push({
            level: "error",
            stepId: "workAfter",
            message: `${n}: ${wh} h/week – Elterngeld is only possible with at most 32 h/week.`,
            rule: "§ 1 Abs. 6 BEEG"
        });
        const pm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planMonths"])(a)[p];
        const hoursPlanned = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planHours"])(a)[p].some((h, lm)=>h > 0 && pm[lm] && pm[lm] !== "PB");
        if (hoursPlanned && a[`${p}.workAfterAny`] === "no") f.push({
            level: "warning",
            stepId: "workAfter",
            message: `${n}: working hours are entered in the month planner, but field 13 says you will not work.`
        });
        if (a[`${p}.workAfterAny`] === "yes" && a[`${p}.incomeBefore`] !== "none" && a[`${p}.afterEmployed`] !== "yes" && a[`${p}.afterSelf`] !== "yes") f.push({
            level: "warning",
            stepId: "annexAfter",
            message: `${n}: you will work after the birth – also answer 'Yes' in the income declaration (part C) for the type of income.`
        });
        if (a[`${p}.incomeBefore`] === "none" && a[`${p}.occupationType`] === "job") f.push({
            level: "warning",
            stepId: "income",
            message: `${n}: an occupation is given but 'no earned income before the birth' is selected. If you earned anything in the 12 months before the birth (even a mini job), declaring it usually increases Elterngeld above the 300 € minimum.`
        });
        const since = String(a[`${p}.workAfterSince`] ?? "");
        if (b && since && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["lmOfDate"])(birth, since) === 0) f.push({
            level: "warning",
            stepId: "workAfter",
            message: `${n}: work start date is before the birth.`
        });
        if (a[`${p}.signDate`] && b && String(a[`${p}.signDate`]) < birth) f.push({
            level: "warning",
            stepId: "declaration",
            message: `${n}: the signature date is before the child's birth – the application can only be submitted after the birth.`
        });
    }
    const mother = a["setup.birthParent"];
    const mat = a["household.maternity"] ?? [];
    if (Array.isArray(mat) && mat.includes("none") && mat.length > 1) f.push({
        level: "error",
        stepId: "household",
        message: "Maternity benefits: 'no maternity benefit' is combined with another benefit."
    });
    if ((mother === "A" || mother === "B") && ps.includes(mother) && a[`${mother}.insurance`] === "statutory" && a[`${mother}.incomeBefore`] === "employed" && Array.isArray(mat) && mat.includes("none")) f.push({
        level: "warning",
        stepId: "household",
        message: "Employed mothers with statutory insurance usually receive Mutterschaftsgeld plus the employer supplement – please check field 7."
    });
    if (a["child.premature"] === "yes" && a["child.dueDate"] && b) {
        const weeks = (Date.parse(String(a["child.dueDate"])) - b.getTime()) / (7 * 86400000);
        const claimed = Number(a["child.prematureWeeks"] || 0);
        if (weeks < 6) f.push({
            level: "error",
            stepId: "child",
            message: `Due date is only ${weeks.toFixed(1)} weeks after the birth – 'very early birth' requires at least 6 weeks.`
        });
        else if (claimed && weeks < claimed) f.push({
            level: "error",
            stepId: "child",
            message: `You selected ${claimed} weeks early, but the dates give ${weeks.toFixed(1)} weeks.`
        });
    }
    if (ps.length === 1 && a["setup.singleParent"] !== "yes" && a["setup.nameB"] && !a["B.lastName"]) f.push({
        level: "error",
        stepId: "otherParent",
        message: "Section 5a: the other parent's details are required."
    });
    return f;
}
function ibanValid(iban) {
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban)) return false;
    const re = iban.slice(4) + iban.slice(0, 4);
    const digits = re.replace(/[A-Z]/g, (c)=>String(c.charCodeAt(0) - 55));
    let rem = 0;
    for (const ch of digits)rem = (rem * 10 + Number(ch)) % 97;
    return rem === 1;
}
const ALL_DOC_TYPES = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STEPS"].flatMap((s)=>(s.docs ?? []).map((d)=>({
            id: d.id,
            label: d.label
        })));
}),
"[project]/lib/form/demo.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Random but formally VALID demo values for fields that are checked (IBAN checksum, Steuer-ID check digit,
// health-insurance number check digit). For demonstrations only – the numbers belong to nobody.
__turbopack_context__.s([
    "demoIban",
    ()=>demoIban,
    "demoInsuranceNumber",
    ()=>demoInsuranceNumber,
    "demoTaxId",
    ()=>demoTaxId,
    "demoValueFor",
    ()=>demoValueFor,
    "taxIdCheckDigit",
    ()=>taxIdCheckDigit,
    "taxIdValid",
    ()=>taxIdValid
]);
const digits = (n)=>Array.from({
        length: n
    }, ()=>Math.floor(Math.random() * 10)).join("");
const group4 = (s)=>s.replace(/(.{4})/g, "$1 ").trim();
function demoIban() {
    const blz = "50069999";
    const acct = "0" + digits(9);
    let rem = 0;
    for (const ch of blz + acct + "131400")rem = (rem * 10 + Number(ch)) % 97; // D=13 E=14 00
    const chk = 98 - rem;
    return group4(`DE${chk.toString().padStart(2, "0")}${blz}${acct}`);
}
function taxIdCheckDigit(first10) {
    let prod = 10;
    for (const d of first10){
        const s = (Number(d) + prod) % 10 || 10;
        prod = s * 2 % 11;
    }
    const chk = 11 - prod;
    return chk === 10 ? 0 : chk;
}
function taxIdValid(id) {
    const d = id.replace(/\s/g, "");
    return /^[1-9]\d{10}$/.test(d) && taxIdCheckDigit(d.slice(0, 10)) === Number(d[10]);
}
function demoTaxId() {
    const pool = [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
    ].sort(()=>Math.random() - 0.5).slice(0, 9);
    const ten = [
        ...pool,
        pool[Math.floor(Math.random() * 9)]
    ].sort(()=>Math.random() - 0.5);
    if (ten[0] === 0) ten.push(ten.shift());
    if (ten[0] === 0) [ten[0], ten[1]] = [
        ten[1],
        ten[0]
    ];
    const first10 = ten.join("");
    const id = first10 + taxIdCheckDigit(first10);
    return `${id.slice(0, 2)} ${id.slice(2, 5)} ${id.slice(5, 8)} ${id.slice(8)}`;
}
function demoInsuranceNumber() {
    const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const body = digits(8);
    const all = String(letter.charCodeAt(0) - 64).padStart(2, "0") + body;
    let sum = 0;
    [
        ...all
    ].forEach((c, i)=>{
        const p = Number(c) * (i % 2 ? 2 : 1);
        sum += Math.floor(p / 10) + p % 10;
    });
    return `${letter}${body}${sum % 10}`;
}
function demoValueFor(field) {
    if (field.type === "iban") return demoIban();
    if (field.type === "taxid") return demoTaxId();
    if (field.id === "insuranceNumber") return demoInsuranceNumber();
    return undefined;
}
}),
"[project]/lib/form/engine.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applicants",
    ()=>applicants,
    "buildSteps",
    ()=>buildSteps,
    "describeCond",
    ()=>describeCond,
    "describeStepForAgent",
    ()=>describeStepForAgent,
    "evalCond",
    ()=>evalCond,
    "fieldKey",
    ()=>fieldKey,
    "findField",
    ()=>findField,
    "getStep",
    ()=>getStep,
    "isEmpty",
    ()=>isEmpty,
    "isFieldVisible",
    ()=>isFieldVisible,
    "other",
    ()=>other,
    "parentName",
    ()=>parentName,
    "progress",
    ()=>progress,
    "resolve",
    ()=>resolve,
    "valueOf",
    ()=>valueOf
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/schema.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/planner.ts [app-ssr] (ecmascript)");
;
;
function applicants(a) {
    return a["setup.applicants"] === "both" ? [
        "A",
        "B"
    ] : [
        "A"
    ];
}
function parentName(a, p) {
    const n = a[`setup.name${p}`];
    return typeof n === "string" && n.trim() || (p === "A" ? "Parent 1" : "Parent 2");
}
const other = (p)=>p === "A" ? "B" : "A";
function fieldKey(step, field, parent) {
    if (step.scope === "parent") return `${parent}.${field.id}`;
    return `${step.ns}.${field.id}`;
}
function resolve(ref, a, parent) {
    const p = parent ?? "A";
    if (ref.startsWith("plan.P.")) {
        const months = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planMonths"])(a)[p];
        const what = ref.slice("plan.P.".length);
        if (what === "hasPB") return months.includes("PB");
        if (what === "hasBEG") return months.includes("BEG");
        if (what === "hasEGP") return months.includes("EGP");
        return undefined;
    }
    if (ref === "P.isBirthParent") return a["setup.birthParent"] === p;
    if (ref.startsWith("P.")) return valueOf(a, `${p}.${ref.slice(2)}`);
    if (ref.startsWith("O.")) return valueOf(a, `${other(p)}.${ref.slice(2)}`);
    return valueOf(a, ref);
}
const FIELD_DEFAULTS = (()=>{
    const d = {};
    for (const s of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STEPS"])for (const f of s.fields)if (f.defaultValue !== undefined) {
        if (s.scope === "parent") {
            d[`A.${f.id}`] = f.defaultValue;
            d[`B.${f.id}`] = f.defaultValue;
        } else d[`${s.ns}.${f.id}`] = f.defaultValue;
    }
    return d;
})();
function valueOf(a, key) {
    const v = a[key];
    if (v === undefined || v === null || v === "") return FIELD_DEFAULTS[key];
    return v;
}
function evalCond(c, a, parent) {
    if (!c) return true;
    if ("all" in c) return c.all.every((x)=>evalCond(x, a, parent));
    if ("any" in c) return c.any.some((x)=>evalCond(x, a, parent));
    if ("not" in c) return !evalCond(c.not, a, parent);
    const v = resolve(c.f, a, parent);
    if (c.eq !== undefined) return v === c.eq;
    if (c.ne !== undefined) return v !== c.ne && v !== undefined;
    if (c.in) return c.in.includes(v);
    if (c.includes !== undefined) return Array.isArray(v) && v.includes(c.includes);
    if (c.truthy) return Array.isArray(v) ? v.length > 0 : Boolean(v);
    return Boolean(v);
}
function describeCond(c) {
    if ("all" in c) return c.all.map(describeCond).join(" AND ");
    if ("any" in c) return c.any.map(describeCond).join(" OR ");
    if ("not" in c) return `NOT (${describeCond(c.not)})`;
    const label = labelForRef(c.f);
    if (c.eq !== undefined) return `${label} = “${String(c.eq)}”`;
    if (c.ne !== undefined) return `${label} ≠ “${String(c.ne)}”`;
    if (c.in) return `${label} is one of ${c.in.map((x)=>`“${x}”`).join(", ")}`;
    if (c.includes) return `${label} includes “${c.includes}”`;
    return `${label} is answered`;
}
function labelForRef(ref) {
    const id = ref.split(".").pop();
    for (const s of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STEPS"])for (const f of s.fields)if (f.id === id) return f.label;
    return ref;
}
function isFieldVisible(step, f, a, parent) {
    return evalCond(f.when, a, parent);
}
function isEmpty(v) {
    return v === undefined || v === null || v === "" || Array.isArray(v) && v.length === 0;
}
function buildSteps(a) {
    const out = [];
    const ps = applicants(a);
    for (const step of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STEPS"]){
        const parents = step.scope === "parent" ? ps : [
            undefined
        ];
        for (const parent of parents){
            const visible = evalCond(step.when, a, parent);
            const missing = [];
            if (visible) {
                for (const f of step.fields){
                    if (!f.required || !isFieldVisible(step, f, a, parent)) continue;
                    if (isEmpty(valueOf(a, fieldKey(step, f, parent)))) missing.push(f.label);
                }
                if (step.custom === "planner") {
                    const pm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planMonths"])(a);
                    for (const p of ps)if (!pm[p].some(Boolean)) missing.push(`Months for ${parentName(a, p)}`);
                }
            }
            out.push({
                key: parent ? `${step.id}@${parent}` : step.id,
                step,
                parent,
                visible,
                skippedBecause: visible ? undefined : step.whenText ?? (step.when ? `Only shown when ${describeCond(step.when)}` : undefined),
                complete: visible && missing.length === 0,
                missing
            });
        }
    }
    return out;
}
function progress(a) {
    const steps = buildSteps(a).filter((s)=>s.visible && s.step.custom !== "review");
    const done = steps.filter((s)=>s.complete).length;
    return {
        done,
        total: steps.length,
        pct: steps.length ? Math.round(done / steps.length * 100) : 0
    };
}
function getStep(id) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STEP_BY_ID"][id];
}
function describeStepForAgent(inst, a) {
    const { step, parent } = inst;
    return {
        key: inst.key,
        section: step.section,
        title: step.title + (parent ? ` (${parentName(a, parent)})` : ""),
        germanTitle: step.de,
        description: step.description,
        visible: inst.visible,
        skippedBecause: inst.skippedBecause,
        missing: inst.missing,
        fields: step.fields.filter((f)=>isFieldVisible(step, f, a, parent)).map((f)=>({
                key: fieldKey(step, f, parent),
                label: f.label,
                german: f.de,
                type: f.type,
                required: !!f.required,
                options: f.options?.map((o)=>`${o.value} = ${o.label}`),
                value: valueOf(a, fieldKey(step, f, parent)),
                help: f.help
            }))
    };
}
function findField(key) {
    const [ns, id] = [
        key.slice(0, key.indexOf(".")),
        key.slice(key.indexOf(".") + 1)
    ];
    for (const s of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STEPS"]){
        const ok = s.scope === "parent" ? ns === "A" || ns === "B" : s.ns === ns;
        if (!ok) continue;
        const f = s.fields.find((x)=>x.id === id);
        if (f) return {
            step: s,
            field: f
        };
    }
    // B.* fields of the "otherParent" step overlap parent-scoped keys
    return undefined;
}
}),
"[project]/lib/form/estimate.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Deterministic Elterngeld estimate (§§ 2, 2a, 4a BEEG). It is an ESTIMATE – the office calculates
// "Elterngeld-Netto" from payslips with flat-rate deductions. Users enter their net income as an
// approximation.
__turbopack_context__.s([
    "CAP_NET",
    ()=>CAP_NET,
    "basisAmount",
    ()=>basisAmount,
    "estimatePlan",
    ()=>estimatePlan,
    "hasSiblingBonus",
    ()=>hasSiblingBonus,
    "optimise",
    ()=>optimise,
    "plusAmount",
    ()=>plusAmount,
    "replacementRate",
    ()=>replacementRate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/planner.ts [app-ssr] (ecmascript)");
;
const CAP_NET = 2770; // income above this is not counted (max 1,800 €)
function replacementRate(net) {
    if (net < 1000) return Math.min(1, 0.67 + Math.floor((1000 - net) / 2) * 0.001);
    if (net > 1200) return Math.max(0.65, 0.67 - Math.floor((net - 1200) / 2) * 0.001);
    return 0.67;
}
function basisAmount({ netBefore, netAfter = 0, siblingBonus, extraMultiples = 0 }) {
    const before = Math.min(Math.max(netBefore, 0), CAP_NET);
    let amount;
    if (before <= 0) amount = 300;
    else {
        const diff = Math.max(0, before - Math.min(netAfter, CAP_NET));
        const rate = replacementRate(netAfter > 0 ? diff : before);
        amount = Math.min(1800, Math.max(300, rate * diff));
    }
    if (siblingBonus) amount += Math.max(75, amount * 0.1);
    amount += 300 * extraMultiples;
    return round2(amount);
}
function plusAmount(inp) {
    const noIncome = basisAmount({
        ...inp,
        netAfter: 0,
        siblingBonus: false,
        extraMultiples: 0
    });
    const before = Math.min(Math.max(inp.netBefore, 0), CAP_NET);
    let amount;
    if (before <= 0) amount = 150;
    else if (!inp.netAfter) amount = noIncome / 2;
    else {
        const diff = Math.max(0, before - Math.min(inp.netAfter, CAP_NET));
        amount = Math.min(noIncome / 2, replacementRate(diff) * diff);
        amount = Math.max(150, amount);
    }
    if (inp.siblingBonus) amount += Math.max(37.5, amount * 0.1);
    amount += 150 * (inp.extraMultiples ?? 0);
    return round2(amount);
}
const round2 = (x)=>Math.round(x * 100) / 100;
function hasSiblingBonus(a) {
    // Simplified § 2a: a sibling under 3, two under 6, or a disabled sibling under 14.
    const birth = String(a["child.birthDate"] ?? "");
    const sibs = Array.isArray(a["household.siblings"]) ? a["household.siblings"] : [];
    if (!birth || !sibs.length) return false;
    const ageYears = (d)=>d ? (Date.parse(birth) - Date.parse(d)) / (365.25 * 86400000) : 99;
    const under3 = sibs.filter((s)=>ageYears(s.birthDate) < 3).length;
    const under6 = sibs.filter((s)=>ageYears(s.birthDate) < 6).length;
    const disabled = sibs.filter((s)=>Number(s.disabilityDegree) >= 20 && ageYears(s.birthDate) < 14).length;
    return under3 >= 1 || under6 >= 2 || disabled >= 1;
}
function estimatePlan(a) {
    const months = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planMonths"])(a);
    const hours = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planHours"])(a);
    const parents = a["setup.applicants"] === "both" ? [
        "A",
        "B"
    ] : [
        "A"
    ];
    const sibling = hasSiblingBonus(a);
    const extraMultiples = a["child.multiple"] === "yes" ? Math.max(0, Number(a["child.multipleCount"] || 2) - 1) : 0;
    const rows = [];
    const perParent = {};
    const motherBenefit = a["setup.birthParent"];
    for (const p of parents){
        const netBefore = a[`${p}.incomeBefore`] === "none" ? 0 : Number(a[`${p}.netIncomeMonthly`] || 0);
        const netAfterVal = Number(a[`${p}.netIncomeAfter`] || 0);
        let total = 0;
        let count = 0;
        for(let lm = 1; lm <= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_LM"]; lm++){
            const k = months[p][lm];
            if (!k) continue;
            const working = hours[p][lm] > 0;
            const inp = {
                netBefore,
                netAfter: working ? netAfterVal : 0,
                siblingBonus: sibling,
                extraMultiples
            };
            let amount = k === "BEG" ? basisAmount(inp) : plusAmount(inp);
            // Maternity benefit is offset against Elterngeld in LM 1–2 (simplified: fully offset)
            if (motherBenefit === p && lm <= 2 && [
                "statutory",
                "employer_supplement",
                "civil_servant"
            ].some((x)=>(a["household.maternity"] ?? []).includes(x))) amount = 0;
            rows.push({
                lm,
                parent: p,
                kind: k,
                amount
            });
            total += amount;
            count++;
        }
        perParent[p] = {
            total: round2(total),
            months: count,
            netBefore,
            basisNoIncome: basisAmount({
                netBefore
            })
        };
    }
    const total = round2(Object.values(perParent).reduce((s, x)=>s + x.total, 0));
    return {
        rows,
        perParent,
        total,
        siblingBonus: sibling,
        extraMultiples
    };
}
const TEMPLATES = [
    {
        name: "Classic 12 + 2",
        description: "Birth parent Basiselterngeld LM 1–12, other parent LM 13–14 (partner months).",
        needsBoth: true,
        build: (m, o)=>({
                [m]: [
                    [
                        "BEG",
                        1,
                        12
                    ]
                ],
                [o]: [
                    [
                        "BEG",
                        13,
                        14
                    ]
                ]
            })
    },
    {
        name: "12 + 2 with one month together",
        description: "Uses the one allowed month of simultaneous Basiselterngeld right after birth (LM 2).",
        needsBoth: true,
        build: (m, o)=>({
                [m]: [
                    [
                        "BEG",
                        1,
                        12
                    ]
                ],
                [o]: [
                    [
                        "BEG",
                        2,
                        2
                    ],
                    [
                        "BEG",
                        13,
                        13
                    ]
                ]
            })
    },
    {
        name: "Split 7 + 7",
        description: "Each parent takes 7 months of Basiselterngeld one after the other.",
        needsBoth: true,
        build: (m, o)=>({
                [m]: [
                    [
                        "BEG",
                        1,
                        7
                    ]
                ],
                [o]: [
                    [
                        "BEG",
                        8,
                        14
                    ]
                ]
            })
    },
    {
        name: "Longer with ElterngeldPlus",
        description: "Birth parent BEG LM 1–2, then ElterngeldPlus LM 3–22; other parent ElterngeldPlus LM 23–26.",
        needsBoth: true,
        build: (m, o)=>({
                [m]: [
                    [
                        "BEG",
                        1,
                        2
                    ],
                    [
                        "EGP",
                        3,
                        22
                    ]
                ],
                [o]: [
                    [
                        "EGP",
                        23,
                        26
                    ]
                ]
            })
    },
    {
        name: "Both part-time with Plus",
        description: "Birth parent BEG LM 1–2, then both parents ElterngeldPlus in parallel LM 3–14 (good with part-time work).",
        needsBoth: true,
        build: (m, o)=>({
                [m]: [
                    [
                        "BEG",
                        1,
                        2
                    ],
                    [
                        "EGP",
                        3,
                        14
                    ]
                ],
                [o]: [
                    [
                        "EGP",
                        3,
                        14
                    ]
                ]
            })
    },
    {
        name: "12 + 2 + partnership bonus",
        description: "Classic 12 + 2 plus 4 bonus months LM 15–18 where both work 24–32 h/week.",
        needsBoth: true,
        pb: true,
        build: (m, o)=>({
                [m]: [
                    [
                        "BEG",
                        1,
                        12
                    ],
                    [
                        "PB",
                        15,
                        18
                    ]
                ],
                [o]: [
                    [
                        "BEG",
                        13,
                        14
                    ],
                    [
                        "PB",
                        15,
                        18
                    ]
                ]
            })
    },
    {
        name: "Alone: 12 months Basis",
        description: "One parent claims Basiselterngeld LM 1–12.",
        build: (m)=>({
                [m]: [
                    [
                        "BEG",
                        1,
                        12
                    ]
                ]
            })
    },
    {
        name: "Alone: Basis + Plus",
        description: "Basiselterngeld LM 1–2, then ElterngeldPlus LM 3–22 (20 months at half rate).",
        build: (m)=>({
                [m]: [
                    [
                        "BEG",
                        1,
                        2
                    ],
                    [
                        "EGP",
                        3,
                        22
                    ]
                ]
            })
    }
];
function optimise(a) {
    const both = a["setup.applicants"] === "both";
    const mother = a["setup.birthParent"] === "B" ? "B" : "A";
    const otherP = mother === "A" ? "B" : "A";
    const results = [];
    for (const t of TEMPLATES){
        if (t.needsBoth && !both) continue;
        if (!t.needsBoth && both) continue;
        const spec = t.build(mother, otherP);
        const months = {
            A: Array(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_LM"] + 1).fill(""),
            B: Array(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_LM"] + 1).fill("")
        };
        const hours = {
            A: Array(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_LM"] + 1).fill(0),
            B: Array(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MAX_LM"] + 1).fill(0)
        };
        for (const p of [
            "A",
            "B"
        ])for (const [k, s, e] of spec[p] ?? [])for(let lm = s; lm <= e; lm++){
            months[p][lm] = k;
            if (k === "PB") hours[p][lm] = 28;
        }
        const trial = {
            ...a,
            "plan.months": months,
            "plan.hours": hours,
            "A.incomeReduced": "yes",
            "B.incomeReduced": "yes"
        };
        const issues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validatePlan"])(trial).filter((i)=>i.level === "error" && i.code !== "income_limit");
        const est = estimatePlan(trial);
        const lastMonth = Math.max(...[
            "A",
            "B"
        ].map((p)=>months[p].reduce((acc, v, i)=>v ? i : acc, 0)));
        results.push({
            name: t.name,
            description: t.description,
            total: est.total,
            coveredUntilLM: lastMonth,
            valid: issues.length === 0,
            issues: issues.map((i)=>i.message),
            months,
            hours,
            needsWork: !!t.pb
        });
    }
    results.sort((x, y)=>Number(y.valid) - Number(x.valid) || y.total - x.total);
    return results;
}
}),
"[project]/lib/form/planner.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MAX_LM",
    ()=>MAX_LM,
    "deadline",
    ()=>deadline,
    "field10",
    ()=>field10,
    "fmtDE",
    ()=>fmtDE,
    "lifeMonths",
    ()=>lifeMonths,
    "lmOfDate",
    ()=>lmOfDate,
    "monthAmounts",
    ()=>monthAmounts,
    "motherHasMaternityBenefit",
    ()=>motherHasMaternityBenefit,
    "parallelException",
    ()=>parallelException,
    "parseDate",
    ()=>parseDate,
    "planHours",
    ()=>planHours,
    "planMonths",
    ()=>planMonths,
    "prematureExtra",
    ()=>prematureExtra,
    "ranges",
    ()=>ranges,
    "validatePlan",
    ()=>validatePlan
]);
const MAX_LM = 32;
function planMonths(a) {
    const raw = a["plan.months"] ?? {};
    const norm = (arr)=>{
        const out = Array(MAX_LM + 1).fill("");
        (arr ?? []).forEach((v, i)=>{
            if (i >= 1 && i <= MAX_LM) out[i] = v || "";
        });
        return out;
    };
    return {
        A: norm(raw.A),
        B: norm(raw.B)
    };
}
function planHours(a) {
    const raw = a["plan.hours"] ?? {};
    const norm = (arr)=>{
        const out = Array(MAX_LM + 1).fill(0);
        (arr ?? []).forEach((v, i)=>{
            if (i >= 1 && i <= MAX_LM) out[i] = Number(v) || 0;
        });
        return out;
    };
    return {
        A: norm(raw.A),
        B: norm(raw.B)
    };
}
function ranges(months, kind) {
    const out = [];
    let start = 0;
    for(let lm = 1; lm <= MAX_LM + 1; lm++){
        const on = lm <= MAX_LM && months[lm] === kind;
        if (on && !start) start = lm;
        if (!on && start) {
            out.push([
                start,
                lm - 1
            ]);
            start = 0;
        }
    }
    return out;
}
function parseDate(s) {
    if (typeof s !== "string" || !s) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
    if (!m) return null;
    return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
}
const iso = (d)=>d.toISOString().slice(0, 10);
const fmtDE = (s)=>{
    const d = parseDate(s ?? "");
    return d ? `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}` : "";
};
function lifeMonths(birthISO, count = MAX_LM) {
    const b = parseDate(birthISO);
    if (!b) return [];
    const out = [];
    let start = b;
    for(let k = 1; k <= count; k++){
        const y = b.getUTCFullYear();
        const m = b.getUTCMonth() + k;
        const day = b.getUTCDate();
        const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
        // End = day before the corresponding day; if that day doesn't exist → last day of that month
        const end = day > lastDay ? new Date(Date.UTC(y, m, lastDay)) : new Date(Date.UTC(y, m, day - 1));
        out.push({
            lm: k,
            start: iso(start),
            end: iso(end)
        });
        start = new Date(end.getTime() + 86400000);
    }
    return out;
}
function lmOfDate(birthISO, dateISO) {
    const d = parseDate(dateISO);
    if (!d) return 0;
    const lms = lifeMonths(birthISO, 60);
    const hit = lms.find((x)=>dateISO >= x.start && dateISO <= x.end);
    if (hit) return hit.lm;
    return d < parseDate(birthISO) ? 0 : 61;
}
function prematureExtra(a) {
    if (a["child.premature"] !== "yes") return 0;
    return ({
        "6": 1,
        "8": 2,
        "12": 3,
        "16": 4
    })[String(a["child.prematureWeeks"])] ?? 1;
}
function parallelException(a) {
    const sib = Array.isArray(a["household.siblings"]) && a["household.siblings"].length > 0;
    return a["child.multiple"] === "yes" || a["child.premature"] === "yes" || a["child.disability"] === "yes" || a["household.siblingDisability"] === "yes" || sib;
}
const MATERNITY_BENEFITS = [
    "statutory",
    "employer_supplement",
    "private_sick",
    "civil_servant"
];
function motherHasMaternityBenefit(a) {
    const m = a["household.maternity"] ?? [];
    return Array.isArray(m) && m.some((x)=>MATERNITY_BENEFITS.includes(x));
}
function monthAmounts(months) {
    let n = 0;
    for(let lm = 1; lm <= MAX_LM; lm++){
        if (months[lm] === "BEG") n += 1;
        else if (months[lm] === "EGP") n += 0.5;
    }
    return n;
}
function validatePlan(a) {
    const issues = [];
    const both = a["setup.applicants"] === "both";
    const parents = both ? [
        "A",
        "B"
    ] : [
        "A"
    ];
    const months = planMonths(a);
    const hours = planHours(a);
    const extra = prematureExtra(a);
    const begLast = 14 + extra;
    const egpStart = 15 + extra; // start of the "must be consecutive" zone
    const name = (p)=>String(a[`setup.name${p}`] || (p === "A" ? "Parent 1" : "Parent 2"));
    const singleRelief = a["A.singleParentRelief"] === "yes" && !both;
    if (a["household.incomeLimit"] === "sure_yes") issues.push({
        level: "error",
        code: "income_limit",
        message: "Your taxable income exceeds 175,000 € – there is no entitlement to Elterngeld.",
        rule: "§ 1 Abs. 8 BEEG / form field 9"
    });
    // Mother's maternity months count as BEG
    const mother = a["setup.birthParent"];
    const effective = {
        A: [
            ...months.A
        ],
        B: [
            ...months.B
        ]
    };
    if ((mother === "A" || mother === "B") && motherHasMaternityBenefit(a)) {
        for (const lm of [
            1,
            2
        ]){
            if (months[mother][lm] === "EGP" || months[mother][lm] === "PB") issues.push({
                level: "error",
                code: "maternity_egp",
                message: `LM ${lm}: ${name(mother)} receives maternity benefits – these months always count as Basiselterngeld and cannot be ElterngeldPlus.`,
                rule: "§ 4 Abs. 5 S. 3 BEEG / form field 10"
            });
            else if (months[mother][lm] === "" && parents.includes(mother)) issues.push({
                level: "warning",
                code: "maternity_beg",
                message: `LM ${lm}: maternity benefit months count as Basiselterngeld of ${name(mother)} anyway – mark them as BEG (maternity benefit is offset against Elterngeld).`,
                rule: "§ 3 Abs. 1, § 4 Abs. 5 BEEG"
            });
            effective[mother][lm] = "BEG";
        }
    }
    for (const p of parents){
        const m = months[p];
        const amounts = monthAmounts(effective[p]);
        const claims = m.some(Boolean);
        if (!claims) continue;
        for(let lm = 1; lm <= MAX_LM; lm++){
            if (m[lm] === "BEG" && lm > begLast) issues.push({
                level: "error",
                code: "beg_after_14",
                message: `${name(p)}: Basiselterngeld is only possible up to LM ${begLast} (LM ${lm} selected).`,
                rule: "§ 4 Abs. 1 BEEG"
            });
            const h = hours[p][lm];
            if (m[lm] && h > 32) issues.push({
                level: "error",
                code: "hours_32",
                message: `${name(p)}: ${h} h/week in LM ${lm} – more than 32 h/week is not allowed while receiving Elterngeld.`,
                rule: "§ 1 Abs. 6 BEEG"
            });
        }
        if (amounts < 2) issues.push({
            level: "error",
            code: "min_two",
            message: `${name(p)}: at least two month-amounts must be claimed (1 BEG month = 2 EGP months).`,
            rule: "§ 4 Abs. 5 BEEG / form field 10"
        });
        const maxOwn = 12 + extra + (singleRelief ? 2 : 0);
        if (amounts > maxOwn) issues.push({
            level: "error",
            code: "max_own",
            message: `${name(p)}: ${amounts} month-amounts claimed – one parent can claim at most ${maxOwn}.`,
            rule: "§ 4 Abs. 5 BEEG"
        });
        // Partnership bonus checks
        const pb = ranges(m, "PB");
        if (pb.length > 1) issues.push({
            level: "error",
            code: "pb_consecutive",
            message: `${name(p)}: partnership-bonus months must be consecutive.`,
            rule: "§ 4b BEEG"
        });
        for (const [s, e] of pb){
            const len = e - s + 1;
            if (len < 2 || len > 4) issues.push({
                level: "error",
                code: "pb_len",
                message: `${name(p)}: the partnership bonus lasts 2–4 consecutive months (${len} selected).`,
                rule: "§ 4b Abs. 1 BEEG"
            });
            for(let lm = s; lm <= e; lm++){
                const h = hours[p][lm];
                if (h < 24 || h > 32) issues.push({
                    level: "error",
                    code: "pb_hours",
                    message: `${name(p)}: LM ${lm} needs 24–32 working hours/week for the partnership bonus (entered: ${h || 0}).`,
                    rule: "§ 4b Abs. 1 BEEG"
                });
                if (both && months[other(p)][lm] !== "PB") issues.push({
                    level: "error",
                    code: "pb_both",
                    message: `LM ${lm}: the partnership bonus must be claimed by BOTH parents in the same months.`,
                    rule: "§ 4b BEEG"
                });
            }
        }
    }
    if (both) {
        // Simultaneous BEG
        const parallel = [];
        for(let lm = 1; lm <= MAX_LM; lm++)if (effective.A[lm] === "BEG" && effective.B[lm] === "BEG") parallel.push(lm);
        if (!parallelException(a)) {
            if (parallel.length > 1) issues.push({
                level: "error",
                code: "parallel_beg",
                message: `Both parents receive Basiselterngeld simultaneously in LM ${parallel.join(", ")}. Since 01.04.2024 this is only allowed in ONE month (unless multiples, premature birth, disability or sibling bonus).`,
                rule: "§ 4 Abs. 6 BEEG / form field 10"
            });
            if (parallel.some((lm)=>lm > 12)) issues.push({
                level: "error",
                code: "parallel_after_12",
                message: "The one month of simultaneous Basiselterngeld must be within the first 12 months of life.",
                rule: "§ 4 Abs. 6 BEEG"
            });
        }
        // Total amounts
        const total = monthAmounts(effective.A) + monthAmounts(effective.B);
        const bothTwo = monthAmounts(effective.A) >= 2 && monthAmounts(effective.B) >= 2;
        const reduced = a["A.incomeReduced"] === "yes" || a["B.incomeReduced"] === "yes";
        const limit = 12 + extra + (bothTwo && reduced ? 2 : 0);
        if (total > limit) issues.push({
            level: "error",
            code: "total",
            message: `Together you claim ${total} month-amounts; the limit is ${limit}${bothTwo && !reduced ? " (14 only if income is reduced in at least 2 months – tick 'income reduced')" : ""}.`,
            rule: "§ 4 Abs. 4 BEEG"
        });
    } else if (!singleRelief) {
        const total = monthAmounts(effective.A);
        if (total > 12 + extra) issues.push({
            level: "error",
            code: "total_single",
            message: `${total} month-amounts claimed; alone you can claim 12 (14 only as a single parent with tax relief § 24b EStG, or if the other parent also claims).`,
            rule: "§ 4 Abs. 4 BEEG"
        });
    }
    // Continuous claim from LM 15
    let lastClaim = 0;
    for(let lm = 1; lm <= MAX_LM; lm++)if (parents.some((p)=>months[p][lm])) lastClaim = lm;
    if (lastClaim >= egpStart) {
        const gaps = [];
        for(let lm = egpStart; lm <= lastClaim; lm++)if (!parents.some((p)=>months[p][lm])) gaps.push(lm);
        if (gaps.length) issues.push({
            level: "error",
            code: "gap_after_14",
            message: `From LM ${egpStart} on, ElterngeldPlus must be received without gaps by at least one parent – gap in LM ${gaps.join(", ")}.`,
            rule: "§ 4 Abs. 1 S. 3 BEEG"
        });
    }
    for (const p of parents)for(let lm = 1; lm <= MAX_LM; lm++)if (months[p][lm] && hours[p][lm] > 0 && hours[p][lm] <= 32 && months[p][lm] !== "PB") issues.push({
        level: "info",
        code: "parttime",
        message: `${name(p)} works ${hours[p][lm]} h/week in LM ${lm}: Elterngeld is reduced (difference method). ElterngeldPlus is often better with part-time work.`,
        rule: "§ 2 Abs. 3, § 4a BEEG"
    });
    return dedupe(issues);
}
function other(p) {
    return p === "A" ? "B" : "A";
}
function dedupe(issues) {
    const seen = new Set();
    return issues.filter((i)=>seen.has(i.code + i.message) ? false : (seen.add(i.code + i.message), true));
}
function field10(a, p) {
    const m = planMonths(a)[p];
    const beg = ranges(m, "BEG").filter(([s])=>s <= 12 || true);
    const begCore = beg.map(([s, e])=>[
            s,
            Math.min(e, 12)
        ]).filter(([s, e])=>s <= e);
    const all12 = begCore.length === 1 && begCore[0][0] === 1 && begCore[0][1] === 12;
    const lm13 = m[13] === "BEG";
    const lm14 = m[14] === "BEG";
    const singleRelief = a[`${p}.singleParentRelief`] === "yes";
    // For single parents claiming 13/14 there are separate checkboxes; otherwise ranges include them
    const begRanges = singleRelief ? begCore : beg;
    return {
        hasBEG: beg.length > 0,
        all12: all12 && (!lm13 || singleRelief) && (!lm14 || singleRelief),
        begRanges: begRanges.slice(0, 2),
        egpRanges: ranges(m, "EGP").slice(0, 3),
        pbRange: ranges(m, "PB")[0],
        lm13: singleRelief && lm13,
        lm14: singleRelief && lm14,
        overflow: begRanges.length > 2 || ranges(m, "EGP").length > 3
    };
}
function deadline(a, today = new Date()) {
    const birth = String(a["child.adoption"] === "yes" ? a["child.adoptionDate"] ?? "" : a["child.birthDate"] ?? "");
    if (!parseDate(birth)) return null;
    const todayISO = iso(new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())));
    const lmNow = lmOfDate(birth, todayISO);
    const firstPayable = Math.max(1, lmNow - 3);
    const months = planMonths(a);
    const lost = [];
    for(let lm = 1; lm < firstPayable; lm++)if (months.A[lm] || months.B[lm]) lost.push(lm);
    const lms = lifeMonths(birth, 36);
    // Latest date to submit so that LM1 is still paid: before the end of LM4
    const deadlineForLM1 = lms[3]?.end;
    return {
        todayLM: lmNow,
        firstPayableLM: firstPayable,
        lostPlannedMonths: lost,
        deadlineForLM1,
        beforeBirth: lmNow === 0
    };
}
}),
"[project]/lib/form/schema.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SRC",
    ()=>SRC,
    "STEPS",
    ()=>STEPS,
    "STEP_BY_ID",
    ()=>STEP_BY_ID
]);
const SRC = {
    form: {
        title: "Antrag auf Elterngeld – Hessen (Stand 04/2025)",
        url: "https://www.familienatlas.de/fileadmin/familienatlas/Downloads/Elterngeld/Antrag_auf_Elterngeld_02.pdf",
        kind: "form"
    },
    info: {
        title: "Informationsblatt zum Elterngeld – Hessen (Stand 04/2025)",
        url: "https://www.familienatlas.de/fileadmin/familienatlas/Downloads/Elterngeld/Informationsblatt_Elterngeld_01.pdf",
        kind: "official"
    },
    beeg: {
        title: "BEEG – Bundeselterngeld- und Elternzeitgesetz",
        url: "https://www.gesetze-im-internet.de/beeg/BJNR274810006.html",
        kind: "law"
    },
    familienportal: {
        title: "Familienportal des Bundes – Elterngeld",
        url: "https://familienportal.de/familienportal/familienleistungen/elterngeld",
        kind: "official"
    },
    familienatlas: {
        title: "Familienatlas Hessen – Elterngeld",
        url: "https://www.familienatlas.de/themen/geld/finanzielle-hilfen/elterngeld",
        kind: "official"
    }
};
const yesNo = [
    {
        value: "no",
        label: "No",
        de: "Nein"
    },
    {
        value: "yes",
        label: "Yes",
        de: "Ja"
    }
];
// Fields reused in "applicant" (section 2) and "other parent" (section 5a)
const personFields = (opts = {})=>[
        {
            id: "gender",
            label: "Gender",
            de: "Geschlecht",
            type: "select",
            required: true,
            options: [
                {
                    value: "female",
                    label: "Female",
                    de: "weiblich"
                },
                {
                    value: "male",
                    label: "Male",
                    de: "männlich"
                },
                {
                    value: "diverse",
                    label: "Diverse",
                    de: "divers"
                },
                {
                    value: "none",
                    label: "Not specified (Civil Status Act)",
                    de: "ohne Angabe (nach Personenstandsgesetz)"
                }
            ]
        },
        {
            id: "title",
            label: "Title (e.g. Dr.)",
            de: "Titel",
            type: "text"
        },
        {
            id: "lastName",
            label: "Last name",
            de: "Nachname",
            type: "text",
            required: true
        },
        {
            id: "firstNames",
            label: "First name(s)",
            de: "Vorname(n)",
            type: "text",
            required: true
        },
        {
            id: "birthDate",
            label: "Date of birth",
            de: "Geburtsdatum",
            type: "date",
            required: true
        },
        ...opts.forOther ? [] : [
            {
                id: "taxId",
                label: "Tax identification number (11 digits)",
                de: "Steueridentifikationsnummer",
                type: "taxid",
                required: true,
                help: "Your personal Steuer-ID (11 digits) – found on your payslip, income tax assessment or the letter from the Bundeszentralamt für Steuern. Not the same as the Steuernummer."
            }
        ],
        {
            id: "street",
            label: "Street and house number",
            de: "Straße/Hausnummer",
            type: "text",
            required: true
        },
        {
            id: "postcodeCity",
            label: "Postcode and town",
            de: "PLZ/Wohnort",
            type: "text",
            required: true,
            placeholder: "60311 Frankfurt am Main"
        },
        {
            id: "nationality",
            label: "Nationality",
            de: "Staatsangehörigkeit",
            type: "select",
            required: true,
            options: [
                {
                    value: "german",
                    label: "German",
                    de: "deutsch"
                },
                {
                    value: "other",
                    label: "Other",
                    de: "andere"
                }
            ]
        },
        {
            id: "nationalityOther",
            label: "Which nationality?",
            de: "andere Staatsangehörigkeit",
            type: "text",
            required: true,
            when: {
                f: "P.nationality",
                eq: "other"
            }
        }
    ];
const maritalOptions = [
    {
        value: "single_parent",
        label: "Single parent",
        de: "alleinerziehend"
    },
    {
        value: "single",
        label: "Unmarried",
        de: "ledig"
    },
    {
        value: "cohabiting",
        label: "Unmarried, living with the other parent",
        de: "ich lebe unverheiratet mit dem anderen Elternteil zusammen"
    },
    {
        value: "married",
        label: "Married",
        de: "verheiratet"
    },
    {
        value: "divorced",
        label: "Divorced",
        de: "geschieden"
    },
    {
        value: "separated",
        label: "Permanently separated",
        de: "dauernd getrennt lebend"
    },
    {
        value: "widowed",
        label: "Widowed",
        de: "verwitwet"
    },
    {
        value: "partnership",
        label: "Registered same-sex civil partnership",
        de: "eingetragene Lebenspartnerschaft"
    }
];
const workKinds = [
    {
        value: "working",
        label: "Working (employed or self-employed), incl. mini/midi job",
        de: "tätig ab/seit dem … mit … Wochenstunden"
    },
    {
        value: "training",
        label: "Vocational training",
        de: "tätig in einer Berufs(aus)bildungsmaßnahme"
    },
    {
        value: "volunteer",
        label: "Voluntary service",
        de: "tätig in einem Freiwilligendienst"
    },
    {
        value: "vacation",
        label: "Taking paid leave (Urlaub)",
        de: "Inanspruchnahme von Urlaub"
    },
    {
        value: "childminding",
        label: "Child-minding (Tagespflege § 23 SGB VIII)",
        de: "tätig in Tagespflege"
    }
];
const shiftFacts = [
    {
        value: "a_child",
        label: "a) Maternity benefit / employment ban before THIS birth (6 weeks before birth)",
        de: "a) Mutterschaftsgeldbezug – vor der Geburt des Kindes"
    },
    {
        value: "a_older",
        label: "a) Maternity benefit before the birth of an OLDER child",
        de: "a) … vor der Geburt des älteren Kindes"
    },
    {
        value: "b",
        label: "b) Maternity protection after the birth of an older child",
        de: "b) Schutzfrist nach Geburt eines älteren Kindes"
    },
    {
        value: "c",
        label: "c) Maternity protection after a miscarriage (from 01.06.2025)",
        de: "c) § 3 Abs. 5 MuSchG (Fehlgeburt)"
    },
    {
        value: "d_old",
        label: "d) Income loss due to pregnancy-related illness (until 30.04.2025)",
        de: "d) bis 30.04.2025: Einkommensverlust wegen Erkrankung"
    },
    {
        value: "d_new",
        label: "d) Pregnancy-related illness (from 01.05.2025)",
        de: "d) ab 01.05.2025: Erkrankung"
    },
    {
        value: "e",
        label: "e) Elterngeld received for an older child (up to its 14th month of life)",
        de: "e) Elterngeldbezug für ein Vorkind"
    },
    {
        value: "f",
        label: "f) Income loss due to military/civilian/voluntary service",
        de: "f) Wehrdienst, Zivildienst, Freiwilligendienst"
    },
    {
        value: "g",
        label: "g) Maternity benefits as private daily sickness allowance (from 01.05.2025)",
        de: "g) Krankentagegeld gem. § 192 Abs. 5 VVG"
    }
];
const benefitKinds = [
    {
        value: "alg1",
        label: "Unemployment benefit I",
        de: "Arbeitslosengeld I"
    },
    {
        value: "buergergeld",
        label: "Bürgergeld (citizen's income)",
        de: "Bürgergeld"
    },
    {
        value: "sick",
        label: "Sickness benefit (statutory)",
        de: "Krankengeld"
    },
    {
        value: "private_sick",
        label: "Daily sickness allowance (private insurance)",
        de: "Krankentagegeld"
    },
    {
        value: "other",
        label: "Pensions or other benefits",
        de: "Renten oder andere Leistungen"
    }
];
const isAnnex = (types)=>({
        f: "P.incomeBefore",
        in: types
    });
const STEPS = [
    {
        id: "setup",
        section: "Start",
        title: "Who is applying?",
        de: "Antragstellung",
        scope: "setup",
        ns: "setup",
        description: "Elterngeld is applied for per parent: each parent who wants Elterngeld submits their own form, but both parents plan their months together. ElternPilot handles both applications in one go and produces one PDF per applying parent.",
        ragQuery: "Wer kann Elterngeld beantragen beide Elternteile eigener Antrag Unterschrift",
        sources: [
            SRC.info,
            SRC.familienportal
        ],
        fields: [
            {
                id: "nameA",
                label: "First name of parent 1",
                type: "text",
                required: true,
                placeholder: "e.g. Anna"
            },
            {
                id: "nameB",
                label: "First name of parent 2 (the other parent)",
                type: "text",
                placeholder: "e.g. Ben"
            },
            {
                id: "applicants",
                label: "Who applies for Elterngeld?",
                type: "select",
                required: true,
                options: [
                    {
                        value: "both",
                        label: "Both parents (two applications, two PDFs)"
                    },
                    {
                        value: "A",
                        label: "Only parent 1"
                    }
                ],
                help: "If both parents want any Elterngeld months (including partner months or the partnership bonus), both must apply."
            },
            {
                id: "birthParent",
                label: "Which parent gave birth (receives maternity benefits)?",
                type: "select",
                required: true,
                options: [
                    {
                        value: "A",
                        label: "Parent 1"
                    },
                    {
                        value: "B",
                        label: "Parent 2"
                    },
                    {
                        value: "none",
                        label: "Neither (e.g. adoption)"
                    }
                ],
                help: "Months with maternity benefit (Mutterschaftsgeld) automatically count as Basiselterngeld months of the mother."
            },
            {
                id: "singleParent",
                label: "Is parent 1 a single parent (the other parent does not live with you or the child)?",
                type: "select",
                options: yesNo,
                defaultValue: "no",
                when: {
                    f: "setup.applicants",
                    eq: "A"
                }
            }
        ]
    },
    {
        id: "child",
        section: "1",
        title: "The child",
        de: "Kind, für das Elterngeld beantragt wird",
        scope: "shared",
        ns: "child",
        description: "Details of the child you are applying for. The date of birth defines the child's 'months of life' (Lebensmonate), which are the units in which Elterngeld is paid – not calendar months. The child's address determines which Elterngeld office is responsible.",
        ragQuery: "Kind Geburtsurkunde Verwendungszweck Elterngeld Mehrlingsgeburt Frühgeburt Lebensmonat",
        sources: [
            SRC.form,
            SRC.info
        ],
        pdfPages: [
            1
        ],
        docs: [
            {
                id: "birth_cert",
                label: "ORIGINAL birth certificate marked “for Elterngeld” (one per child for multiples; one copy is enough if both parents apply)",
                de: "Geburtsurkunde im Original mit Verwendungszweck „Elterngeld“"
            },
            {
                id: "disability_cert",
                label: "Medical certificate of the child's disability",
                de: "ärztliche Bescheinigung",
                when: {
                    f: "child.disability",
                    eq: "yes"
                }
            },
            {
                id: "premature_cert",
                label: "Doctor's or midwife's certificate of the calculated due date (a copy of the Mutterpass is NOT sufficient)",
                de: "ärztliches Zeugnis / Zeugnis einer Hebamme",
                when: {
                    f: "child.premature",
                    eq: "yes"
                }
            }
        ],
        fields: [
            {
                id: "lastName",
                label: "Child's last name",
                de: "Nachname",
                type: "text",
                required: true
            },
            {
                id: "firstNames",
                label: "Child's first name(s)",
                de: "Vorname(n)",
                type: "text",
                required: true
            },
            {
                id: "birthDate",
                label: "Date of birth",
                de: "Geburtsdatum",
                type: "date",
                required: true
            },
            {
                id: "birthPlace",
                label: "Place of birth",
                de: "Geburtsort",
                type: "text",
                required: true
            },
            {
                id: "multiple",
                label: "Multiple birth (twins etc.)?",
                de: "Mehrlingsgeburt",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "multipleCount",
                label: "Number of children born",
                de: "Zahl der Mehrlinge",
                type: "number",
                required: true,
                when: {
                    f: "child.multiple",
                    eq: "yes"
                }
            },
            {
                id: "multipleNames",
                label: "First name(s) of the other twin(s)",
                de: "Vorname(n) weiterer Mehrling",
                type: "text",
                required: true,
                when: {
                    f: "child.multiple",
                    eq: "yes"
                }
            },
            {
                id: "adoption",
                label: "Is this an adoption / adoptive care?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "adoptionDate",
                label: "Date the child joined your household",
                de: "Tag der Haushaltsaufnahme",
                type: "date",
                required: true,
                when: {
                    f: "child.adoption",
                    eq: "yes"
                }
            },
            {
                id: "premature",
                label: "Was the child born at least 6 weeks before the calculated due date?",
                de: "besonders früh geboren (mind. 6 Wochen vor dem errechneten Geburtstermin)",
                type: "select",
                options: yesNo,
                defaultValue: "no",
                help: "Very early births give extra Basiselterngeld months (12+1 … 12+4) and more flexibility."
            },
            {
                id: "dueDate",
                label: "Calculated due date",
                de: "errechneter Entbindungstermin",
                type: "date",
                required: true,
                when: {
                    f: "child.premature",
                    eq: "yes"
                }
            },
            {
                id: "prematureWeeks",
                label: "Born at least … weeks early",
                de: "Die Geburt war mindestens … vor dem voraussichtlichen Entbindungstermin",
                type: "select",
                required: true,
                when: {
                    f: "child.premature",
                    eq: "yes"
                },
                options: [
                    {
                        value: "6",
                        label: "6 weeks (+1 Basiselterngeld month)"
                    },
                    {
                        value: "8",
                        label: "8 weeks (+2 months)"
                    },
                    {
                        value: "12",
                        label: "12 weeks (+3 months)"
                    },
                    {
                        value: "16",
                        label: "16 weeks (+4 months)"
                    }
                ]
            },
            {
                id: "prematureEvidence",
                label: "Evidence of the original due date",
                type: "select",
                required: true,
                when: {
                    f: "child.premature",
                    eq: "yes"
                },
                options: [
                    {
                        value: "doctor",
                        label: "Medical certificate",
                        de: "ein ärztliches Zeugnis"
                    },
                    {
                        value: "midwife",
                        label: "Certificate from a midwife",
                        de: "ein Zeugnis einer Hebamme/eines Entbindungspflegers"
                    }
                ]
            },
            {
                id: "disability",
                label: "Does the child have a disability?",
                de: "Liegt eine Behinderung vor?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "address",
                label: "Child's full address",
                de: "Wohnort des Kindes",
                type: "text",
                required: true,
                help: "Determines the responsible Elterngeld office (Hessisches Amt für Versorgung und Soziales)."
            }
        ]
    },
    {
        id: "household",
        section: "8 / 9",
        title: "Siblings and income limit",
        de: "Geschwisterbonus / Prüfung der Einkommensgrenze",
        scope: "shared",
        ns: "household",
        description: "Older siblings can trigger the sibling bonus (+10 %, at least 75 €) – e.g. if there is another child under 3, or two under 6, or a disabled sibling under 14. The income limit: if your joint taxable income in the calendar year before the birth exceeded 175,000 €, there is no Elterngeld at all.",
        ragQuery: "Geschwisterbonus Voraussetzungen Einkommensgrenze 175.000 zu versteuerndes Einkommen",
        sources: [
            SRC.info,
            {
                title: "BEEG § 2a Geschwisterbonus",
                url: "https://www.gesetze-im-internet.de/beeg/__2a.html",
                kind: "law"
            },
            {
                title: "BEEG § 1 Abs. 8 Einkommensgrenze",
                url: "https://www.gesetze-im-internet.de/beeg/__1.html",
                kind: "law"
            }
        ],
        pdfPages: [
            3
        ],
        docs: [
            {
                id: "sibling_docs",
                label: "Copy of a current child benefit (Kindergeld) notice and birth certificate of each sibling",
                de: "Kopie Kindergeldnachweis und Geburtsurkunde",
                when: {
                    f: "household.hasSiblings",
                    eq: "yes"
                }
            },
            {
                id: "sibling_disability",
                label: "Copy of the disability ID / assessment notice of the sibling",
                de: "Kopie des Ausweises, Feststellungsbescheid",
                when: {
                    f: "household.siblingDisability",
                    eq: "yes"
                }
            }
        ],
        fields: [
            {
                id: "hasSiblings",
                label: "Do other children (siblings) live in your household?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "siblings",
                label: "Siblings",
                de: "Geschwisterkinder",
                type: "siblings",
                when: {
                    f: "household.hasSiblings",
                    eq: "yes"
                },
                help: "Name, date of birth (or date of adoption) and, if relevant, the degree of disability (GdB)."
            },
            {
                id: "siblingDisability",
                label: "Does a sibling have a disability (GdB ≥ 20, under 14)?",
                type: "select",
                options: yesNo,
                defaultValue: "no",
                when: {
                    f: "household.hasSiblings",
                    eq: "yes"
                }
            },
            {
                id: "siblingRelation",
                label: "Relationship of the siblings to the applicant",
                de: "Kindschaftsverhältnis zur antragstellenden Person",
                type: "select",
                when: {
                    f: "household.hasSiblings",
                    eq: "yes"
                },
                options: [
                    {
                        value: "biological",
                        label: "Biological / adopted",
                        de: "leiblich"
                    },
                    {
                        value: "other",
                        label: "Other",
                        de: "anderes"
                    }
                ],
                defaultValue: "biological"
            },
            {
                id: "siblingRelationOther",
                label: "Which relationship?",
                type: "text",
                when: {
                    f: "household.siblingRelation",
                    eq: "other"
                }
            },
            {
                id: "incomeLimit",
                label: "Will your (joint) taxable income in the calendar year before the birth exceed 175,000 €?",
                de: "Prüfung der gesetzlichen Einkommensgrenze",
                type: "select",
                required: true,
                help: "This is the 'zu versteuerndes Einkommen' from the tax assessment, not gross salary. It is usually far below gross income.",
                options: [
                    {
                        value: "sure_no",
                        label: "No, certainly not exceeded",
                        de: "Nein, sicher nicht überschritten"
                    },
                    {
                        value: "probably_no",
                        label: "No, probably not exceeded",
                        de: "Nein, voraussichtlich nicht überschritten"
                    },
                    {
                        value: "sure_yes",
                        label: "Yes, certainly exceeded",
                        de: "Ja, sicher überschritten"
                    },
                    {
                        value: "maybe_yes",
                        label: "Yes, possibly exceeded",
                        de: "Ja, möglicherweise überschritten"
                    }
                ]
            },
            {
                id: "maternity",
                label: "Maternity benefits of the mother (select all that apply)",
                de: "Mutterschaftsgeld / Arbeitgeberzuschuss / vergleichbare Leistungen (Feld 7)",
                type: "multiselect",
                required: true,
                help: "Always fill this in on the first application – even if only the father applies.",
                options: [
                    {
                        value: "statutory",
                        label: "Maternity benefit from statutory health insurance",
                        de: "Mutterschaftsgeld der gesetzlichen Krankenkasse"
                    },
                    {
                        value: "employer_supplement",
                        label: "Employer supplement during maternity protection",
                        de: "Arbeitgeberzuschuss während der Mutterschutzfrist"
                    },
                    {
                        value: "private_sick",
                        label: "Daily sickness allowance (private health insurance)",
                        de: "Krankentagegeld (aus privater Krankenversicherung)"
                    },
                    {
                        value: "civil_servant",
                        label: "Civil-servant salary from the delivery date",
                        de: "Dienst- oder Anwärterbezüge ab der Entbindung"
                    },
                    {
                        value: "foreign",
                        label: "Foreign family benefits",
                        de: "ausländische Familienleistungen"
                    },
                    {
                        value: "none",
                        label: "No maternity benefit",
                        de: "kein Mutterschaftsgeld"
                    }
                ]
            }
        ]
    },
    {
        id: "personal",
        section: "2",
        title: "Applicant – personal details",
        de: "Antragstellende Person – persönliche Angaben",
        scope: "parent",
        description: "Personal details of the parent who submits this application. All mandatory fields must be filled in. Non-German citizens must attach proof of their residence status.",
        ragQuery: "antragstellende Person Staatsangehörigkeit Aufenthaltstitel Freizügigkeit Steueridentifikationsnummer",
        sources: [
            SRC.form,
            SRC.info
        ],
        pdfPages: [
            1
        ],
        docs: [
            {
                id: "residence_permit",
                label: "Non-EU citizens: copy of passport incl. residence permit (or certificate from the immigration office); EU/EEA/Swiss: registration certificate",
                de: "Passkopie inkl. Aufenthaltstitel bzw. Meldebescheinigung",
                perParent: true,
                when: {
                    f: "P.nationality",
                    eq: "other"
                }
            }
        ],
        fields: [
            ...personFields(),
            {
                id: "maritalStatus",
                label: "Marital status",
                de: "Familienstand",
                type: "select",
                required: true,
                options: maritalOptions
            },
            {
                id: "maritalSince",
                label: "Marital status since",
                de: "Familienstand – seit",
                type: "date"
            },
            {
                id: "childrenInHousehold",
                label: "Number of all children living in your household",
                de: "Anzahl aller Kinder, die in meinem Haushalt leben",
                type: "number",
                required: true
            },
            {
                id: "occupationType",
                label: "Occupation before the birth (optional)",
                de: "Ausgeübter Beruf vor der Geburt (freiwillige Angabe)",
                type: "select",
                options: [
                    {
                        value: "job",
                        label: "Occupation",
                        de: "Beruf"
                    },
                    {
                        value: "homemaker",
                        label: "Homemaker",
                        de: "Hausfrau/Hausmann"
                    }
                ]
            },
            {
                id: "occupation",
                label: "Occupation",
                de: "Beruf",
                type: "text",
                when: {
                    f: "P.occupationType",
                    eq: "job"
                }
            },
            {
                id: "contact",
                label: "Phone / e-mail (optional, speeds up queries)",
                de: "Tel.-Nr. / E-Mail",
                type: "text"
            }
        ]
    },
    {
        id: "relationship",
        section: "3 / 4",
        title: "Relationship to the child and care",
        de: "Kindschaftsverhältnis / Betreuung und Erziehung im eigenen Haushalt",
        scope: "parent",
        description: "Elterngeld requires that you live with the child in one household and care for it yourself. Biological and adoptive parents are the normal case; others (e.g. grandparents in hardship cases) need extra justification.",
        ragQuery: "Kindschaftsverhältnis Adoptionspflege nicht sorgeberechtigter Elternteil Betreuung im eigenen Haushalt",
        sources: [
            SRC.form,
            {
                title: "BEEG § 1 Berechtigte",
                url: "https://www.gesetze-im-internet.de/beeg/__1.html",
                kind: "law"
            }
        ],
        pdfPages: [
            2
        ],
        docs: [
            {
                id: "adoption_order",
                label: "Court adoption order",
                de: "Annahmebeschluss des Gerichts",
                perParent: true,
                when: {
                    all: [
                        {
                            f: "P.relationship",
                            eq: "biological"
                        },
                        {
                            f: "child.adoption",
                            eq: "yes"
                        }
                    ]
                }
            },
            {
                id: "adoption_care",
                label: "Confirmation from youth welfare office / adoption agency",
                de: "Bestätigung Jugendamt/Adoptionsvermittlungsstelle",
                perParent: true,
                when: {
                    f: "P.relationship",
                    eq: "adoption_care"
                }
            },
            {
                id: "other_relation",
                label: "Detailed written justification (e.g. grandchild cared for because parents are unable)",
                de: "ausführliche Begründung",
                perParent: true,
                when: {
                    f: "P.relationship",
                    eq: "other"
                }
            },
            {
                id: "non_custodial",
                label: "Registration certificate and consent of the person with custody",
                de: "Meldebescheinigung und Zustimmung der/s Personensorgeberechtigten",
                perParent: true,
                when: {
                    f: "P.relationship",
                    eq: "non_custodial"
                }
            }
        ],
        fields: [
            {
                id: "relationship",
                label: "Your relationship to the child",
                de: "Kindschaftsverhältnis",
                type: "select",
                required: true,
                defaultValue: "biological",
                options: [
                    {
                        value: "biological",
                        label: "Biological child / adopted child",
                        de: "leibliches Kind / Adoptivkind"
                    },
                    {
                        value: "adoption_care",
                        label: "In adoptive care",
                        de: "in Adoptionspflege"
                    },
                    {
                        value: "other",
                        label: "Other (e.g. grandchild)",
                        de: "sonstiges Kindschaftsverhältnis"
                    },
                    {
                        value: "non_custodial",
                        label: "Parent without custody",
                        de: "nicht sorgeberechtigter Elternteil"
                    }
                ]
            },
            {
                id: "care",
                label: "The child lives with me and I care for it myself…",
                de: "Das Kind lebt mit mir in einem Haushalt und wird von mir selbst betreut und erzogen",
                type: "select",
                required: true,
                defaultValue: "from_birth",
                options: [
                    {
                        value: "from_birth",
                        label: "from birth / for the whole benefit period",
                        de: "ab Geburt / Bezugszeitraum"
                    },
                    {
                        value: "deviating",
                        label: "only for a different period",
                        de: "abweichend von … bis …"
                    },
                    {
                        value: "not_in_household",
                        label: "The child does not live with me",
                        de: "Das Kind lebt nicht mit mir im Haushalt"
                    }
                ]
            },
            {
                id: "careFrom",
                label: "From",
                type: "date",
                required: true,
                when: {
                    f: "P.care",
                    eq: "deviating"
                }
            },
            {
                id: "careTo",
                label: "To",
                type: "date",
                required: true,
                when: {
                    f: "P.care",
                    eq: "deviating"
                }
            },
            {
                id: "careReason",
                label: "Reason",
                de: "Begründung",
                type: "text",
                required: true,
                when: {
                    f: "P.care",
                    eq: "deviating"
                }
            }
        ]
    },
    {
        id: "otherParent",
        section: "5a",
        title: "The other parent",
        de: "Angaben zum anderen Elternteil",
        scope: "shared",
        ns: "B",
        when: {
            f: "setup.applicants",
            eq: "A"
        },
        whenText: "When both parents apply, section 5a is filled in automatically from the other parent's own application.",
        description: "Personal details of the other parent are required even if they do not apply themselves. When both parents apply, ElternPilot fills this section automatically from the other application.",
        ragQuery: "Angaben zum anderen Elternteil erforderlich",
        sources: [
            SRC.form
        ],
        pdfPages: [
            2
        ],
        fields: [
            ...personFields({
                forOther: true
            }).map((f)=>({
                    ...f,
                    required: f.id === "title" ? false : f.required,
                    when: f.when ? {
                        f: "B.nationality",
                        eq: "other"
                    } : undefined
                })),
            {
                id: "maritalStatus",
                label: "Marital status",
                de: "Familienstand",
                type: "select",
                options: maritalOptions
            },
            {
                id: "occupation",
                label: "Occupation (optional)",
                de: "Beruf (freiwillige Angabe)",
                type: "text"
            },
            {
                id: "residence",
                label: "Residence / habitual abode of the other parent",
                type: "select",
                defaultValue: "since_birth",
                options: [
                    {
                        value: "since_birth",
                        label: "In Germany since birth",
                        de: "seit Geburt in Deutschland"
                    },
                    {
                        value: "since",
                        label: "In Germany since a different date",
                        de: "oder abweichend seit"
                    }
                ]
            },
            {
                id: "residenceSince",
                label: "In Germany since",
                type: "date",
                when: {
                    f: "B.residence",
                    eq: "since"
                }
            }
        ]
    },
    {
        id: "residence",
        section: "5b",
        title: "Residence and work abroad",
        de: "Angaben zu Wohnsitz/gewöhnlichem Aufenthalt",
        scope: "parent",
        description: "Elterngeld normally requires residence or habitual abode in Germany. Special rules apply to cross-border workers, posted workers, EU-institution staff and NATO personnel.",
        ragQuery: "Wohnsitz gewöhnlicher Aufenthalt Ausland Grenzgänger Entsendung EU-Institution NATO Elterngeld",
        sources: [
            SRC.form,
            SRC.info
        ],
        pdfPages: [
            2
        ],
        docs: [
            {
                id: "foreign_employment",
                label: "Proof of foreign / domestic employment relationship",
                de: "Nachweis Arbeitsverhältnis",
                perParent: true,
                when: {
                    any: [
                        {
                            f: "P.foreignEmployment",
                            eq: "yes"
                        },
                        {
                            f: "P.abroad",
                            ne: "none"
                        }
                    ]
                }
            },
            {
                id: "eu_institution",
                label: "Proof of employment at an EU institution",
                perParent: true,
                when: {
                    f: "P.euInstitution",
                    eq: "yes"
                }
            }
        ],
        fields: [
            {
                id: "residence",
                label: "Residence in Germany",
                de: "Wohnsitz / gewöhnlicher Aufenthalt",
                type: "select",
                required: true,
                defaultValue: "since_birth",
                options: [
                    {
                        value: "since_birth",
                        label: "Since birth in Germany",
                        de: "seit Geburt in Deutschland"
                    },
                    {
                        value: "since",
                        label: "In Germany since a later date",
                        de: "oder abweichend seit"
                    }
                ]
            },
            {
                id: "residenceSince",
                label: "In Germany since",
                type: "date",
                required: true,
                when: {
                    f: "P.residence",
                    eq: "since"
                }
            },
            {
                id: "foreignEmployment",
                label: "Are you employed by a foreign employer?",
                de: "ich stehe in einem ausländischen Arbeitsverhältnis",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "abroad",
                label: "Do you live abroad?",
                de: "Auslandsaufenthalt",
                type: "select",
                defaultValue: "none",
                options: [
                    {
                        value: "none",
                        label: "No"
                    },
                    {
                        value: "abroad_domestic_job",
                        label: "Yes, abroad but employed by a German employer",
                        de: "im Ausland seit dem … und ich stehe in einem inländischen Arbeitsverhältnis"
                    },
                    {
                        value: "abroad_temporary",
                        label: "Yes, temporarily abroad (e.g. job, studies)",
                        de: "im Ausland seit dem … bis …"
                    }
                ]
            },
            {
                id: "abroadSince",
                label: "Abroad since",
                type: "date",
                when: {
                    f: "P.abroad",
                    ne: "none"
                }
            },
            {
                id: "abroadUntil",
                label: "Abroad until",
                type: "date",
                when: {
                    f: "P.abroad",
                    eq: "abroad_temporary"
                }
            },
            {
                id: "abroadReason",
                label: "Reason (e.g. foreign employment, studies)",
                type: "text",
                when: {
                    f: "P.abroad",
                    eq: "abroad_temporary"
                }
            },
            {
                id: "abroadCountry",
                label: "Country of employment",
                de: "Beschäftigungsland",
                type: "text",
                when: {
                    f: "P.abroad",
                    ne: "none"
                }
            },
            {
                id: "euInstitution",
                label: "Employed by an EU institution?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "euInstitutionName",
                label: "Which institution?",
                type: "text",
                when: {
                    f: "P.euInstitution",
                    eq: "yes"
                }
            },
            {
                id: "nato",
                label: "Member of NATO forces / civilian component, or diplomat?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            }
        ]
    },
    {
        id: "insurance",
        section: "6",
        title: "Health insurance",
        de: "Krankenversicherung",
        scope: "parent",
        description: "Your health insurance status. The office uses this e.g. to check maternity benefit and to report Elterngeld to the insurer (Elterngeld keeps statutory members insured contribution-free).",
        ragQuery: "Krankenversicherung während Elterngeld beitragsfrei gesetzlich privat",
        sources: [
            SRC.form
        ],
        pdfPages: [
            2
        ],
        fields: [
            {
                id: "insurance",
                label: "How are you insured?",
                type: "select",
                required: true,
                options: [
                    {
                        value: "statutory",
                        label: "Statutory health insurance",
                        de: "Ich bin gesetzlich versichert"
                    },
                    {
                        value: "free_healthcare",
                        label: "Free healthcare (e.g. police, military)",
                        de: "Ich erhalte freie Heilfürsorge"
                    },
                    {
                        value: "private",
                        label: "Private health insurance",
                        de: "Ich bin privat versichert"
                    },
                    {
                        value: "foreign",
                        label: "Not insured in Germany but abroad",
                        de: "nicht (in Deutschland) krankenversichert, sondern in …"
                    },
                    {
                        value: "none",
                        label: "Not insured",
                        de: "Ich bin nicht versichert"
                    }
                ]
            },
            {
                id: "insuranceType",
                label: "Type of statutory insurance",
                type: "select",
                required: true,
                when: {
                    f: "P.insurance",
                    eq: "statutory"
                },
                options: [
                    {
                        value: "mandatory",
                        label: "Compulsory member",
                        de: "pflichtversichert"
                    },
                    {
                        value: "voluntary",
                        label: "Voluntary member",
                        de: "freiwillig versichert"
                    },
                    {
                        value: "family",
                        label: "Family insurance (co-insured)",
                        de: "als Familienangehöriger mitversichert"
                    }
                ]
            },
            {
                id: "insurer",
                label: "Name and location of the health insurer",
                de: "Bezeichnung und Sitz der Krankenkasse",
                type: "text",
                required: true,
                when: {
                    f: "P.insurance",
                    eq: "statutory"
                }
            },
            {
                id: "insuranceNumber",
                label: "Insurance number",
                de: "Versichertennummer",
                type: "text",
                when: {
                    f: "P.insurance",
                    eq: "statutory"
                }
            },
            {
                id: "insuranceCountry",
                label: "Insured in which country?",
                type: "text",
                when: {
                    f: "P.insurance",
                    eq: "foreign"
                }
            }
        ]
    },
    {
        id: "plan",
        section: "10",
        title: "Month planner (both parents)",
        de: "Antragstellung / Bezugszeitraum + Erläuterungsblatt",
        scope: "shared",
        ns: "plan",
        custom: "planner",
        description: "Here you decide WHICH months of the child's life each parent claims and in which variant: Basiselterngeld (BEG, full amount, months 1–14), ElterngeldPlus (EGP, half amount for up to twice as long) or Partnerschaftsbonus (PB, 2–4 extra EGP months when both work 24–32 h/week). The planner checks the legal rules live and estimates the amounts.",
        ragQuery: "Bezugszeitraum Basiselterngeld ElterngeldPlus Partnerschaftsbonus gleichzeitiger Bezug Lebensmonat Partnermonate",
        sources: [
            SRC.form,
            SRC.info,
            {
                title: "BEEG § 4 Bezugsdauer",
                url: "https://www.gesetze-im-internet.de/beeg/__4.html",
                kind: "law"
            },
            {
                title: "BEEG § 4b Partnerschaftsbonus",
                url: "https://www.gesetze-im-internet.de/beeg/__4b.html",
                kind: "law"
            }
        ],
        pdfPages: [
            3,
            4,
            9
        ],
        docs: [
            {
                id: "parental_leave_cert",
                label: "Employer's confirmation of parental leave (Elternzeit) for the claimed period",
                de: "Bescheinigung des Arbeitgebers über die Elternzeit",
                perParent: true,
                when: {
                    f: "P.incomeBefore",
                    in: [
                        "employed",
                        "mixed"
                    ]
                }
            },
            {
                id: "single_parent_proof",
                label: "Proof of single-parent tax relief (Entlastungsbetrag § 24b EStG)",
                perParent: true,
                when: {
                    f: "P.singleParentRelief",
                    eq: "yes"
                }
            }
        ],
        fields: []
    },
    {
        id: "income",
        section: "11",
        title: "Income before the birth",
        de: "Erwerbseinkommen vor der Geburt des Kindes",
        scope: "parent",
        description: "Elterngeld replaces 65–67 % of your average net earned income in the 12 calendar months before the birth (employees) or the last assessed calendar year (self-employed). Which income declaration (Anlage) you need depends on the TYPE of income: only salary → Anlage N; only profit income → Anlage G; both → Anlage GuN. Without earned income you get the minimum amount (300 € / 150 €) and no declaration is needed.",
        ragQuery: "Bemessungszeitraum zwölf Kalendermonate vor Geburt Anlage N Anlage G Mischeinkünfte Mindestelterngeld 300",
        sources: [
            SRC.form,
            SRC.info,
            {
                title: "BEEG § 2b Bemessungszeitraum",
                url: "https://www.gesetze-im-internet.de/beeg/__2b.html",
                kind: "law"
            }
        ],
        pdfPages: [
            5
        ],
        fields: [
            {
                id: "incomeBefore",
                label: "What earned income did you have before the birth?",
                de: "Erwerbseinkommen VOR der Geburt",
                type: "select",
                required: true,
                options: [
                    {
                        value: "none",
                        label: "None – I claim the minimum amount",
                        de: "Ich hatte kein Erwerbseinkommen VOR der Geburt"
                    },
                    {
                        value: "employed",
                        label: "Only employment income (salary, mini/midi job) → Anlage N",
                        de: "aus nichtselbstständiger Tätigkeit (Anlage N)"
                    },
                    {
                        value: "self",
                        label: "Only self-employed / business / farming profit → Anlage G",
                        de: "aus selbstständiger Tätigkeit (Anlage G)"
                    },
                    {
                        value: "mixed",
                        label: "Both (e.g. salary + freelance or taxable solar panel) → Anlage GuN",
                        de: "aus Mischeinkünften (Anlage GuN)"
                    }
                ]
            },
            {
                id: "under35",
                label: "Was your profit income on average below 35 € per month (calendar year before + year of birth)? Then you can ask to use only your salary (Anlage N).",
                type: "select",
                options: yesNo,
                defaultValue: "no",
                when: {
                    f: "P.incomeBefore",
                    eq: "mixed"
                }
            },
            {
                id: "pvPlant",
                label: "Do you run a solar (PV) plant or combined heat and power unit?",
                type: "select",
                defaultValue: "none",
                options: [
                    {
                        value: "none",
                        label: "No"
                    },
                    {
                        value: "tax_free",
                        label: "Yes – income is tax-exempt",
                        de: "steuerbefreit"
                    },
                    {
                        value: "taxable",
                        label: "Yes – income is taxable (→ Anlage G or GuN)",
                        de: "steuerpflichtig"
                    }
                ]
            },
            {
                id: "netIncomeMonthly",
                label: "For the estimate only: average monthly NET earned income before the birth (€)",
                type: "number",
                estimateOnly: true,
                when: {
                    f: "P.incomeBefore",
                    ne: "none"
                },
                help: "Not printed on the form – the office calculates this from your payslips. Used for the estimate and the plan optimiser."
            },
            {
                id: "benefitsBefore",
                label: "Have you applied for or received income-replacement benefits (e.g. unemployment benefit I, Bürgergeld, sick pay, pension, Elterngeld for an older child, comparable foreign benefits)?",
                de: "Feld 12 – Sonstige Leistungen (Einkommensersatzleistungen)",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "benefitsBeforeText",
                label: "Which benefits?",
                type: "text",
                required: true,
                when: {
                    f: "P.benefitsBefore",
                    eq: "yes"
                }
            }
        ],
        docs: [
            {
                id: "benefits_proof",
                label: "Proof of income-replacement benefits (field 12)",
                perParent: true,
                when: {
                    f: "P.benefitsBefore",
                    eq: "yes"
                }
            },
            {
                id: "under35_proof",
                label: "Statement of self-employed income (e.g. income tax assessment) to prove < 35 €/month",
                perParent: true,
                when: {
                    f: "P.under35",
                    eq: "yes"
                }
            }
        ]
    },
    {
        id: "annexShift",
        section: "Anlage N/G/GuN – A",
        title: "Income declaration – assessment period",
        de: "Erklärung zum Einkommen – Bemessungszeitraum",
        scope: "parent",
        when: isAnnex([
            "employed",
            "self",
            "mixed"
        ]),
        whenText: "Only needed when you had earned income before the birth.",
        description: "Certain periods are skipped when determining the 12-month assessment period (‘Verschiebetatbestände’), e.g. months with maternity benefit, Elterngeld for an older child or pregnancy-related illness. The period then shifts further into the past – usually to your advantage because those months had reduced income. You can waive this for individual facts if the skipped months had good income.",
        ragQuery: "Verschiebetatbestände Ausklammerung Bemessungszeitraum Mutterschaftsgeld Elterngeld Vorkind Erkrankung Schwangerschaft Verzicht",
        sources: [
            SRC.info,
            {
                title: "BEEG § 2b Bemessungszeitraum",
                url: "https://www.gesetze-im-internet.de/beeg/__2b.html",
                kind: "law"
            }
        ],
        pdfPages: [
            11,
            13,
            17
        ],
        docs: [
            {
                id: "shift_maternity_cert",
                label: "Maternity benefit certificate from the health insurer",
                perParent: true,
                when: {
                    any: [
                        {
                            f: "P.shift",
                            includes: "a_child"
                        },
                        {
                            f: "P.shift",
                            includes: "a_older"
                        },
                        {
                            f: "P.shift",
                            includes: "c"
                        }
                    ]
                }
            },
            {
                id: "shift_illness_cert",
                label: "Medical certificate (pregnancy-related illness)",
                perParent: true,
                when: {
                    any: [
                        {
                            f: "P.shift",
                            includes: "d_old"
                        },
                        {
                            f: "P.shift",
                            includes: "d_new"
                        }
                    ]
                }
            },
            {
                id: "shift_eg_notice",
                label: "Copy of the Elterngeld notice for the older child",
                perParent: true,
                when: {
                    f: "P.shift",
                    includes: "e"
                }
            },
            {
                id: "shift_service_proof",
                label: "Proof of service-related benefits / sickness allowance",
                perParent: true,
                when: {
                    any: [
                        {
                            f: "P.shift",
                            includes: "f"
                        },
                        {
                            f: "P.shift",
                            includes: "g"
                        }
                    ]
                }
            },
            {
                id: "self_income_proof",
                label: "Self-employed: income tax assessment (Steuerbescheid) for the assessment year – or, if not yet issued, the profit statement (EÜR / balance sheet)",
                de: "Steuerbescheid bzw. Gewinnermittlung",
                perParent: true,
                when: isAnnex([
                    "self",
                    "mixed"
                ])
            }
        ],
        fields: [
            {
                id: "shift",
                label: "Which of these apply to you in the relevant period? (leave empty if none)",
                de: "Verschiebetatbestände",
                type: "multiselect",
                options: shiftFacts
            },
            {
                id: "shiftOlderName",
                label: "Name of the older child",
                type: "text",
                when: {
                    any: [
                        {
                            f: "P.shift",
                            includes: "a_older"
                        },
                        {
                            f: "P.shift",
                            includes: "b"
                        }
                    ]
                }
            },
            {
                id: "shiftOlderDob",
                label: "Older child's date of birth",
                type: "date",
                when: {
                    any: [
                        {
                            f: "P.shift",
                            includes: "a_older"
                        },
                        {
                            f: "P.shift",
                            includes: "b"
                        }
                    ]
                }
            },
            {
                id: "shiftCDuration",
                label: "Duration of the protection period after the miscarriage",
                type: "text",
                when: {
                    f: "P.shift",
                    includes: "c"
                }
            },
            {
                id: "waive",
                label: "Do you want to waive the skipping of a fact (keep those months in the assessment)?",
                type: "select",
                options: yesNo,
                defaultValue: "no",
                when: {
                    f: "P.shift",
                    truthy: true
                }
            },
            {
                id: "waiveFact",
                label: "Which fact (letter a–g)?",
                type: "text",
                when: {
                    f: "P.waive",
                    eq: "yes"
                }
            },
            {
                id: "waiveMonths",
                label: "Which calendar month(s) should be included?",
                type: "text",
                when: {
                    f: "P.waive",
                    eq: "yes"
                }
            },
            {
                id: "gTypes",
                label: "Profit income from…",
                de: "Gewinneinkünfte aus",
                type: "multiselect",
                when: isAnnex([
                    "self",
                    "mixed"
                ]),
                options: [
                    {
                        value: "agri",
                        label: "Agriculture and forestry",
                        de: "Land- und Forstwirtschaft"
                    },
                    {
                        value: "trade",
                        label: "Trade / business (Gewerbe)",
                        de: "Gewerbebetrieb"
                    },
                    {
                        value: "self",
                        label: "Self-employed work (freelance)",
                        de: "selbstständiger Arbeit"
                    }
                ]
            },
            {
                id: "gTradeKind",
                label: "Type of business",
                de: "Art des Gewerbes",
                type: "text",
                when: {
                    all: [
                        isAnnex([
                            "self",
                            "mixed"
                        ]),
                        {
                            f: "P.gTypes",
                            includes: "trade"
                        }
                    ]
                }
            },
            {
                id: "gSelfKind",
                label: "Type of self-employed activity",
                de: "Art der selbstständigen Tätigkeit",
                type: "text",
                when: {
                    all: [
                        isAnnex([
                            "self",
                            "mixed"
                        ]),
                        {
                            f: "P.gTypes",
                            includes: "self"
                        }
                    ]
                }
            },
            {
                id: "gYear",
                label: "Assessment calendar year (usually the year before the birth)",
                de: "Dies ist das Kalenderjahr",
                type: "text",
                when: isAnnex([
                    "self",
                    "mixed"
                ])
            }
        ]
    },
    {
        id: "annexEmployment",
        section: "Anlage N B / GuN A.3",
        title: "Income declaration – your employment before the birth",
        de: "Nachweise zum Einkommen (nichtselbstständige Tätigkeit)",
        scope: "parent",
        when: isAnnex([
            "employed",
            "mixed"
        ]),
        whenText: "Only for employment income (Anlage N or GuN).",
        description: "Tell the office what kind of employment you had in the 12-month period. Attach ALL monthly payslips without gaps – months without proof are counted as 0 €.",
        ragQuery: "Lohnabrechnungen lückenlos nachweisen Monate ohne Nachweis 0 Euro Teilzeit Minijob Midijob befristet",
        sources: [
            SRC.info
        ],
        pdfPages: [
            12,
            18
        ],
        docs: [
            {
                id: "payslips",
                label: "All 12 monthly payslips of the assessment period (complete copies)",
                de: "Lohn-/Gehaltsabrechnungen lückenlos",
                perParent: true
            },
            {
                id: "maternity_period_cert",
                label: "Mothers: employer certificate on start and end of maternity protection",
                perParent: true,
                when: {
                    f: "P.isBirthParent",
                    eq: true
                }
            }
        ],
        fields: [
            {
                id: "employmentKinds",
                label: "Employment income in the assessment period from…",
                type: "multiselect",
                required: true,
                options: [
                    {
                        value: "full",
                        label: "Full-time employment",
                        de: "voller Erwerbstätigkeit"
                    },
                    {
                        value: "part",
                        label: "Part-time employment",
                        de: "Teilzeittätigkeit"
                    },
                    {
                        value: "mini",
                        label: "Mini job(s)",
                        de: "geringfügige Beschäftigung"
                    },
                    {
                        value: "training",
                        label: "Vocational training",
                        de: "Berufs(aus)bildung"
                    },
                    {
                        value: "volunteer",
                        label: "Voluntary service",
                        de: "Freiwilligendienst"
                    },
                    {
                        value: "midi",
                        label: "Midi job",
                        de: "Midijob (Gleitzone)"
                    }
                ]
            },
            {
                id: "fixedTerm",
                label: "Was the employment fixed-term?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "fixedFrom",
                label: "Fixed-term from",
                type: "date",
                when: {
                    f: "P.fixedTerm",
                    eq: "yes"
                }
            },
            {
                id: "fixedTo",
                label: "Fixed-term until",
                type: "date",
                when: {
                    f: "P.fixedTerm",
                    eq: "yes"
                }
            }
        ]
    },
    {
        id: "workAfter",
        section: "13 / 14",
        title: "Work and benefits after the birth",
        de: "(Erwerbs)Tätigkeit nach der Geburt / Sonstige Leistungen",
        scope: "parent",
        description: "During Elterngeld months you may work up to 32 hours per week (average per month of life). Income from part-time work reduces Elterngeld but it can still pay off – especially with ElterngeldPlus. Paid leave (Urlaub) taken during Elterngeld months counts as income.",
        ragQuery: "Teilzeit während Elterngeld 32 Wochenstunden Einkommen nach der Geburt Urlaub Elterngeldbezug Anrechnung",
        sources: [
            SRC.info,
            {
                title: "BEEG § 1 Abs. 6 (32 Stunden)",
                url: "https://www.gesetze-im-internet.de/beeg/__1.html",
                kind: "law"
            }
        ],
        pdfPages: [
            6,
            12
        ],
        docs: [
            {
                id: "parttime_cert",
                label: "Employer's confirmation of part-time work with agreed weekly hours (employer certificate, part III)",
                de: "Arbeitgeberbescheinigung Teilzeit",
                perParent: true,
                when: {
                    f: "P.workAfterKinds",
                    includes: "working"
                }
            },
            {
                id: "vacation_cert",
                label: "Employer's certificate on paid leave during Elterngeld months",
                perParent: true,
                when: {
                    f: "P.workAfterKinds",
                    includes: "vacation"
                }
            },
            {
                id: "training_proof",
                label: "Proof of training / voluntary service",
                perParent: true,
                when: {
                    any: [
                        {
                            f: "P.workAfterKinds",
                            includes: "training"
                        },
                        {
                            f: "P.workAfterKinds",
                            includes: "volunteer"
                        }
                    ]
                }
            },
            {
                id: "childminding_proof",
                label: "Child-minding certificate (§ 23 SGB VIII)",
                perParent: true,
                when: {
                    f: "P.workAfterKinds",
                    includes: "childminding"
                }
            },
            {
                id: "benefits_during_proof",
                label: "Proof of income-replacement benefits during Elterngeld (field 14)",
                perParent: true,
                when: {
                    f: "P.benefitsDuring",
                    eq: "yes"
                }
            }
        ],
        fields: [
            {
                id: "workAfterAny",
                label: "Will you work (incl. mini/midi job, training, leave) during your Elterngeld months (outside partnership-bonus months)?",
                type: "select",
                options: yesNo,
                required: true
            },
            {
                id: "workAfterKinds",
                label: "Which applies?",
                type: "multiselect",
                options: workKinds,
                when: {
                    f: "P.workAfterAny",
                    eq: "yes"
                }
            },
            {
                id: "workAfterSince",
                label: "Working from/since",
                type: "date",
                when: {
                    f: "P.workAfterKinds",
                    includes: "working"
                }
            },
            {
                id: "workAfterHours",
                label: "Weekly hours",
                type: "number",
                when: {
                    f: "P.workAfterKinds",
                    includes: "working"
                },
                help: "Maximum 32 hours/week on average per month of life."
            },
            {
                id: "netIncomeAfter",
                label: "For the estimate only: expected monthly NET income from this work (€)",
                type: "number",
                estimateOnly: true,
                when: {
                    f: "P.workAfterKinds",
                    includes: "working"
                }
            },
            {
                id: "vacationDays",
                label: "Days of leave",
                type: "number",
                when: {
                    f: "P.workAfterKinds",
                    includes: "vacation"
                }
            },
            {
                id: "vacationFrom",
                label: "Leave from",
                type: "date",
                when: {
                    f: "P.workAfterKinds",
                    includes: "vacation"
                }
            },
            {
                id: "vacationTo",
                label: "Leave until",
                type: "date",
                when: {
                    f: "P.workAfterKinds",
                    includes: "vacation"
                }
            },
            {
                id: "childmindingCount",
                label: "Number of children minded",
                type: "number",
                when: {
                    f: "P.workAfterKinds",
                    includes: "childminding"
                }
            },
            {
                id: "benefitsDuring",
                label: "Income-replacement benefits during your Elterngeld months?",
                de: "Feld 14",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "benefitsDuringText",
                label: "Which benefits?",
                type: "text",
                when: {
                    f: "P.benefitsDuring",
                    eq: "yes"
                }
            }
        ]
    },
    {
        id: "partnerBonus",
        section: "15 / 16",
        title: "Work during the partnership bonus",
        de: "Nur für den Bezugszeitraum ElterngeldPlus als Partnerschaftsbonus",
        scope: "parent",
        when: {
            f: "plan.P.hasPB",
            eq: true
        },
        whenText: "Only if you planned partnership-bonus months for this parent.",
        description: "The partnership bonus (2–4 consecutive months) requires that you work between 24 and 32 hours per week in every bonus month – together with the other parent at the same time (single parents alone). Not working in those months rules out the bonus.",
        ragQuery: "Partnerschaftsbonus 24 bis 32 Wochenstunden gleichzeitig beide Elternteile Nachweis Arbeitszeit",
        sources: [
            SRC.info,
            {
                title: "BEEG § 4b Partnerschaftsbonus",
                url: "https://www.gesetze-im-internet.de/beeg/__4b.html",
                kind: "law"
            }
        ],
        pdfPages: [
            6
        ],
        docs: [
            {
                id: "pb_hours_cert",
                label: "Employer's confirmation of 24–32 weekly hours during the bonus months",
                perParent: true
            }
        ],
        fields: [
            {
                id: "pbKinds",
                label: "During the bonus months I am…",
                type: "multiselect",
                required: true,
                options: [
                    ...workKinds,
                    {
                        value: "none",
                        label: "Not working (rules out the bonus!)",
                        de: "keine Erwerbstätigkeit"
                    }
                ]
            },
            {
                id: "pbSince",
                label: "Working from/since",
                type: "date",
                when: {
                    f: "P.pbKinds",
                    includes: "working"
                }
            },
            {
                id: "pbHours",
                label: "Weekly hours (24–32)",
                type: "number",
                when: {
                    f: "P.pbKinds",
                    includes: "working"
                }
            },
            {
                id: "pbVacationDays",
                label: "Days of leave",
                type: "number",
                when: {
                    f: "P.pbKinds",
                    includes: "vacation"
                }
            },
            {
                id: "pbVacationFrom",
                label: "Leave from",
                type: "date",
                when: {
                    f: "P.pbKinds",
                    includes: "vacation"
                }
            },
            {
                id: "pbVacationTo",
                label: "Leave until",
                type: "date",
                when: {
                    f: "P.pbKinds",
                    includes: "vacation"
                }
            },
            {
                id: "pbChildmindingCount",
                label: "Number of children minded",
                type: "number",
                when: {
                    f: "P.pbKinds",
                    includes: "childminding"
                }
            },
            {
                id: "benefitsPb",
                label: "Income-replacement benefits during the bonus months?",
                de: "Feld 16",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "benefitsPbText",
                label: "Which benefits?",
                type: "text",
                when: {
                    f: "P.benefitsPb",
                    eq: "yes"
                }
            }
        ]
    },
    {
        id: "annexAfter",
        section: "Anlage C/D/E",
        title: "Income declaration – income after the birth",
        de: "Einkommen nach der Geburt des Kindes",
        scope: "parent",
        when: isAnnex([
            "employed",
            "self",
            "mixed"
        ]),
        whenText: "Only needed when you submit an income declaration (Anlage).",
        description: "Questions not answered with 'Yes' count as 'No'. Note that income can arise without working (e.g. continued use of a company car). Income during Elterngeld is first estimated; Elterngeld is granted provisionally and settled afterwards – this can lead to repayments.",
        ragQuery: "Einkommen im Bezugszeitraum vorläufige Gewährung Endabrechnung § 8 BEEG Dienstwagen Sachbezüge",
        sources: [
            SRC.info,
            {
                title: "BEEG § 8 Auskunftspflicht, vorläufige Zahlung",
                url: "https://www.gesetze-im-internet.de/beeg/__8.html",
                kind: "law"
            }
        ],
        pdfPages: [
            12,
            14,
            15,
            19,
            20
        ],
        docs: [
            {
                id: "replacement_proof",
                label: "Proof of benefits received after the birth (field E/F)",
                perParent: true,
                when: {
                    f: "P.eKinds",
                    truthy: true
                }
            }
        ],
        fields: [
            {
                id: "afterEmployed",
                label: "Employment income (incl. mini/midi job) during Elterngeld months?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "afterSelf",
                label: "Self-employed income during Elterngeld months?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "afterTrade",
                label: "Business (Gewerbe) income?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "afterAgri",
                label: "Agriculture/forestry income?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "afterOther",
                label: "Other benefits/receipts (e.g. unemployment benefit, sick pay)?",
                type: "select",
                options: yesNo,
                defaultValue: "no"
            },
            {
                id: "d1From",
                label: "Part-time work period 1 – from",
                type: "date",
                when: {
                    f: "P.afterEmployed",
                    eq: "yes"
                }
            },
            {
                id: "d1To",
                label: "Period 1 – until",
                type: "date",
                when: {
                    f: "P.afterEmployed",
                    eq: "yes"
                }
            },
            {
                id: "d1Amount",
                label: "Period 1 – average monthly gross (€)",
                type: "number",
                when: {
                    f: "P.afterEmployed",
                    eq: "yes"
                }
            },
            {
                id: "d1Hours",
                label: "Period 1 – weekly hours",
                type: "number",
                when: {
                    f: "P.afterEmployed",
                    eq: "yes"
                }
            },
            {
                id: "dInKind",
                label: "Ongoing benefits in kind without work (e.g. company car)?",
                type: "select",
                options: yesNo,
                defaultValue: "no",
                when: {
                    f: "P.afterEmployed",
                    eq: "yes"
                }
            },
            {
                id: "dOtherPay",
                label: "Other remuneration (commission, sabbatical, family time)?",
                type: "select",
                options: yesNo,
                defaultValue: "no",
                when: {
                    f: "P.afterEmployed",
                    eq: "yes"
                }
            },
            {
                id: "eKinds",
                label: "Which benefits?",
                type: "multiselect",
                options: benefitKinds,
                when: {
                    f: "P.afterOther",
                    eq: "yes"
                }
            },
            {
                id: "eOtherText",
                label: "Type of pension/other benefit",
                type: "text",
                when: {
                    f: "P.eKinds",
                    includes: "other"
                }
            },
            {
                id: "eFrom",
                label: "Benefit from",
                type: "date",
                when: {
                    f: "P.afterOther",
                    eq: "yes"
                }
            },
            {
                id: "eTo",
                label: "Benefit until",
                type: "date",
                when: {
                    f: "P.afterOther",
                    eq: "yes"
                }
            },
            {
                id: "gHoursBefore",
                label: "Self-employed: regular weekly hours before the birth",
                type: "number",
                when: {
                    all: [
                        isAnnex([
                            "self",
                            "mixed"
                        ]),
                        {
                            f: "P.afterSelf",
                            eq: "yes"
                        }
                    ]
                }
            },
            {
                id: "gHoursNow",
                label: "Self-employed: regular weekly hours now",
                type: "number",
                when: {
                    all: [
                        isAnnex([
                            "self",
                            "mixed"
                        ]),
                        {
                            f: "P.afterSelf",
                            eq: "yes"
                        }
                    ]
                }
            },
            {
                id: "gProfitFrom",
                label: "Self-employed: expected profit period from",
                type: "date",
                when: {
                    all: [
                        isAnnex([
                            "self",
                            "mixed"
                        ]),
                        {
                            f: "P.afterSelf",
                            eq: "yes"
                        }
                    ]
                }
            },
            {
                id: "gProfitTo",
                label: "Expected profit period until",
                type: "date",
                when: {
                    all: [
                        isAnnex([
                            "self",
                            "mixed"
                        ]),
                        {
                            f: "P.afterSelf",
                            eq: "yes"
                        }
                    ]
                }
            },
            {
                id: "gProfitAmount",
                label: "Expected profit in this period (€)",
                type: "number",
                when: {
                    all: [
                        isAnnex([
                            "self",
                            "mixed"
                        ]),
                        {
                            f: "P.afterSelf",
                            eq: "yes"
                        }
                    ]
                }
            }
        ]
    },
    {
        id: "bank",
        section: "17",
        title: "Bank details",
        de: "Bankverbindung",
        scope: "parent",
        description: "The account Elterngeld is paid into. You must be authorised to dispose of it.",
        ragQuery: "Bankverbindung Elterngeld Auszahlung Konto",
        sources: [
            SRC.form
        ],
        pdfPages: [
            6
        ],
        fields: [
            {
                id: "bankName",
                label: "Name of bank",
                de: "Name Geldinstitut",
                type: "text",
                required: true
            },
            {
                id: "iban",
                label: "IBAN",
                type: "iban",
                required: true
            },
            {
                id: "bic",
                label: "BIC/SWIFT (optional for German IBANs)",
                type: "text"
            },
            {
                id: "accountHolder",
                label: "Account holder, if not you",
                de: "Kontoinhaber, wenn nicht identisch",
                type: "text"
            }
        ]
    },
    {
        id: "declaration",
        section: "18",
        title: "Final declaration and signature",
        de: "Abschließende Erklärung",
        scope: "parent",
        description: "You confirm that the information is correct and that you will report changes (e.g. different months, starting work, moving). Both parents must sign every application (unless you have sole custody). ElternPilot prints place and date – you sign by hand.",
        ragQuery: "Mitteilungspflichten Änderungen Unterschrift beider Elternteile Antrag",
        sources: [
            SRC.form,
            SRC.info
        ],
        pdfPages: [
            7
        ],
        docs: [
            {
                id: "signatures",
                label: "Sign the printed application – both parents sign each application",
                perParent: true
            }
        ],
        fields: [
            {
                id: "signPlace",
                label: "Place of signing",
                de: "Ort",
                type: "text",
                required: true
            },
            {
                id: "signDate",
                label: "Date of signing",
                de: "Datum",
                type: "date",
                required: true
            },
            {
                id: "consentEmployer",
                label: "May the office request further information from your employer?",
                type: "select",
                options: yesNo,
                defaultValue: "yes",
                help: "If 'No', the sentence is struck through on the form."
            }
        ]
    },
    {
        id: "review",
        section: "✓",
        title: "Review & generate PDFs",
        de: "Prüfung und Ausdruck",
        scope: "shared",
        ns: "review",
        custom: "review",
        description: "ElternPilot checks your answers for consistency (rules engine + AI review), shows the document checklist and the payment deadline, and generates one filled PDF per applying parent.",
        ragQuery: "Checkliste Unterlagen Elterngeldantrag vollständig häufige Fehler",
        sources: [
            SRC.form
        ],
        fields: []
    }
];
const STEP_BY_ID = Object.fromEntries(STEPS.map((s)=>[
        s.id,
        s
    ]));
}),
];

//# sourceMappingURL=_1-yn3hfx9fml4._.js.map