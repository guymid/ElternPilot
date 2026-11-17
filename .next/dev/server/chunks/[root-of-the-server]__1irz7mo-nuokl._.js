module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/app/api/state/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/user.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$sample$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/sample.ts [app-route] (ecmascript)");
;
;
;
async function GET() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["connection"])();
    return Response.json(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readState"])());
}
async function PUT(req) {
    const body = await req.json();
    if (body.answers) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setAnswers"])(body.answers);
    if (body.currentStep !== undefined) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updateState"])((s)=>void (s.currentStep = body.currentStep));
    return Response.json(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readState"])());
}
async function POST(req) {
    const { action } = await req.json();
    if (action === "reset") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resetAll"])();
    else if (action === "demo") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updateState"])((s)=>void (s.answers = structuredClone(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$sample$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SAMPLE_ANSWERS"])));
    else if (action === "clearChat") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updateState"])((s)=>void (s.chat = []));
    else return Response.json({
        error: "unknown action"
    }, {
        status: 400
    });
    return Response.json(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readState"])());
}
}),
"[project]/lib/config.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LIMITS",
    ()=>LIMITS,
    "MODELS",
    ()=>MODELS,
    "OPENROUTER_BASE",
    ()=>OPENROUTER_BASE,
    "PATHS",
    ()=>PATHS,
    "apiKey",
    ()=>apiKey
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
const MODELS = {
    agent: process.env.ELTERNPILOT_AGENT_MODEL ?? "anthropic/claude-haiku-5.5",
    cheap: process.env.ELTERNPILOT_CHEAP_MODEL ?? "anthropic/claude-haiku-5.5",
    vision: process.env.ELTERNPILOT_VISION_MODEL ?? "anthropic/claude-haiku-5.5",
    embedding: process.env.ELTERNPILOT_EMBED_MODEL ?? "baai/bge-m3"
};
const OPENROUTER_BASE = "https://openrouter.ai/api/v1";
function apiKey() {
    const k = process.env.OPENROUTER_API_KEY;
    if (!k) throw new Error("OPENROUTER_API_KEY is not set (.env.local)");
    return k;
}
const PATHS = {
    publicIndexDir: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "rag", "public"),
    agentIndexDir: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "rag", "public", "agent-added"),
    rawDir: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "rag", "public", "raw"),
    dataDir: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), ".data")
};
const LIMITS = {
    maxToolRounds: 8,
    maxOutputTokens: 1200,
    webSearchMaxResults: 3
};
}),
"[project]/lib/form/sample.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Fictional sample data used for tests and the "Load demo family" button. Not a real person.
__turbopack_context__.s([
    "SAMPLE_ANSWERS",
    ()=>SAMPLE_ANSWERS
]);
const months = (spec)=>{
    const arr = Array(33).fill("");
    for (const [k, s, e] of spec)for(let i = s; i <= e; i++)arr[i] = k;
    return arr;
};
const SAMPLE_ANSWERS = {
    "setup.nameA": "Anna",
    "setup.nameB": "Ben",
    "setup.applicants": "both",
    "setup.birthParent": "A",
    "child.lastName": "Muster",
    "child.firstNames": "Lena Marie",
    "child.birthDate": "2026-09-14",
    "child.birthPlace": "Frankfurt am Main",
    "child.multiple": "no",
    "child.premature": "no",
    "child.disability": "no",
    "child.address": "Beispielstraße 12, 60311 Frankfurt am Main",
    "household.hasSiblings": "yes",
    "household.siblings": [
        {
            name: "Muster, Paul",
            birthDate: "2024-05-02",
            disabilityDegree: ""
        }
    ],
    "household.siblingRelation": "biological",
    "household.incomeLimit": "sure_no",
    "household.maternity": [
        "statutory",
        "employer_supplement"
    ],
    "A.gender": "female",
    "A.lastName": "Muster",
    "A.firstNames": "Anna",
    "A.birthDate": "1991-03-08",
    "A.taxId": "12345678901",
    "A.street": "Beispielstraße 12",
    "A.postcodeCity": "60311 Frankfurt am Main",
    "A.nationality": "other",
    "A.nationalityOther": "britisch",
    "A.maritalStatus": "married",
    "A.maritalSince": "2022-06-18",
    "A.childrenInHousehold": "2",
    "A.occupationType": "job",
    "A.occupation": "Software-Entwicklerin",
    "A.contact": "anna@example.org",
    "A.insurance": "statutory",
    "A.insuranceType": "mandatory",
    "A.insurer": "Beispiel-BKK, Frankfurt",
    "A.insuranceNumber": "A123456789",
    "A.incomeBefore": "employed",
    "A.netIncomeMonthly": 2600,
    "A.shift": [
        "a_child",
        "e"
    ],
    "A.employmentKinds": [
        "full"
    ],
    "A.workAfterAny": "no",
    "A.bankName": "Beispielbank",
    "A.iban": "DE89 3704 0044 0532 0130 00",
    "A.signPlace": "Frankfurt am Main",
    "A.signDate": "2026-10-20",
    "A.incomeReduced": "yes",
    "B.gender": "male",
    "B.lastName": "Muster",
    "B.firstNames": "Ben",
    "B.birthDate": "1989-11-23",
    "B.taxId": "98765432109",
    "B.street": "Beispielstraße 12",
    "B.postcodeCity": "60311 Frankfurt am Main",
    "B.nationality": "german",
    "B.maritalStatus": "married",
    "B.childrenInHousehold": "2",
    "B.occupationType": "job",
    "B.occupation": "Ingenieur",
    "B.insurance": "private",
    "B.incomeBefore": "mixed",
    "B.netIncomeMonthly": 3100,
    "B.gTypes": [
        "self"
    ],
    "B.gSelfKind": "Freiberuflicher Übersetzer",
    "B.gYear": "2025",
    "B.employmentKinds": [
        "full"
    ],
    "B.workAfterAny": "yes",
    "B.workAfterKinds": [
        "working"
    ],
    "B.workAfterSince": "2027-11-14",
    "B.workAfterHours": 28,
    "B.netIncomeAfter": 1900,
    "B.pbKinds": [
        "working"
    ],
    "B.pbSince": "2027-11-14",
    "B.pbHours": 28,
    "B.afterEmployed": "yes",
    "B.d1From": "2027-11-14",
    "B.d1To": "2028-03-13",
    "B.d1Amount": 3200,
    "B.d1Hours": 28,
    "B.bankName": "Beispielbank",
    "B.iban": "DE89370400440532013000",
    "B.signPlace": "Frankfurt am Main",
    "B.signDate": "2026-10-20",
    "B.consentEmployer": "no",
    "A.pbKinds": [
        "working"
    ],
    "A.pbSince": "2027-11-14",
    "A.pbHours": 25,
    "plan.months": {
        A: months([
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
        ]),
        B: months([
            [
                "BEG",
                2,
                2
            ],
            [
                "BEG",
                13,
                13
            ],
            [
                "PB",
                15,
                18
            ]
        ])
    },
    "plan.hours": {
        A: Object.assign(Array(33).fill(0), {
            15: 25,
            16: 25,
            17: 25,
            18: 25
        }),
        B: Object.assign(Array(33).fill(0), {
            15: 28,
            16: 28,
            17: 28,
            18: 28
        })
    }
};
}),
"[project]/lib/rag/embed.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dot",
    ()=>dot,
    "embed",
    ()=>embed,
    "normalize",
    ()=>normalize
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.ts [app-route] (ecmascript)");
;
async function embed(texts, batchSize = 48) {
    const t0 = Date.now();
    const vectors = [];
    let tokens = 0;
    let cost = 0;
    for(let i = 0; i < texts.length; i += batchSize){
        const batch = texts.slice(i, i + batchSize).map((t)=>t.slice(0, 8000));
        let lastErr;
        for(let attempt = 0; attempt < 3; attempt++){
            try {
                const res = await fetch(`${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OPENROUTER_BASE"]}/embeddings`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["apiKey"])()}`,
                        "Content-Type": "application/json",
                        "X-Title": "ElternPilot"
                    },
                    body: JSON.stringify({
                        model: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MODELS"].embedding,
                        input: batch
                    })
                });
                if (!res.ok) throw new Error(`embeddings ${res.status}: ${(await res.text()).slice(0, 200)}`);
                const json = await res.json();
                const sorted = [
                    ...json.data
                ].sort((a, b)=>a.index - b.index);
                for (const d of sorted)vectors.push(normalize(Float32Array.from(d.embedding)));
                tokens += json.usage?.total_tokens ?? 0;
                cost += json.usage?.cost ?? 0;
                lastErr = undefined;
                break;
            } catch (e) {
                lastErr = e;
                await new Promise((r)=>setTimeout(r, 800 * (attempt + 1)));
            }
        }
        if (lastErr) throw lastErr;
    }
    return {
        vectors,
        tokens,
        cost,
        ms: Date.now() - t0,
        model: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MODELS"].embedding
    };
}
function normalize(v) {
    let n = 0;
    for(let i = 0; i < v.length; i++)n += v[i] * v[i];
    n = Math.sqrt(n) || 1;
    for(let i = 0; i < v.length; i++)v[i] /= n;
    return v;
}
function dot(a, b) {
    let s = 0;
    for(let i = 0; i < a.length; i++)s += a[i] * b[i];
    return s;
}
}),
"[project]/lib/store/user.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UPLOAD_DIR",
    ()=>UPLOAD_DIR,
    "addProposals",
    ()=>addProposals,
    "appendTrace",
    ()=>appendTrace,
    "forget",
    ()=>forget,
    "listMemory",
    ()=>listMemory,
    "newId",
    ()=>newId,
    "readState",
    ()=>readState,
    "readTraces",
    ()=>readTraces,
    "remember",
    ()=>remember,
    "resetAll",
    ()=>resetAll,
    "resolveProposal",
    ()=>resolveProposal,
    "searchMemory",
    ()=>searchMemory,
    "setAnswers",
    ()=>setAnswers,
    "updateState",
    ()=>updateState
]);
// PRIVATE, user-specific storage (gitignored .data/). Kept strictly separate from the public RAG index.
//   .data/state.json   – answers, pending AI proposals, uploads, chat history
//   .data/memory.json  – the user's private "memory" (facts with embeddings → private RAG)
//   .data/uploads/     – uploaded documents
//   .data/traces.jsonl – agent traces (for the Agent Trace tab)
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$embed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/rag/embed.ts [app-route] (ecmascript)");
;
;
;
;
const STATE = ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].dataDir, "state.json");
const MEMORY = ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].dataDir, "memory.json");
const UPLOAD_DIR = ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].dataDir, "uploads");
const TRACES = ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].dataDir, "traces.jsonl");
let lock = Promise.resolve();
function withLock(fn) {
    const next = lock.then(fn, fn);
    lock = next.catch(()=>undefined);
    return next;
}
const empty = ()=>({
        answers: {},
        proposals: [],
        uploads: [],
        chat: [],
        updatedAt: new Date().toISOString()
    });
async function readState() {
    try {
        return {
            ...empty(),
            ...JSON.parse(await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(STATE(), "utf8"))
        };
    } catch  {
        return empty();
    }
}
async function writeState(s) {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].mkdir(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].dataDir, {
        recursive: true
    });
    s.updatedAt = new Date().toISOString();
    const tmp = STATE() + ".tmp";
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(tmp, JSON.stringify(s, null, 1));
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].rename(tmp, STATE());
}
function updateState(fn) {
    return withLock(async ()=>{
        const s = await readState();
        await fn(s);
        await writeState(s);
        return s;
    });
}
async function setAnswers(patch) {
    return updateState((s)=>{
        for (const [k, v] of Object.entries(patch)){
            if (v === undefined || v === null) delete s.answers[k];
            else s.answers[k] = v;
        }
    });
}
const newId = (p)=>`${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
async function addProposals(items) {
    const created = [];
    await updateState((s)=>{
        for (const it of items){
            // replace an older pending proposal for the same field
            s.proposals = s.proposals.filter((p)=>!(p.key === it.key && p.status === "pending"));
            const p = {
                ...it,
                id: newId("prop"),
                status: "pending",
                createdAt: new Date().toISOString()
            };
            s.proposals.push(p);
            created.push(p);
        }
    });
    return created;
}
async function resolveProposal(id, accept) {
    return updateState((s)=>{
        const p = s.proposals.find((x)=>x.id === id);
        if (!p || p.status !== "pending") return;
        p.status = accept ? "accepted" : "rejected";
        if (accept) s.answers[p.key] = p.value;
    });
}
async function resetAll() {
    await withLock(async ()=>{
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].rm(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].dataDir, {
            recursive: true,
            force: true
        });
    });
}
async function readMemory() {
    try {
        return JSON.parse(await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(MEMORY(), "utf8"));
    } catch  {
        return [];
    }
}
async function listMemory() {
    return (await readMemory()).map(({ vector: _v, ...rest })=>rest);
}
async function remember(text, source, parent) {
    const e = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$embed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["embed"])([
        text
    ]);
    return withLock(async ()=>{
        const facts = await readMemory();
        const fact = {
            id: newId("mem"),
            text,
            source,
            parent,
            createdAt: new Date().toISOString(),
            vector: Array.from(e.vectors[0])
        };
        facts.push(fact);
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].mkdir(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].dataDir, {
            recursive: true
        });
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(MEMORY(), JSON.stringify(facts));
        return {
            id: fact.id,
            cost: e.cost
        };
    });
}
async function forget(id) {
    return withLock(async ()=>{
        const facts = (await readMemory()).filter((f)=>f.id !== id);
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(MEMORY(), JSON.stringify(facts));
    });
}
async function searchMemory(query, k = 5) {
    const facts = await readMemory();
    if (!facts.length) return {
        hits: [],
        cost: 0
    };
    const e = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$embed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["embed"])([
        query
    ]);
    const q = e.vectors[0];
    const hits = facts.map((f)=>({
            id: f.id,
            text: f.text,
            source: f.source,
            parent: f.parent,
            score: Math.round((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$embed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["dot"])(q, Float32Array.from(f.vector)) * 1000) / 1000
        })).sort((a, b)=>b.score - a.score).slice(0, k);
    return {
        hits,
        cost: e.cost
    };
}
async function appendTrace(events) {
    if (!events.length) return;
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].mkdir(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].dataDir, {
        recursive: true
    });
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].appendFile(TRACES(), events.map((e)=>JSON.stringify(e)).join("\n") + "\n");
}
async function readTraces(limitRuns = 30) {
    try {
        const lines = (await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(TRACES(), "utf8")).trim().split("\n").filter(Boolean);
        const events = lines.map((l)=>JSON.parse(l));
        const runIds = [
            ...new Set(events.map((e)=>e.runId))
        ].slice(-limitRuns);
        return events.filter((e)=>runIds.includes(e.runId));
    } catch  {
        return [];
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1irz7mo-nuokl._.js.map