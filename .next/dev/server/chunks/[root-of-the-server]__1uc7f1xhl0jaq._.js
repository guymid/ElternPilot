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
"[project]/app/api/pdf/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pdf$2f$fill$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pdf/fill.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/user.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-route] (ecmascript)");
;
;
;
async function GET(req) {
    const sp = new URL(req.url).searchParams;
    const parent = sp.get("parent") === "B" ? "B" : "A";
    const { answers } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readState"])();
    const r = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pdf$2f$fill$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fillApplication"])(answers, parent);
    if (sp.get("info")) return Response.json({
        pages: r.pages,
        filled: r.filled,
        manual: r.manual
    });
    const name = `Elterngeldantrag_${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parentName"])(answers, parent).replace(/[^\p{L}\d]+/gu, "_")}.pdf`;
    return new Response(new Uint8Array(r.bytes), {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `${sp.get("download") ? "attachment" : "inline"}; filename="${name}"`,
            "Cache-Control": "no-store"
        }
    });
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
"[project]/lib/form/autofill.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-route] (ecmascript)");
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
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEmpty"])(v)) return "–";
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
        const n = (a)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parentName"])(a, p);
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
    for (const inst of (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildSteps"])(a)){
        if (!inst.visible) continue;
        for (const f of inst.step.fields)if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isFieldVisible"])(inst.step, f, a, inst.parent)) keys.add((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fieldKey"])(inst.step, f, inst.parent));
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
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEmpty"])(v)) continue;
        const def = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["findField"])(r.target);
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
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEmpty"])(cur)) list.push({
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
            if (m || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isEmpty"])(cur) || !list.length) continue;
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
"[project]/lib/form/engine.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/planner.ts [app-route] (ecmascript)");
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
        const months = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planMonths"])(a)[p];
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
    for (const s of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STEPS"])for (const f of s.fields)if (f.defaultValue !== undefined) {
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
    for (const s of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STEPS"])for (const f of s.fields)if (f.id === id) return f.label;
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
    for (const step of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STEPS"]){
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
                    const pm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planMonths"])(a);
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
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STEP_BY_ID"][id];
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
    for (const s of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STEPS"]){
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
"[project]/lib/form/planner.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/form/schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/pdf/fieldmap.json.[json].cjs [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"source\":\"rag/forms/antrag-elterngeld-hessen-2025.pdf\",\"pageHeight\":842,\"items\":[{\"p\":1,\"k\":\"text\",\"v\":\"child.lastFirst\",\"x\":145,\"y\":240,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"child.multipleCount\",\"x\":225.4,\"y\":263.1,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"child.multipleNames\",\"x\":392.8,\"y\":263.1,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"child.birthDate\",\"x\":145,\"y\":286,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"child.birthPlace\",\"x\":315.5,\"y\":284.8,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"child.adoptionDate\",\"x\":392.1,\"y\":306.4,\"size\":9},{\"p\":1,\"k\":\"check\",\"v\":\"c.premature.no\",\"cx\":145.8,\"cy\":352.9,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.premature.yes\",\"cx\":187.9,\"cy\":352.9,\"w\":7.2},{\"p\":1,\"k\":\"text\",\"v\":\"child.dueDate\",\"x\":389.4,\"y\":354.2,\"size\":9},{\"p\":1,\"k\":\"check\",\"v\":\"c.disability.no\",\"cx\":145.8,\"cy\":385.3,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.disability.yes\",\"cx\":202.0,\"cy\":385.3,\"w\":7.2},{\"p\":1,\"k\":\"text\",\"v\":\"child.address\",\"x\":145,\"y\":426,\"size\":8.5},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.gender.female\",\"cx\":198.9,\"cy\":471.0,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.gender.male\",\"cx\":249.4,\"cy\":471.0,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.gender.diverse\",\"cx\":304.1,\"cy\":471.0,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.gender.none\",\"cx\":346.7,\"cy\":471.0,\"w\":7.2},{\"p\":1,\"k\":\"text\",\"v\":\"P.title\",\"x\":169.4,\"y\":488.3,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"P.lastName\",\"x\":145,\"y\":517,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"P.firstNames\",\"x\":286.0,\"y\":519.5,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"P.birthDate\",\"x\":145,\"y\":551,\"size\":9},{\"p\":1,\"k\":\"cells\",\"v\":\"P.taxId\",\"y\":552,\"centers\":[293.2,314.0,355.6,376.5,397.2,438.9,459.7,480.5,522.1,543.0,563.8]},{\"p\":1,\"k\":\"text\",\"v\":\"P.street\",\"x\":145,\"y\":576,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"P.postcodeCity\",\"x\":145,\"y\":602,\"size\":9},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.nat.german\",\"cx\":240.5,\"cy\":614.7,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.nat.other\",\"cx\":295.8,\"cy\":614.7,\"w\":7.2},{\"p\":1,\"k\":\"text\",\"v\":\"P.nationalityOther\",\"x\":338.7,\"y\":616.9,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"P.maritalSince\",\"x\":225.6,\"y\":676.2,\"size\":9},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.marital.single_parent\",\"cx\":145.8,\"cy\":685.5,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.marital.single\",\"cx\":236.8,\"cy\":685.5,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.marital.cohabiting\",\"cx\":307.7,\"cy\":685.5,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.marital.married\",\"cx\":145.8,\"cy\":696.8,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.marital.divorced\",\"cx\":236.8,\"cy\":696.8,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.marital.separated\",\"cx\":307.7,\"cy\":696.8,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.marital.widowed\",\"cx\":445.8,\"cy\":696.8,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.marital.partnership\",\"cx\":145.8,\"cy\":708.0,\"w\":7.2},{\"p\":1,\"k\":\"text\",\"v\":\"P.childrenInHousehold\",\"x\":355.3,\"y\":730.2,\"size\":9},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.occ.homemaker\",\"cx\":145.8,\"cy\":757.7,\"w\":7.2},{\"p\":1,\"k\":\"check\",\"v\":\"c.P.occ.job\",\"cx\":291.8,\"cy\":757.7,\"w\":7.2},{\"p\":1,\"k\":\"text\",\"v\":\"P.occupation\",\"x\":328.4,\"y\":760.0,\"size\":9},{\"p\":1,\"k\":\"text\",\"v\":\"P.contact\",\"x\":226.8,\"y\":776.4,\"size\":9},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.rel.biological\",\"cx\":145.8,\"cy\":49.3,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.rel.adoption_care\",\"cx\":145.8,\"cy\":65.1,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.rel.other\",\"cx\":145.8,\"cy\":81.0,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.rel.non_custodial\",\"cx\":145.8,\"cy\":119.9,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.care.from_birth\",\"cx\":145.8,\"cy\":171.8,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.care.deviating\",\"cx\":145.8,\"cy\":187.6,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"P.careFrom\",\"x\":223.2,\"y\":188.8,\"size\":8},{\"p\":2,\"k\":\"text\",\"v\":\"P.careTo\",\"x\":290.9,\"y\":188.8,\"size\":8},{\"p\":2,\"k\":\"text\",\"v\":\"P.careReason\",\"x\":211.8,\"y\":204.6,\"size\":9},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.care.not_in_household\",\"cx\":145.8,\"cy\":219.2,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.gender.female\",\"cx\":198.9,\"cy\":259.9,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.gender.male\",\"cx\":249.4,\"cy\":259.9,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.gender.diverse\",\"cx\":304.1,\"cy\":259.9,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.gender.none\",\"cx\":352.4,\"cy\":259.9,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"O.title\",\"x\":169.4,\"y\":275.8,\"size\":9},{\"p\":2,\"k\":\"text\",\"v\":\"O.lastName\",\"x\":145,\"y\":314,\"size\":9},{\"p\":2,\"k\":\"text\",\"v\":\"O.firstNames\",\"x\":297.3,\"y\":321.8,\"size\":9},{\"p\":2,\"k\":\"text\",\"v\":\"O.birthDate\",\"x\":224.8,\"y\":336.1,\"size\":9},{\"p\":2,\"k\":\"text\",\"v\":\"O.street\",\"x\":246.4,\"y\":355.9,\"size\":9},{\"p\":2,\"k\":\"text\",\"v\":\"O.postcodeCity\",\"x\":215.0,\"y\":380.5,\"size\":9},{\"p\":2,\"k\":\"text\",\"v\":\"O.nationalityText\",\"x\":142.2,\"y\":418.6,\"size\":9},{\"p\":2,\"k\":\"text\",\"v\":\"O.maritalText\",\"x\":290.1,\"y\":418.6,\"size\":8},{\"p\":2,\"k\":\"text\",\"v\":\"O.occupation\",\"x\":385.2,\"y\":418.6,\"size\":8},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.res.since_birth\",\"cx\":145.8,\"cy\":470.2,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.res.since\",\"cx\":145.8,\"cy\":479.9,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"P.residenceSince\",\"x\":241.5,\"y\":481.2,\"size\":8},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.foreignEmployment\",\"cx\":145.8,\"cy\":502.4,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.abroad.domestic\",\"cx\":145.8,\"cy\":529.7,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"P.abroadSinceDomestic\",\"x\":238.3,\"y\":531.0,\"size\":8},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.abroad.temporary\",\"cx\":145.8,\"cy\":566.2,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"P.abroadSinceTemp\",\"x\":236.3,\"y\":567.5,\"size\":7.5},{\"p\":2,\"k\":\"text\",\"v\":\"P.abroadUntil\",\"x\":304.1,\"y\":567.5,\"size\":7.5},{\"p\":2,\"k\":\"text\",\"v\":\"P.abroadCountryReason\",\"x\":226.9,\"y\":592.8,\"size\":7.5},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.eu\",\"cx\":145.8,\"cy\":612.0,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"P.euInstitutionName\",\"x\":182.3,\"y\":613.3,\"size\":8},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.nato\",\"cx\":145.8,\"cy\":644.0,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.res.since_birth\",\"cx\":363.3,\"cy\":470.2,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.res.since\",\"cx\":363.3,\"cy\":479.9,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"O.residenceSince\",\"x\":459.0,\"y\":481.2,\"size\":8},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.foreignEmployment\",\"cx\":363.3,\"cy\":502.4,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.abroad.domestic\",\"cx\":363.3,\"cy\":535.0,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"O.abroadSinceDomestic\",\"x\":454.8,\"y\":536.3,\"size\":7.5},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.abroad.temporary\",\"cx\":363.3,\"cy\":561.8,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"O.abroadSinceTemp\",\"x\":453.8,\"y\":563.0,\"size\":7.5},{\"p\":2,\"k\":\"text\",\"v\":\"O.abroadUntil\",\"x\":516.5,\"y\":563.0,\"size\":7.5},{\"p\":2,\"k\":\"text\",\"v\":\"O.abroadCountryReason\",\"x\":444.4,\"y\":589.6,\"size\":7.5},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.eu\",\"cx\":363.3,\"cy\":612.0,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"O.euInstitutionName\",\"x\":399.8,\"y\":613.3,\"size\":8},{\"p\":2,\"k\":\"check\",\"v\":\"c.O.nato\",\"cx\":363.3,\"cy\":644.0,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.ins.statutory\",\"cx\":145.8,\"cy\":699.0,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.ins.mandatory\",\"cx\":276.5,\"cy\":699.0,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.ins.voluntary\",\"cx\":373.4,\"cy\":699.0,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.ins.family\",\"cx\":276.3,\"cy\":708.7,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"P.insurer\",\"x\":146,\"y\":730,\"size\":9},{\"p\":2,\"k\":\"text\",\"v\":\"P.insuranceNumber\",\"x\":146,\"y\":749,\"size\":9},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.ins.free_healthcare\",\"cx\":145.8,\"cy\":766.5,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.ins.private\",\"cx\":145.8,\"cy\":778.6,\"w\":7.2},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.ins.foreign\",\"cx\":145.8,\"cy\":790.7,\"w\":7.2},{\"p\":2,\"k\":\"text\",\"v\":\"P.insuranceCountry\",\"x\":399.5,\"y\":792.0,\"size\":9},{\"p\":2,\"k\":\"check\",\"v\":\"c.P.ins.none\",\"cx\":145.8,\"cy\":803.0,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.mat.private_sick\",\"cx\":145.8,\"cy\":60.3,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.mat.none\",\"cx\":145.8,\"cy\":74.1,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.mat.statutory\",\"cx\":145.8,\"cy\":97.6,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.mat.employer_supplement\",\"cx\":145.8,\"cy\":114.6,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.mat.civil_servant\",\"cx\":145.8,\"cy\":142.6,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.mat.foreign\",\"cx\":145.8,\"cy\":179.0,\"w\":7.2},{\"p\":3,\"k\":\"text\",\"v\":\"sib.0.name\",\"x\":146,\"y\":281,\"size\":8},{\"p\":3,\"k\":\"text\",\"v\":\"sib.0.dob\",\"x\":322,\"y\":281,\"size\":8},{\"p\":3,\"k\":\"text\",\"v\":\"sib.0.gdb\",\"x\":463,\"y\":281,\"size\":8},{\"p\":3,\"k\":\"text\",\"v\":\"sib.1.name\",\"x\":146,\"y\":294,\"size\":8},{\"p\":3,\"k\":\"text\",\"v\":\"sib.1.dob\",\"x\":322,\"y\":294,\"size\":8},{\"p\":3,\"k\":\"text\",\"v\":\"sib.1.gdb\",\"x\":463,\"y\":294,\"size\":8},{\"p\":3,\"k\":\"text\",\"v\":\"sib.2.name\",\"x\":146,\"y\":307,\"size\":8},{\"p\":3,\"k\":\"text\",\"v\":\"sib.2.dob\",\"x\":322,\"y\":307,\"size\":8},{\"p\":3,\"k\":\"text\",\"v\":\"sib.2.gdb\",\"x\":463,\"y\":307,\"size\":8},{\"p\":3,\"k\":\"check\",\"v\":\"c.sibrel.biological\",\"cx\":145.8,\"cy\":337.3,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.sibrel.other\",\"cx\":192.0,\"cy\":337.3,\"w\":7.2},{\"p\":3,\"k\":\"text\",\"v\":\"household.siblingRelationOther\",\"x\":274.9,\"y\":338.6,\"size\":9},{\"p\":3,\"k\":\"check\",\"v\":\"c.limit.sure_no\",\"cx\":145.8,\"cy\":412.1,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.limit.probably_no\",\"cx\":145.8,\"cy\":425.4,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.limit.sure_yes\",\"cx\":145.8,\"cy\":443.7,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.limit.maybe_yes\",\"cx\":145.8,\"cy\":457.1,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.pre.multiple\",\"cx\":145.8,\"cy\":738.7,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.pre.premature\",\"cx\":145.8,\"cy\":750.9,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.pre.disability\",\"cx\":145.8,\"cy\":776.7,\"w\":7.2},{\"p\":3,\"k\":\"check\",\"v\":\"c.pre.sibling\",\"cx\":145.8,\"cy\":788.8,\"w\":7.2},{\"p\":4,\"k\":\"check\",\"v\":\"c.weeks.6\",\"cx\":258.7,\"cy\":129.2,\"w\":7.1},{\"p\":4,\"k\":\"check\",\"v\":\"c.weeks.8\",\"cx\":311.2,\"cy\":129.2,\"w\":7.1},{\"p\":4,\"k\":\"check\",\"v\":\"c.weeks.12\",\"cx\":363.6,\"cy\":129.2,\"w\":7.1},{\"p\":4,\"k\":\"check\",\"v\":\"c.weeks.16\",\"cx\":421.2,\"cy\":129.2,\"w\":7.1},{\"p\":4,\"k\":\"check\",\"v\":\"c.evidence.doctor\",\"cx\":145.8,\"cy\":166.6,\"w\":7.1},{\"p\":4,\"k\":\"check\",\"v\":\"c.evidence.midwife\",\"cx\":145.8,\"cy\":177.2,\"w\":7.1},{\"p\":4,\"k\":\"check\",\"v\":\"c.beg.all12\",\"cx\":359.0,\"cy\":347.5,\"w\":7.2},{\"p\":4,\"k\":\"check\",\"v\":\"c.beg.min\",\"cx\":145.8,\"cy\":362.1,\"w\":7.2},{\"p\":4,\"k\":\"check\",\"v\":\"c.beg.other\",\"cx\":358.7,\"cy\":362.1,\"w\":7.2},{\"p\":4,\"k\":\"check\",\"v\":\"c.beg.income\",\"cx\":145.8,\"cy\":395.3,\"w\":7.2},{\"p\":4,\"k\":\"text\",\"v\":\"beg.0.from\",\"x\":372.6,\"y\":375.1,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"beg.0.to\",\"x\":488.0,\"y\":375.1,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"beg.1.from\",\"x\":372.2,\"y\":386.8,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"beg.1.to\",\"x\":487.6,\"y\":386.8,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"egp.0.from\",\"x\":366.1,\"y\":461.0,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"egp.0.to\",\"x\":481.4,\"y\":461.0,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"egp.1.from\",\"x\":366.6,\"y\":472.8,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"egp.1.to\",\"x\":481.9,\"y\":472.8,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"egp.2.from\",\"x\":366.2,\"y\":484.5,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"egp.2.to\",\"x\":481.5,\"y\":484.5,\"size\":9},{\"p\":4,\"k\":\"check\",\"v\":\"c.egp.min\",\"cx\":145.8,\"cy\":483.3,\"w\":7.2},{\"p\":4,\"k\":\"check\",\"v\":\"c.egp.income\",\"cx\":145.8,\"cy\":509.6,\"w\":7.2},{\"p\":4,\"k\":\"text\",\"v\":\"pb.from\",\"x\":156.5,\"y\":575.1,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"pb.to\",\"x\":273.6,\"y\":575.1,\"size\":9},{\"p\":4,\"k\":\"check\",\"v\":\"c.single.13\",\"cx\":145.8,\"cy\":730.6,\"w\":7.2},{\"p\":4,\"k\":\"check\",\"v\":\"c.single.14\",\"cx\":145.8,\"cy\":745.3,\"w\":7.2},{\"p\":4,\"k\":\"check\",\"v\":\"c.single.egp\",\"cx\":145.8,\"cy\":770.6,\"w\":7.2},{\"p\":4,\"k\":\"text\",\"v\":\"single.egp.from\",\"x\":245.0,\"y\":782.5,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"single.egp.to\",\"x\":302.7,\"y\":782.5,\"size\":9},{\"p\":4,\"k\":\"check\",\"v\":\"c.single.pb\",\"cx\":145.8,\"cy\":795.4,\"w\":7.2},{\"p\":4,\"k\":\"text\",\"v\":\"single.pb.from\",\"x\":245.0,\"y\":806.4,\"size\":9},{\"p\":4,\"k\":\"text\",\"v\":\"single.pb.to\",\"x\":302.7,\"y\":806.4,\"size\":9},{\"p\":5,\"k\":\"check\",\"v\":\"c.P.inc.none\",\"cx\":145.8,\"cy\":96.1,\"w\":7.2},{\"p\":5,\"k\":\"check\",\"v\":\"c.P.inc.yes\",\"cx\":145.8,\"cy\":309.6,\"w\":7.2},{\"p\":5,\"k\":\"check\",\"v\":\"c.P.inc.employed\",\"cx\":157.1,\"cy\":334.2,\"w\":7.2},{\"p\":5,\"k\":\"check\",\"v\":\"c.P.inc.self\",\"cx\":157.1,\"cy\":345.4,\"w\":7.2},{\"p\":5,\"k\":\"check\",\"v\":\"c.P.inc.mixed\",\"cx\":157.1,\"cy\":356.7,\"w\":7.2},{\"p\":5,\"k\":\"check\",\"v\":\"c.P.under35\",\"cx\":145.2,\"cy\":517.6,\"w\":7.2},{\"p\":5,\"k\":\"check\",\"v\":\"c.P.pv.tax_free\",\"cx\":145.8,\"cy\":786.7,\"w\":7.2},{\"p\":5,\"k\":\"check\",\"v\":\"c.P.pv.taxable\",\"cx\":145.8,\"cy\":801.2,\"w\":7.2},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.ben12.no\",\"cx\":146.2,\"cy\":97.2,\"w\":8.0},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.ben12.yes\",\"cx\":188.3,\"cy\":97.2,\"w\":8.0},{\"p\":6,\"k\":\"text\",\"v\":\"P.benefitsBeforeText\",\"x\":210.4,\"y\":98.8,\"size\":8},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.work.none\",\"cx\":145.8,\"cy\":180.2,\"w\":7.2},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.work.working\",\"cx\":145.8,\"cy\":194.9,\"w\":7.2},{\"p\":6,\"k\":\"text\",\"v\":\"P.workAfterSince\",\"x\":223.2,\"y\":196.1,\"size\":5.5},{\"p\":6,\"k\":\"text\",\"v\":\"P.workAfterHours\",\"x\":268.4,\"y\":196.1,\"size\":8},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.work.training\",\"cx\":145.8,\"cy\":209.4,\"w\":7.2},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.work.volunteer\",\"cx\":145.8,\"cy\":224.0,\"w\":7.2},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.work.vacation\",\"cx\":145.8,\"cy\":238.6,\"w\":7.2},{\"p\":6,\"k\":\"text\",\"v\":\"P.vacationDays\",\"x\":146,\"y\":254,\"size\":8},{\"p\":6,\"k\":\"text\",\"v\":\"P.vacationFrom\",\"x\":224.5,\"y\":254.4,\"size\":8},{\"p\":6,\"k\":\"text\",\"v\":\"P.vacationTo\",\"x\":292.2,\"y\":254.4,\"size\":8},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.work.childminding\",\"cx\":145.8,\"cy\":270.8,\"w\":7.2},{\"p\":6,\"k\":\"text\",\"v\":\"P.childmindingCount\",\"x\":526.0,\"y\":272.1,\"size\":8},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.ben14.no\",\"cx\":146.2,\"cy\":375.0,\"w\":8.0},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.ben14.yes\",\"cx\":188.3,\"cy\":375.0,\"w\":8.0},{\"p\":6,\"k\":\"text\",\"v\":\"P.benefitsDuringText\",\"x\":210.4,\"y\":376.6,\"size\":8},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.pb.working\",\"cx\":145.8,\"cy\":428.5,\"w\":7.2},{\"p\":6,\"k\":\"text\",\"v\":\"P.pbSince\",\"x\":223.2,\"y\":429.8,\"size\":5.5},{\"p\":6,\"k\":\"text\",\"v\":\"P.pbHours\",\"x\":268.4,\"y\":429.8,\"size\":8},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.pb.training\",\"cx\":145.8,\"cy\":443.2,\"w\":7.2},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.pb.volunteer\",\"cx\":145.8,\"cy\":457.7,\"w\":7.2},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.pb.vacation\",\"cx\":145.8,\"cy\":472.4,\"w\":7.2},{\"p\":6,\"k\":\"text\",\"v\":\"P.pbVacationDays\",\"x\":146,\"y\":488,\"size\":8},{\"p\":6,\"k\":\"text\",\"v\":\"P.pbVacationFrom\",\"x\":224.5,\"y\":488.3,\"size\":8},{\"p\":6,\"k\":\"text\",\"v\":\"P.pbVacationTo\",\"x\":292.2,\"y\":488.3,\"size\":8},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.pb.childminding\",\"cx\":145.8,\"cy\":505.2,\"w\":7.2},{\"p\":6,\"k\":\"text\",\"v\":\"P.pbChildmindingCount\",\"x\":394.7,\"y\":506.5,\"size\":8},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.pb.none\",\"cx\":145.8,\"cy\":519.8,\"w\":7.2},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.ben16.no\",\"cx\":146.2,\"cy\":617.7,\"w\":8.0},{\"p\":6,\"k\":\"check\",\"v\":\"c.P.ben16.yes\",\"cx\":188.3,\"cy\":617.7,\"w\":8.0},{\"p\":6,\"k\":\"text\",\"v\":\"P.benefitsPbText\",\"x\":210.4,\"y\":619.3,\"size\":8},{\"p\":6,\"k\":\"text\",\"v\":\"P.bankName\",\"x\":146,\"y\":679,\"size\":9},{\"p\":6,\"k\":\"cells\",\"v\":\"P.iban\",\"y\":700,\"centers\":[146.7,162.7,178.8,194.9,227.2,243.4,259.5,275.6,307.8,324.0,340.0,356.2,388.5,404.6,420.9,437.1,469.3,485.4,501.6,517.7,549.9,566.1]},{\"p\":6,\"k\":\"cells\",\"v\":\"P.bic\",\"y\":720,\"centers\":[146.7,162.7,178.8,194.9,211.1,227.2,243.4,259.5,275.6,291.7,307.8]},{\"p\":6,\"k\":\"text\",\"v\":\"P.accountHolder\",\"x\":37.4,\"y\":751.3,\"size\":9},{\"p\":7,\"k\":\"text\",\"v\":\"P.placeDate\",\"x\":40,\"y\":673,\"size\":9},{\"p\":7,\"k\":\"strike\",\"v\":\"strike.employer\",\"x0\":36,\"x1\":545,\"y\":330},{\"p\":7,\"k\":\"strike\",\"v\":\"strike.employer\",\"x0\":36,\"x1\":576,\"y\":340},{\"p\":9,\"k\":\"text\",\"v\":\"hdr.child\",\"x\":33,\"y\":64,\"size\":8},{\"p\":9,\"k\":\"text\",\"v\":\"hdr.parent\",\"x\":295,\"y\":64,\"size\":8},{\"p\":9,\"k\":\"grid\",\"v\":\"grid\",\"rows\":{\"1\":218.8,\"2\":232.8,\"3\":247.1,\"4\":261.3,\"5\":275.5,\"6\":289.7,\"7\":303.9,\"8\":318.1,\"9\":332.3,\"10\":346.5,\"11\":360.7,\"12\":374.9,\"13\":389.1,\"14\":403.3,\"15\":417.5,\"16\":462.4,\"17\":505.0,\"18\":548.2,\"19\":589.9,\"20\":632.2,\"21\":646.5,\"22\":660.7,\"23\":674.9,\"24\":689.2,\"25\":703.3,\"26\":717.5,\"27\":731.8,\"28\":745.9,\"29\":760.1,\"30\":774.4,\"31\":788.5,\"32\":802.7},\"cols\":{\"BEG\":118.0,\"EGP\":185.4,\"PB\":253.7,\"H\":321.9}},{\"p\":11,\"k\":\"text\",\"v\":\"hdr.parentName\",\"x\":322,\"y\":45,\"size\":8.5},{\"p\":11,\"k\":\"text\",\"v\":\"hdr.child\",\"x\":322,\"y\":72,\"size\":8.5},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.nOnlySalary\",\"cx\":77.3,\"cy\":210.0,\"w\":8.9},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.shift.a_child\",\"cx\":87.0,\"cy\":397.8,\"w\":8.9},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.shift.a_older\",\"cx\":87.0,\"cy\":412.5,\"w\":8.9},{\"p\":11,\"k\":\"text\",\"v\":\"P.shiftOlderNameA\",\"x\":248.9,\"y\":414.4,\"size\":8},{\"p\":11,\"k\":\"text\",\"v\":\"P.shiftOlderDobA\",\"x\":452.1,\"y\":414.4,\"size\":8},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.shift.b\",\"cx\":87.0,\"cy\":463.4,\"w\":8.9},{\"p\":11,\"k\":\"text\",\"v\":\"P.shiftOlderNameB\",\"x\":254.8,\"y\":465.3,\"size\":8},{\"p\":11,\"k\":\"text\",\"v\":\"P.shiftOlderDobB\",\"x\":458.0,\"y\":465.3,\"size\":8},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.shift.c\",\"cx\":85.2,\"cy\":494.9,\"w\":7.2},{\"p\":11,\"k\":\"text\",\"v\":\"P.shiftCDuration\",\"x\":179.6,\"y\":496.2,\"size\":8},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.shift.d_old\",\"cx\":87.0,\"cy\":548.4,\"w\":8.9},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.shift.d_new\",\"cx\":87.0,\"cy\":576.5,\"w\":8.9},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.shift.e\",\"cx\":87.0,\"cy\":614.3,\"w\":8.9},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.shift.f\",\"cx\":87.0,\"cy\":643.5,\"w\":8.9},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.shift.g\",\"cx\":86.1,\"cy\":683.9,\"w\":8.9},{\"p\":11,\"k\":\"check\",\"v\":\"c.P.waive\",\"cx\":74.2,\"cy\":772.7,\"w\":8.9},{\"p\":11,\"k\":\"text\",\"v\":\"P.waiveFact\",\"x\":309.3,\"y\":774.6,\"size\":8},{\"p\":11,\"k\":\"text\",\"v\":\"P.waiveMonths\",\"x\":73,\"y\":797,\"size\":8},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.emp.full\",\"cx\":75.6,\"cy\":70.5,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.emp.part\",\"cx\":198.3,\"cy\":70.5,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.emp.mini\",\"cx\":297.6,\"cy\":70.5,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.emp.training\",\"cx\":75.6,\"cy\":82.9,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.emp.volunteer\",\"cx\":197.6,\"cy\":82.9,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.emp.midi\",\"cx\":298.6,\"cy\":82.9,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.fixed\",\"cx\":75.6,\"cy\":98.9,\"w\":8.9},{\"p\":12,\"k\":\"text\",\"v\":\"P.fixedFrom\",\"x\":245.7,\"y\":100.8,\"size\":8},{\"p\":12,\"k\":\"text\",\"v\":\"P.fixedTo\",\"x\":338.9,\"y\":100.8,\"size\":8},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.after.employed\",\"cx\":288.3,\"cy\":294.1,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.after.self\",\"cx\":288.3,\"cy\":316.8,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.after.trade\",\"cx\":288.3,\"cy\":339.4,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.after.agri\",\"cx\":288.3,\"cy\":362.1,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.after.other\",\"cx\":288.3,\"cy\":387.8,\"w\":8.9},{\"p\":12,\"k\":\"text\",\"v\":\"P.d1From\",\"x\":103.0,\"y\":569.1,\"size\":8},{\"p\":12,\"k\":\"text\",\"v\":\"P.d1To\",\"x\":186.0,\"y\":569.1,\"size\":8},{\"p\":12,\"k\":\"text\",\"v\":\"P.d1Amount\",\"x\":315.1,\"y\":569.1,\"size\":8},{\"p\":12,\"k\":\"text\",\"v\":\"P.d1Hours\",\"x\":396.2,\"y\":569.1,\"size\":8},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.dInKind\",\"cx\":90.0,\"cy\":610.2,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.dOtherPay\",\"cx\":90.0,\"cy\":626.1,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.e.alg1\",\"cx\":75.6,\"cy\":766.4,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.e.buergergeld\",\"cx\":173.5,\"cy\":766.4,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.e.sick\",\"cx\":243.0,\"cy\":766.4,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.e.private_sick\",\"cx\":318.9,\"cy\":766.4,\"w\":8.9},{\"p\":12,\"k\":\"check\",\"v\":\"c.P.e.other\",\"cx\":75.6,\"cy\":782.3,\"w\":8.9},{\"p\":12,\"k\":\"text\",\"v\":\"P.eOtherText\",\"x\":385.8,\"y\":785.2,\"size\":8},{\"p\":12,\"k\":\"text\",\"v\":\"P.eFrom\",\"x\":404.0,\"y\":795.5,\"size\":8},{\"p\":12,\"k\":\"text\",\"v\":\"P.eTo\",\"x\":492.1,\"y\":795.5,\"size\":8},{\"p\":13,\"k\":\"text\",\"v\":\"hdr.parentName\",\"x\":336,\"y\":51,\"size\":8.5},{\"p\":13,\"k\":\"text\",\"v\":\"hdr.child\",\"x\":336,\"y\":84,\"size\":8.5},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.gOnlyProfit\",\"cx\":77.3,\"cy\":218.6,\"w\":8.9},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.g.agri\",\"cx\":77.3,\"cy\":245.3,\"w\":8.9},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.g.trade\",\"cx\":77.3,\"cy\":259.2,\"w\":8.9},{\"p\":13,\"k\":\"text\",\"v\":\"P.gTradeKind\",\"x\":283.2,\"y\":261.2,\"size\":8},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.g.self\",\"cx\":77.3,\"cy\":274.2,\"w\":8.9},{\"p\":13,\"k\":\"text\",\"v\":\"P.gSelfKind\",\"x\":343.0,\"y\":276.1,\"size\":8},{\"p\":13,\"k\":\"text\",\"v\":\"P.gYear\",\"x\":178.7,\"y\":336.7,\"size\":9},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.shift.a_child\",\"cx\":87.0,\"cy\":447.6,\"w\":8.9},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.shift.a_older\",\"cx\":87.0,\"cy\":462.3,\"w\":8.9},{\"p\":13,\"k\":\"text\",\"v\":\"P.shiftOlderNameA\",\"x\":248.9,\"y\":464.3,\"size\":8},{\"p\":13,\"k\":\"text\",\"v\":\"P.shiftOlderDobA\",\"x\":452.1,\"y\":464.3,\"size\":8},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.shift.b\",\"cx\":87.0,\"cy\":513.2,\"w\":8.9},{\"p\":13,\"k\":\"text\",\"v\":\"P.shiftOlderNameB\",\"x\":254.9,\"y\":515.1,\"size\":8},{\"p\":13,\"k\":\"text\",\"v\":\"P.shiftOlderDobB\",\"x\":458.1,\"y\":515.1,\"size\":8},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.shift.c\",\"cx\":85.2,\"cy\":542.8,\"w\":7.2},{\"p\":13,\"k\":\"text\",\"v\":\"P.shiftCDuration\",\"x\":179.6,\"y\":544.1,\"size\":8},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.shift.d_old\",\"cx\":87.0,\"cy\":589.5,\"w\":8.9},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.shift.d_new\",\"cx\":87.0,\"cy\":617.6,\"w\":8.9},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.shift.e\",\"cx\":87.0,\"cy\":655.4,\"w\":8.9},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.shift.f\",\"cx\":87.0,\"cy\":683.5,\"w\":8.9},{\"p\":13,\"k\":\"check\",\"v\":\"c.P.shift.g\",\"cx\":86.1,\"cy\":722.5,\"w\":8.9},{\"p\":14,\"k\":\"check\",\"v\":\"c.P.after.employed\",\"cx\":289.2,\"cy\":390.0,\"w\":7.2},{\"p\":14,\"k\":\"check\",\"v\":\"c.P.after.self\",\"cx\":289.2,\"cy\":407.1,\"w\":7.2},{\"p\":14,\"k\":\"check\",\"v\":\"c.P.after.trade\",\"cx\":289.2,\"cy\":443.5,\"w\":7.2},{\"p\":14,\"k\":\"check\",\"v\":\"c.P.after.agri\",\"cx\":289.2,\"cy\":460.6,\"w\":7.2},{\"p\":14,\"k\":\"check\",\"v\":\"c.P.after.other\",\"cx\":289.2,\"cy\":477.5,\"w\":7.2},{\"p\":15,\"k\":\"text\",\"v\":\"P.d1From\",\"x\":104.2,\"y\":173.3,\"size\":8},{\"p\":15,\"k\":\"text\",\"v\":\"P.d1To\",\"x\":187.2,\"y\":173.3,\"size\":8},{\"p\":15,\"k\":\"text\",\"v\":\"P.d1Amount\",\"x\":313.5,\"y\":173.3,\"size\":8},{\"p\":15,\"k\":\"text\",\"v\":\"P.d1Hours\",\"x\":394.7,\"y\":173.3,\"size\":8},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.dInKind\",\"cx\":90.0,\"cy\":213.3,\"w\":8.9},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.dOtherPay\",\"cx\":90.0,\"cy\":236.4,\"w\":8.9},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.gHoursBefore\",\"cx\":89.5,\"cy\":383.4,\"w\":8.9},{\"p\":15,\"k\":\"text\",\"v\":\"P.gHoursBefore\",\"x\":369.9,\"y\":385.3,\"size\":8},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.gHoursNow\",\"cx\":89.5,\"cy\":411.6,\"w\":8.9},{\"p\":15,\"k\":\"text\",\"v\":\"P.gHoursNow\",\"x\":270.8,\"y\":413.5,\"size\":8},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.gProfit\",\"cx\":75.6,\"cy\":560.1,\"w\":8.9},{\"p\":15,\"k\":\"text\",\"v\":\"P.gProfitFrom\",\"x\":219.4,\"y\":598.9,\"size\":7.5},{\"p\":15,\"k\":\"text\",\"v\":\"P.gProfitTo\",\"x\":292.2,\"y\":598.9,\"size\":7.5},{\"p\":15,\"k\":\"text\",\"v\":\"P.gProfitAmount\",\"x\":389.4,\"y\":598.9,\"size\":7.5},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.e.alg1\",\"cx\":75.6,\"cy\":770.8,\"w\":8.9},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.e.buergergeld\",\"cx\":173.5,\"cy\":770.8,\"w\":8.9},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.e.sick\",\"cx\":241.1,\"cy\":770.8,\"w\":8.9},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.e.private_sick\",\"cx\":317.0,\"cy\":770.8,\"w\":8.9},{\"p\":15,\"k\":\"check\",\"v\":\"c.P.e.other\",\"cx\":75.6,\"cy\":786.5,\"w\":8.9},{\"p\":15,\"k\":\"text\",\"v\":\"P.eOtherText\",\"x\":385.8,\"y\":789.4,\"size\":8},{\"p\":15,\"k\":\"text\",\"v\":\"P.eFrom\",\"x\":409.6,\"y\":803.2,\"size\":8},{\"p\":15,\"k\":\"text\",\"v\":\"P.eTo\",\"x\":487.6,\"y\":803.2,\"size\":8},{\"p\":17,\"k\":\"text\",\"v\":\"hdr.parentName\",\"x\":329,\"y\":54,\"size\":8.5},{\"p\":17,\"k\":\"text\",\"v\":\"hdr.child\",\"x\":329,\"y\":105,\"size\":8.5},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.gunMixed\",\"cx\":77.3,\"cy\":254.2,\"w\":8.9},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.g.agri\",\"cx\":77.3,\"cy\":294.9,\"w\":8.9},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.g.trade\",\"cx\":77.3,\"cy\":308.8,\"w\":8.9},{\"p\":17,\"k\":\"text\",\"v\":\"P.gTradeKind\",\"x\":283.2,\"y\":310.8,\"size\":8},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.g.self\",\"cx\":77.3,\"cy\":323.7,\"w\":8.9},{\"p\":17,\"k\":\"text\",\"v\":\"P.gSelfKind\",\"x\":343.0,\"y\":325.6,\"size\":8},{\"p\":17,\"k\":\"text\",\"v\":\"P.gYear\",\"x\":457.3,\"y\":372.9,\"size\":8},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.shift.a_child\",\"cx\":87.0,\"cy\":522.6,\"w\":8.9},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.shift.a_older\",\"cx\":87.0,\"cy\":537.3,\"w\":8.9},{\"p\":17,\"k\":\"text\",\"v\":\"P.shiftOlderNameA\",\"x\":248.8,\"y\":539.3,\"size\":8},{\"p\":17,\"k\":\"text\",\"v\":\"P.shiftOlderDobA\",\"x\":452.2,\"y\":539.3,\"size\":8},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.shift.b\",\"cx\":87.0,\"cy\":588.3,\"w\":8.9},{\"p\":17,\"k\":\"text\",\"v\":\"P.shiftOlderNameB\",\"x\":254.9,\"y\":590.3,\"size\":8},{\"p\":17,\"k\":\"text\",\"v\":\"P.shiftOlderDobB\",\"x\":458.2,\"y\":590.3,\"size\":8},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.shift.c\",\"cx\":85.2,\"cy\":617.9,\"w\":7.2},{\"p\":17,\"k\":\"text\",\"v\":\"P.shiftCDuration\",\"x\":179.6,\"y\":619.2,\"size\":8},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.shift.d_old\",\"cx\":87.0,\"cy\":664.6,\"w\":8.9},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.shift.d_new\",\"cx\":87.0,\"cy\":692.8,\"w\":8.9},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.shift.e\",\"cx\":87.0,\"cy\":730.6,\"w\":8.9},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.shift.f\",\"cx\":87.0,\"cy\":759.7,\"w\":8.9},{\"p\":17,\"k\":\"check\",\"v\":\"c.P.shift.g\",\"cx\":86.1,\"cy\":800.0,\"w\":8.9},{\"p\":18,\"k\":\"check\",\"v\":\"c.P.emp.full\",\"cx\":75.6,\"cy\":607.1,\"w\":8.9},{\"p\":18,\"k\":\"check\",\"v\":\"c.P.emp.part\",\"cx\":197.2,\"cy\":607.1,\"w\":8.9},{\"p\":18,\"k\":\"check\",\"v\":\"c.P.emp.mini\",\"cx\":297.6,\"cy\":607.1,\"w\":8.9},{\"p\":18,\"k\":\"check\",\"v\":\"c.P.emp.training\",\"cx\":75.6,\"cy\":623.6,\"w\":8.9},{\"p\":18,\"k\":\"check\",\"v\":\"c.P.emp.volunteer\",\"cx\":197.2,\"cy\":623.6,\"w\":8.9},{\"p\":18,\"k\":\"check\",\"v\":\"c.P.emp.midi\",\"cx\":297.6,\"cy\":623.6,\"w\":8.9},{\"p\":18,\"k\":\"check\",\"v\":\"c.P.fixed\",\"cx\":75.6,\"cy\":650.0,\"w\":8.9},{\"p\":18,\"k\":\"text\",\"v\":\"P.fixedFrom\",\"x\":245.6,\"y\":651.9,\"size\":8},{\"p\":18,\"k\":\"text\",\"v\":\"P.fixedTo\",\"x\":344.0,\"y\":651.9,\"size\":8},{\"p\":19,\"k\":\"check\",\"v\":\"c.P.after.employed\",\"cx\":289.2,\"cy\":247.0,\"w\":7.2},{\"p\":19,\"k\":\"check\",\"v\":\"c.P.after.self\",\"cx\":289.2,\"cy\":263.9,\"w\":7.2},{\"p\":19,\"k\":\"check\",\"v\":\"c.P.after.trade\",\"cx\":289.2,\"cy\":300.4,\"w\":7.2},{\"p\":19,\"k\":\"check\",\"v\":\"c.P.after.agri\",\"cx\":289.2,\"cy\":317.4,\"w\":7.2},{\"p\":19,\"k\":\"check\",\"v\":\"c.P.after.other\",\"cx\":289.2,\"cy\":334.5,\"w\":7.2},{\"p\":20,\"k\":\"text\",\"v\":\"P.d1From\",\"x\":103.0,\"y\":73.5,\"size\":8},{\"p\":20,\"k\":\"text\",\"v\":\"P.d1To\",\"x\":186.0,\"y\":73.5,\"size\":8},{\"p\":20,\"k\":\"text\",\"v\":\"P.d1Amount\",\"x\":312.2,\"y\":73.5,\"size\":8},{\"p\":20,\"k\":\"text\",\"v\":\"P.d1Hours\",\"x\":393.3,\"y\":73.5,\"size\":8},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.dInKind\",\"cx\":90.0,\"cy\":114.5,\"w\":8.9},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.dOtherPay\",\"cx\":90.0,\"cy\":128.1,\"w\":8.9},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.gHoursBefore\",\"cx\":89.5,\"cy\":285.9,\"w\":8.9},{\"p\":20,\"k\":\"text\",\"v\":\"P.gHoursBefore\",\"x\":377.1,\"y\":287.8,\"size\":8},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.gHoursNow\",\"cx\":89.5,\"cy\":312.8,\"w\":8.9},{\"p\":20,\"k\":\"text\",\"v\":\"P.gHoursNow\",\"x\":278.0,\"y\":314.7,\"size\":8},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.gProfit\",\"cx\":75.6,\"cy\":469.3,\"w\":8.9},{\"p\":20,\"k\":\"text\",\"v\":\"P.gProfitFrom\",\"x\":219.4,\"y\":517.8,\"size\":7.5},{\"p\":20,\"k\":\"text\",\"v\":\"P.gProfitTo\",\"x\":292.2,\"y\":517.8,\"size\":7.5},{\"p\":20,\"k\":\"text\",\"v\":\"P.gProfitAmount\",\"x\":389.4,\"y\":517.8,\"size\":7.5},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.e.alg1\",\"cx\":75.6,\"cy\":735.8,\"w\":8.9},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.e.buergergeld\",\"cx\":173.5,\"cy\":735.8,\"w\":8.9},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.e.sick\",\"cx\":75.6,\"cy\":754.2,\"w\":8.9},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.e.private_sick\",\"cx\":174.0,\"cy\":754.2,\"w\":8.9},{\"p\":20,\"k\":\"check\",\"v\":\"c.P.e.other\",\"cx\":75.6,\"cy\":772.2,\"w\":8.9},{\"p\":20,\"k\":\"text\",\"v\":\"P.eOtherText\",\"x\":385.9,\"y\":775.1,\"size\":8},{\"p\":20,\"k\":\"text\",\"v\":\"P.eFrom\",\"x\":409.6,\"y\":795.7,\"size\":8},{\"p\":20,\"k\":\"text\",\"v\":\"P.eTo\",\"x\":487.6,\"y\":795.7,\"size\":8},{\"p\":23,\"k\":\"text\",\"v\":\"hdr.childEmployer\",\"x\":48,\"y\":50,\"size\":9},{\"p\":23,\"k\":\"text\",\"v\":\"P.firstNames\",\"x\":115,\"y\":133,\"size\":9},{\"p\":23,\"k\":\"text\",\"v\":\"P.lastName\",\"x\":115,\"y\":147,\"size\":9},{\"p\":23,\"k\":\"text\",\"v\":\"P.birthDate\",\"x\":115,\"y\":162,\"size\":9},{\"p\":23,\"k\":\"text\",\"v\":\"P.addressLine\",\"x\":115,\"y\":177,\"size\":9}]}");
}),
"[project]/lib/pdf/fill.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FORM_PDF",
    ()=>FORM_PDF,
    "fillApplication",
    ()=>fillApplication
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$PDFDocument$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__PDFDocument$3e$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/PDFDocument.js [app-route] (ecmascript) <export default as PDFDocument>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$StandardFonts$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/StandardFonts.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/colors.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pdf$2f$fieldmap$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pdf/fieldmap.json.[json].cjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pdf$2f$values$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pdf/values.ts [app-route] (ecmascript)");
;
;
;
;
;
const FORM_PDF = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "rag", "forms", "antrag-elterngeld-hessen-2025.pdf");
const INK = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["rgb"])(0.05, 0.15, 0.55); // blue "pen" so filled values stand out
/** Replace characters Helvetica (WinAnsi) cannot encode. */ function safe(font, text) {
    let out = "";
    for (const ch of text){
        try {
            font.encodeText(ch);
            out += ch;
        } catch  {
            const base = ch.normalize("NFD").replace(/[̀-ͯ]/g, "");
            try {
                font.encodeText(base);
                out += base;
            } catch  {
                out += "?";
            }
        }
    }
    return out;
}
function drawFitted(page, font, text, x, yTop, size, maxWidth = 590 - x) {
    const t = safe(font, text);
    let s = size;
    while(s > 5 && font.widthOfTextAtSize(t, s) > maxWidth)s -= 0.5;
    page.drawText(t, {
        x,
        y: page.getHeight() - yTop,
        size: s,
        font,
        color: INK
    });
}
async function fillApplication(a, parent) {
    const src = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$PDFDocument$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__PDFDocument$3e$__["PDFDocument"].load(await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(FORM_PDF), {
        ignoreEncryption: true
    });
    const out = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$PDFDocument$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__PDFDocument$3e$__["PDFDocument"].create();
    out.setTitle(`Antrag auf Elterngeld – ${parent === "A" ? "Elternteil 1" : "Elternteil 2"}`);
    out.setCreator("ElternPilot (learning project)");
    const pages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pdf$2f$values$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pdfPages"])(a, parent);
    const copied = await out.copyPages(src, pages.map((p)=>p - 1));
    const pageByNo = new Map();
    copied.forEach((pg, i)=>{
        out.addPage(pg);
        pageByNo.set(pages[i], pg);
    });
    const font = await out.embedFont(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$StandardFonts$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["StandardFonts"].Helvetica);
    const bold = await out.embedFont(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$StandardFonts$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["StandardFonts"].HelveticaBold);
    const { values, grid } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pdf$2f$values$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pdfValues"])(a, parent);
    let filled = 0;
    for (const it of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pdf$2f$fieldmap$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].items){
        const page = pageByNo.get(it.p);
        if (!page) continue;
        const H = page.getHeight();
        if (it.k === "text") {
            const val = values[it.v];
            if (typeof val !== "string" || !val.trim()) continue;
            drawFitted(page, font, val, it.x, it.y, it.size);
            filled++;
        } else if (it.k === "check") {
            if (values[it.v] !== true) continue;
            const size = 9;
            const w = bold.widthOfTextAtSize("X", size);
            page.drawText("X", {
                x: it.cx - w / 2,
                y: H - it.cy - size * 0.36,
                size,
                font: bold,
                color: INK
            });
            filled++;
        } else if (it.k === "cells") {
            const val = values[it.v];
            if (typeof val !== "string" || !val) continue;
            [
                ...val
            ].slice(0, it.centers.length).forEach((ch, i)=>{
                const c = safe(font, ch);
                const w = font.widthOfTextAtSize(c, 10);
                page.drawText(c, {
                    x: it.centers[i] - w / 2,
                    y: H - it.y,
                    size: 10,
                    font,
                    color: INK
                });
            });
            filled++;
        } else if (it.k === "grid") {
            for (const [lmStr, row] of Object.entries(grid)){
                const cy = it.rows[lmStr];
                if (cy === undefined) continue;
                for (const kind of [
                    "BEG",
                    "EGP",
                    "PB"
                ]){
                    if (!row[kind]) continue;
                    const w = bold.widthOfTextAtSize("X", 9);
                    page.drawText("X", {
                        x: it.cols[kind] - w / 2,
                        y: H - cy - 3.2,
                        size: 9,
                        font: bold,
                        color: INK
                    });
                }
                if (row.H) {
                    const w = font.widthOfTextAtSize(row.H, 8.5);
                    page.drawText(row.H, {
                        x: it.cols.H - w / 2,
                        y: H - cy - 3,
                        size: 8.5,
                        font,
                        color: INK
                    });
                }
                filled++;
            }
        } else if (it.k === "strike") {
            if (values[it.v] !== true) continue;
            page.drawLine({
                start: {
                    x: it.x0,
                    y: H - it.y
                },
                end: {
                    x: it.x1,
                    y: H - it.y
                },
                thickness: 0.9,
                color: INK
            });
        }
    }
    const manual = [
        "Signatures of BOTH parents on page 7 (by hand)"
    ];
    if (pages.includes(23)) manual.push("Employer certificate (pages 23–24): to be completed and signed by your employer");
    if (pages.includes(14) || pages.includes(19)) manual.push("Anlage G/GuN part B (social insurance and church tax deductions) – please complete by hand");
    if (pages.includes(12) || pages.includes(18)) manual.push("Attach all payslips of the 12-month assessment period");
    const bytes = await out.save();
    return {
        bytes,
        pages,
        filled,
        manual
    };
}
}),
"[project]/lib/pdf/values.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Maps the user's answers to the named values used in lib/pdf/fieldmap.json for ONE applying parent.
__turbopack_context__.s([
    "pdfPages",
    ()=>pdfPages,
    "pdfValues",
    ()=>pdfValues
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/engine.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/planner.ts [app-route] (ecmascript)");
;
;
const MARITAL_DE = {
    single_parent: "alleinerziehend",
    single: "ledig",
    cohabiting: "unverheiratet zusammenlebend",
    married: "verheiratet",
    divorced: "geschieden",
    separated: "dauernd getrennt lebend",
    widowed: "verwitwet",
    partnership: "eingetr. Lebenspartnerschaft"
};
function pdfPages(a, p) {
    const pages = [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        9
    ];
    const inc = String((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["valueOf"])(a, `${p}.incomeBefore`) ?? "none");
    if (inc === "employed" || inc === "mixed" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["valueOf"])(a, `${p}.under35`) === "yes") pages.push(11, 12);
    else if (inc === "self") pages.push(13, 14, 15);
    else if (inc === "mixed") pages.push(17, 18, 19, 20);
    if (inc === "employed" || inc === "mixed") pages.push(23, 24);
    return pages;
}
function pdfValues(a, p) {
    const o = p === "A" ? "B" : "A";
    const v = {};
    const g = (k)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["valueOf"])(a, k);
    const s = (k)=>{
        const x = g(k);
        return x === undefined || x === null ? "" : String(x);
    };
    const d = (k)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fmtDE"])(s(k));
    const arr = (k)=>Array.isArray(g(k)) ? g(k) : [];
    const check = (prefix, value)=>{
        if (value !== undefined && value !== null && value !== "") v[`${prefix}.${String(value)}`] = true;
    };
    // --- Section 1: child
    v["child.lastFirst"] = [
        s("child.lastName"),
        s("child.firstNames")
    ].filter(Boolean).join(", ");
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
    const P = (id)=>`${p}.${id}`;
    check("c.P.gender", g(P("gender")));
    for (const id of [
        "title",
        "lastName",
        "firstNames",
        "street",
        "postcodeCity",
        "childrenInHousehold",
        "contact"
    ])v[`P.${id}`] = s(P(id));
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
    const O = (id)=>`${o}.${id}`;
    check("c.O.gender", g(O("gender")));
    for (const id of [
        "title",
        "lastName",
        "firstNames",
        "street",
        "postcodeCity"
    ])v[`O.${id}`] = s(O(id));
    v["O.birthDate"] = d(O("birthDate"));
    v["O.nationalityText"] = g(O("nationality")) === "german" ? "deutsch" : s(O("nationalityOther"));
    v["O.maritalText"] = MARITAL_DE[s(O("maritalStatus"))] ?? "";
    v["O.occupation"] = s(O("occupation"));
    // --- Section 5b (both columns)
    for (const [who, key] of [
        [
            "P",
            p
        ],
        [
            "O",
            o
        ]
    ]){
        const K = (id)=>`${key}.${id}`;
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
        if (ab && ab !== "none") v[`${who}.abroadCountryReason`] = [
            s(K("abroadCountry")),
            s(K("abroadReason"))
        ].filter(Boolean).join(" – ");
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
    for (const m of arr("household.maternity"))v[`c.mat.${m}`] = true;
    // --- Section 8 siblings
    if (g("household.hasSiblings") === "yes") {
        const sibs = Array.isArray(g("household.siblings")) ? g("household.siblings") : [];
        sibs.slice(0, 3).forEach((sb, i)=>{
            v[`sib.${i}.name`] = sb.name ?? "";
            v[`sib.${i}.dob`] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fmtDE"])(sb.birthDate);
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
    const f10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["field10"])(a, p);
    const minimum = s(P("incomeBefore")) === "none" || !s(P("incomeBefore"));
    if (f10.hasBEG) {
        v[minimum ? "c.beg.min" : "c.beg.income"] = true;
        if (f10.all12) v["c.beg.all12"] = true;
        else {
            v["c.beg.other"] = true;
            f10.begRanges.forEach(([from, to], i)=>{
                v[`beg.${i}.from`] = String(from);
                v[`beg.${i}.to`] = String(to);
            });
        }
    }
    if (f10.egpRanges.length) {
        v[minimum ? "c.egp.min" : "c.egp.income"] = true;
        f10.egpRanges.forEach(([from, to], i)=>{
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
        for (const k of kinds)v[`c.P.work.${k}`] = true;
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
        for (const k of kinds)v[`c.P.pb.${k}`] = true;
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
    v["P.placeDate"] = [
        s(P("signPlace")),
        d(P("signDate"))
    ].filter(Boolean).join(", ");
    if (g(P("consentEmployer")) === "no") v["strike.employer"] = true;
    // --- Headers of the annexes
    v["hdr.child"] = [
        v["child.lastFirst"],
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fmtDE"])(s("child.birthDate"))
    ].filter(Boolean).join(", ");
    v["hdr.parent"] = [
        s(P("lastName")),
        s(P("firstNames")),
        d(P("birthDate"))
    ].filter(Boolean).join(", ");
    v["hdr.parentName"] = [
        s(P("lastName")),
        s(P("firstNames"))
    ].filter(Boolean).join(", ");
    v["hdr.childEmployer"] = v["hdr.child"];
    v["P.addressLine"] = [
        s(P("street")),
        s(P("postcodeCity"))
    ].filter(Boolean).join(", ");
    // --- Income declaration (Anlage N / G / GuN)
    if (inc === "employed" || inc === "mixed" && g(P("under35")) === "yes") v["c.P.nOnlySalary"] = inc === "employed";
    if (inc === "self") v["c.P.gOnlyProfit"] = true;
    if (inc === "mixed") v["c.P.gunMixed"] = true;
    const shift = arr(P("shift"));
    for (const k of shift)v[`c.P.shift.${k}`] = true;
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
    for (const k of arr(P("gTypes")))v[`c.P.g.${k}`] = true;
    v["P.gTradeKind"] = s(P("gTradeKind"));
    v["P.gSelfKind"] = s(P("gSelfKind"));
    v["P.gYear"] = s(P("gYear"));
    for (const k of arr(P("employmentKinds")))v[`c.P.emp.${k}`] = true;
    if (g(P("fixedTerm")) === "yes") {
        v["c.P.fixed"] = true;
        v["P.fixedFrom"] = d(P("fixedFrom"));
        v["P.fixedTo"] = d(P("fixedTo"));
    }
    for (const k of [
        "employed",
        "self",
        "trade",
        "agri",
        "other"
    ])if (g(P(`after${k[0].toUpperCase()}${k.slice(1)}`)) === "yes") v[`c.P.after.${k}`] = true;
    if (g(P("afterEmployed")) === "yes") {
        v["P.d1From"] = d(P("d1From"));
        v["P.d1To"] = d(P("d1To"));
        v["P.d1Amount"] = s(P("d1Amount"));
        v["P.d1Hours"] = s(P("d1Hours"));
        if (g(P("dInKind")) === "yes") v["c.P.dInKind"] = true;
        if (g(P("dOtherPay")) === "yes") v["c.P.dOtherPay"] = true;
    }
    if (g(P("afterOther")) === "yes") {
        for (const k of arr(P("eKinds")))v[`c.P.e.${k}`] = true;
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
    const months = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planMonths"])(a)[p];
    const hours = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planHours"])(a)[p];
    const grid = {};
    for(let lm = 1; lm <= __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$planner$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MAX_LM"]; lm++){
        const k = months[lm];
        if (!k) continue;
        grid[lm] = {
            [k]: true,
            H: hours[lm] ? String(hours[lm]) : undefined
        };
    }
    return {
        values: v,
        grid
    };
}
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/form/autofill.ts [app-route] (ecmascript)");
;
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
        answerMeta: {},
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["applyAutofill"])(s); // pre-fill fields from documents / earlier answers (see lib/form/autofill.ts)
        await writeState(s);
        return s;
    });
}
async function setAnswers(patch, meta) {
    return updateState((s)=>{
        for (const [k, v] of Object.entries(patch)){
            if (v === undefined || v === null) delete s.answers[k];
            else s.answers[k] = v;
            const m = meta ? meta[k] : {
                kind: "you",
                label: "Your entry"
            };
            if (m === null) delete s.answerMeta[k];
            else if (m !== undefined) s.answerMeta[k] = m;
        }
    });
}
const newId = (p)=>`${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
async function addProposals(items) {
    const created = [];
    await updateState((s)=>{
        for (const it of items){
            // keep different values for the same field side by side (the user chooses); only replace a pending
            // proposal from the same origin with the same value or – for the agent – any older agent proposal
            s.proposals = s.proposals.filter((p)=>!(p.key === it.key && p.status === "pending" && p.origin === it.origin && (it.origin === "agent" || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$form$2f$autofill$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sameValue"])(p.value, it.value))));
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
        if (accept) {
            s.answers[p.key] = p.value;
            s.answerMeta[p.key] = p.origin === "agent" ? {
                kind: "agent",
                label: "Suggested by ElternPilot, accepted by you",
                at: new Date().toISOString()
            } : {
                kind: "upload",
                label: `Found in “${s.uploads.find((u)=>p.sources.includes(`upload:${u.id}`))?.filename ?? "your document"}”`,
                uploadIds: p.sources.filter((x)=>x.startsWith("upload:")).map((x)=>x.slice(7)),
                at: new Date().toISOString()
            };
        }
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1uc7f1xhl0jaq._.js.map