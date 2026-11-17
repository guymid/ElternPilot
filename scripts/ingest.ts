// Build the public RAG index:  npx tsx --env-file=.env.local scripts/ingest.ts [sourceId ...]
import { SOURCES } from "../lib/rag/sources";
import { ingestAll } from "../lib/rag/ingest";

const only = process.argv.slice(2);
const sources = only.length ? SOURCES.filter((s) => only.includes(s.id)) : SOURCES;
ingestAll(sources).catch((e) => {
  console.error(e);
  process.exit(1);
});
