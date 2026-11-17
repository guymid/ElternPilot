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
"[project]/app/api/rag/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/rag/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$sources$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/rag/sources.ts [app-route] (ecmascript)");
;
;
async function GET(req) {
    const sp = new URL(req.url).searchParams;
    const q = sp.get("q");
    if (q) {
        const kinds = sp.get("kinds")?.split(",").filter(Boolean);
        const { index } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadAll"])();
        const sourceIds = sp.get("advice") ? index.sources.filter((x)=>!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$sources$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SOURCES"].find((d)=>d.id === x.id)?.noAdvice).map((x)=>x.id) : undefined;
        const r = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["searchPublic"])(q, {
            k: Number(sp.get("k") ?? 6),
            minTrust: sp.get("official") ? 2 : undefined,
            kinds,
            sourceIds
        });
        return Response.json(r);
    }
    const { index } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadAll"])();
    if (sp.get("sources")) {
        return Response.json({
            model: index.model,
            dims: index.dims,
            createdAt: index.createdAt,
            totalChunks: index.chunks.length,
            sources: index.sources
        });
    }
    const source = sp.get("source");
    if (source) return Response.json({
        chunks: index.chunks.filter((c)=>c.sourceId === source)
    });
    const chunk = sp.get("chunk");
    if (chunk) return Response.json({
        chunk: index.chunks.find((c)=>c.id === chunk) ?? null
    });
    return Response.json({
        error: "missing parameter"
    }, {
        status: 400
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
"[project]/lib/rag/sources.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Registry of PUBLIC knowledge sources for the RAG index.
// trust: 3 = law / official authority, 2 = official but other state or possibly older, 1 = community / commercial / experience reports
__turbopack_context__.s([
    "SOURCES",
    ()=>SOURCES
]);
const SOURCES = [
    {
        id: "hessen-form",
        title: "Antrag auf Elterngeld – Hessen (Stand 04/2025)",
        url: "https://www.familienatlas.de/fileadmin/familienatlas/Downloads/Elterngeld/Antrag_auf_Elterngeld_02.pdf",
        kind: "form",
        trust: 3,
        lang: "de",
        format: "pdf",
        localPath: "rag/forms/antrag-elterngeld-hessen-2025.pdf"
    },
    {
        id: "hessen-info",
        title: "Informationsblatt zum Elterngeld – Hessen (Stand 04/2025)",
        url: "https://www.familienatlas.de/fileadmin/familienatlas/Downloads/Elterngeld/Informationsblatt_Elterngeld_01.pdf",
        kind: "official",
        trust: 3,
        lang: "de",
        format: "pdf",
        localPath: "rag/sources/informationsblatt-elterngeld-hessen-2025.pdf"
    },
    {
        id: "hessen-offices",
        title: "Elterngeldstellen in Hessen – Zuständigkeiten",
        url: "https://www.familienatlas.de/fileadmin/familienatlas/Downloads/Elterngeld/%C3%9Cbersicht_Zust%C3%A4ndigkeiten_der_hessischen_Elterngeldstellen_01.pdf",
        kind: "official",
        trust: 3,
        lang: "de",
        format: "pdf",
        localPath: "rag/sources/elterngeldstellen-hessen.pdf"
    },
    {
        id: "beeg",
        title: "BEEG – Bundeselterngeld- und Elternzeitgesetz",
        url: "https://www.gesetze-im-internet.de/beeg/BJNR274810006.html",
        kind: "law",
        trust: 3,
        lang: "de",
        format: "html"
    },
    {
        id: "familienportal",
        title: "Familienportal des Bundes – Elterngeld",
        url: "https://familienportal.de/familienportal/familienleistungen/elterngeld",
        kind: "official",
        trust: 3,
        lang: "de",
        format: "html"
    },
    {
        id: "familienportal-faq",
        title: "Familienportal – Elterngeld FAQ",
        url: "https://familienportal.de/familienportal/familienleistungen/elterngeld/faq",
        kind: "official",
        trust: 3,
        lang: "de",
        format: "html"
    },
    {
        id: "bmbfsfj",
        title: "Bundesfamilienministerium – Elterngeld",
        url: "https://www.bmbfsfj.bund.de/bmbfsfj/themen/familie/familienleistungen/elterngeld",
        kind: "official",
        trust: 3,
        lang: "de",
        format: "html"
    },
    {
        id: "familienatlas",
        title: "Familienatlas Hessen – Elterngeld",
        url: "https://www.familienatlas.de/themen/geld/finanzielle-hilfen/elterngeld",
        kind: "official",
        trust: 3,
        lang: "de",
        format: "html"
    },
    {
        id: "bmfsfj-handbook-en",
        title: "BMFSFJ – Parental Allowance, ElterngeldPlus and Parental Leave (handbook, English)",
        url: "https://www.bmfsfj.de/blob/139908/72ce4ea769417a058aa68d9151dd6fd3/elterngeld-elterngeldplus-deutsch-data.pdf",
        kind: "official",
        trust: 2,
        lang: "en",
        format: "pdf",
        note: "Federal handbook; check the edition date – rules changed on 01.04.2024 and 01.04.2025."
    },
    {
        id: "bmfsfj-flyer-en",
        title: "BMFSFJ – Elterngeld, ElterngeldPlus and partnership bonus (flyer, English)",
        url: "https://www.bmfsfj.de/resource/blob/142786/217e77495dd90dd5b8f6cb3839339cf0/elterngeld-elterngeldplus-und-partnerschaftsbonus-flyer-englisch-data.pdf",
        kind: "official",
        trust: 2,
        lang: "en",
        format: "pdf",
        note: "Older edition – may predate the 2024/2025 reforms."
    },
    {
        id: "berlin-en",
        title: "Berlin Jugendamt – Elterngeld / Parental allowance (English)",
        url: "https://www.berlin.de/ba-friedrichshain-kreuzberg/politik-und-verwaltung/aemter/jugendamt/fachdienste/leistungsbereich/artikel.528054.en.php",
        kind: "official",
        trust: 2,
        lang: "en",
        format: "html",
        note: "Berlin office – procedures differ from Hessen, federal rules are the same."
    },
    {
        id: "settle-in-berlin",
        title: "Settle in Berlin – Elterngeld application guide",
        url: "https://www.settle-in-berlin.com/elterngeld-parental-benefits-in-germany-application-guide/",
        kind: "community",
        trust: 1,
        lang: "en",
        format: "html"
    },
    {
        id: "einfach-elterngeld",
        title: "einfach-elterngeld – How to apply for Elterngeld",
        url: "https://einfach-elterngeld.de/en/blog/apply-for-elterngeld",
        kind: "community",
        trust: 1,
        lang: "en",
        format: "html",
        note: "Commercial service blog."
    },
    {
        id: "simplegermany",
        title: "Simple Germany – How parental allowance works",
        url: "https://www.simplegermany.com/parental-allowance-germany/",
        kind: "community",
        trust: 1,
        lang: "en",
        format: "html"
    },
    {
        id: "msingermany",
        title: "Elterngeld for expats 2026: rates, income cap, planning",
        url: "https://msingermany.com/blog/elterngeld-expats-2026-income-cap",
        kind: "community",
        trust: 1,
        lang: "en",
        format: "html"
    },
    {
        id: "iamexpat-profamilia",
        title: "IamExpat – Non-German parents struggle to apply for Elterngeld (Pro Familia)",
        url: "https://iamexpat.de/expat-info/german-expat-news/non-german-parents-are-struggling-apply-elterngeld-says-pro-familia",
        kind: "community",
        trust: 1,
        lang: "en",
        format: "html"
    },
    {
        id: "expatica",
        title: "Expatica – Parental leave in Germany",
        url: "https://www.expatica.com/de/working/employment-law/parental-leave-germany-2174860/",
        kind: "community",
        trust: 1,
        lang: "en",
        format: "html"
    },
    {
        id: "thelocal-freelancer",
        title: "The Local – Things I wish I'd known about Elterngeld as a freelancer",
        url: "https://www.thelocal.de/20260605/the-things-i-wish-id-known-about-elterngeld-as-a-freelancer-in-germany",
        kind: "community",
        trust: 1,
        lang: "en",
        format: "html",
        note: "Personal experience report."
    },
    {
        id: "elterngeld-net-tipps",
        title: "elterngeld.net – Elterngeld-Tipps",
        url: "https://www.elterngeld.net/elterngeldtipps.html",
        kind: "community",
        trust: 1,
        lang: "de",
        format: "html",
        note: "Commercial advice site."
    },
    {
        id: "elterngeld-net-antrag",
        title: "elterngeld.net – Elterngeld Antragstellung",
        url: "https://www.elterngeld.net/elterngeld-antragstellung.html",
        kind: "community",
        trust: 1,
        lang: "de",
        format: "html"
    },
    {
        id: "elterngeld-net-forum",
        title: "elterngeld.net – Forum archive (parents' questions)",
        url: "https://www.elterngeld.net/forum.html?f=63",
        kind: "community",
        trust: 1,
        lang: "de",
        format: "html",
        note: "The forum is closed – the page only explains why (no parents' questions/answers left).",
        noAdvice: true
    },
    {
        id: "kita-fehler",
        title: "kita.de – Typische Fehler beim Elterngeldantrag",
        url: "https://www.kita.de/wissen/typische-fehler-beim-elterngeldantrag-und-wie-sie-sie-vermeiden/",
        kind: "community",
        trust: 1,
        lang: "de",
        format: "html"
    },
    {
        id: "leinetal-tipps",
        title: "leinetal24 – Elterngeld korrekt ausfüllen: Tipps",
        url: "https://www.leinetal24.de/leben/geld/elterngeld-ausfuellen-korrekt-frist-basis-plus-vater-mutter-tipps-antrag-zr-92455600.html",
        kind: "community",
        trust: 1,
        lang: "de",
        format: "html"
    },
    {
        id: "elterngeld-de-antrag",
        title: "Elterngeld.de – Elterngeldantrag",
        url: "https://www.elterngeld.de/elterngeldantrag/",
        kind: "community",
        trust: 1,
        lang: "de",
        format: "html",
        note: "Commercial advice site (source of the originally supplied PDF)."
    }
];
}),
"[project]/lib/rag/store.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getChunk",
    ()=>getChunk,
    "keywordScore",
    ()=>keywordScore,
    "loadAll",
    ()=>loadAll,
    "saveDir",
    ()=>saveDir,
    "searchPublic",
    ()=>searchPublic
]);
// File-based vector store for PUBLIC knowledge. Two parts:
//   rag/public/index.json + vectors.bin            ← curated sources (scripts/ingest.ts)
//   rag/public/agent-added/index.json + vectors.bin ← pages the agent researched at runtime
// User-specific information is NEVER stored here (see lib/store/user.ts).
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$embed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/rag/embed.ts [app-route] (ecmascript)");
;
;
;
;
const cache = new Map();
async function loadDir(dir) {
    const ip = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(dir, "index.json");
    const vp = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(dir, "vectors.bin");
    let stat;
    try {
        stat = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].stat(ip);
    } catch  {
        return null;
    }
    const hit = cache.get(dir);
    if (hit && hit.mtime === stat.mtimeMs) return hit.data;
    const index = JSON.parse(await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(ip, "utf8"));
    const buf = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(vp);
    const all = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
    const vectors = index.chunks.map((_, i)=>all.subarray(i * index.dims, (i + 1) * index.dims));
    const data = {
        index,
        vectors
    };
    cache.set(dir, {
        mtime: stat.mtimeMs,
        data
    });
    return data;
}
async function saveDir(dir, index, vectors) {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].mkdir(dir, {
        recursive: true
    });
    const flat = new Float32Array(vectors.length * index.dims);
    vectors.forEach((v, i)=>flat.set(v, i * index.dims));
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(dir, "vectors.bin"), Buffer.from(flat.buffer));
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(dir, "index.json"), JSON.stringify(index));
    cache.delete(dir);
}
async function loadAll() {
    const a = await loadDir(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].publicIndexDir);
    const b = await loadDir(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PATHS"].agentIndexDir);
    const index = {
        model: a?.index.model ?? b?.index.model ?? "",
        dims: a?.index.dims ?? b?.index.dims ?? 0,
        createdAt: a?.index.createdAt ?? "",
        sources: [
            ...a?.index.sources ?? [],
            ...b?.index.sources ?? []
        ],
        chunks: [
            ...a?.index.chunks ?? [],
            ...b?.index.chunks ?? []
        ]
    };
    return {
        index,
        vectors: [
            ...a?.vectors ?? [],
            ...b?.vectors ?? []
        ]
    };
}
const STOP = new Set([
    "what",
    "when",
    "which",
    "does",
    "with",
    "that",
    "this",
    "have",
    "from",
    "your",
    "much",
    "how",
    "der",
    "die",
    "das",
    "und",
    "oder",
    "eine",
    "einer",
    "ist",
    "wird",
    "for",
    "the",
    "and",
    "can",
    "ich",
    "wie"
]);
function keywordScore(query, text) {
    const terms = [
        ...new Set(query.toLowerCase().split(/[^a-zäöüß0-9§]+/).filter((t)=>t.length >= 4 && !STOP.has(t)))
    ];
    if (!terms.length) return 0;
    const lower = text.toLowerCase();
    return terms.filter((t)=>lower.includes(t)).length / terms.length;
}
async function searchPublic(query, opts = {}) {
    const { index, vectors } = await loadAll();
    if (!index.chunks.length) return {
        hits: [],
        embedding: null,
        total: 0
    };
    const e = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$embed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["embed"])([
        query
    ]);
    const q = e.vectors[0];
    const hits = [];
    index.chunks.forEach((c, i)=>{
        if (opts.kinds && !opts.kinds.includes(c.kind)) return;
        if (opts.minTrust && c.trust < opts.minTrust) return;
        if (opts.sourceIds && !opts.sourceIds.includes(c.sourceId)) return;
        const vs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$rag$2f$embed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["dot"])(q, vectors[i]);
        const ks = keywordScore(query, `${c.section ?? ""} ${c.text}`);
        const tb = (c.trust - 1) * 0.015;
        hits.push({
            chunk: c,
            vectorScore: round(vs),
            keywordScore: round(ks),
            trustBonus: round(tb),
            score: round(vs + 0.12 * ks + tb)
        });
    });
    hits.sort((x, y)=>y.score - x.score);
    // diversity: at most 2 chunks per source in the top-k
    const perSource = new Map();
    const top = [];
    for (const h of hits){
        const n = perSource.get(h.chunk.sourceId) ?? 0;
        if (n >= 2) continue;
        perSource.set(h.chunk.sourceId, n + 1);
        top.push(h);
        if (top.length >= (opts.k ?? 6)) break;
    }
    return {
        hits: top,
        embedding: {
            tokens: e.tokens,
            cost: e.cost,
            ms: e.ms,
            model: e.model
        },
        total: index.chunks.length
    };
}
const round = (x)=>Math.round(x * 1000) / 1000;
async function getChunk(id) {
    const { index } = await loadAll();
    return index.chunks.find((c)=>c.id === id);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0wuy4xjjhlaht._.js.map