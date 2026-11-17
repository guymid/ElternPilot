import { fillApplication } from "@/lib/pdf/fill";
import { readState } from "@/lib/store/user";
import { parentName } from "@/lib/form/engine";

// GET /api/pdf?parent=A[&info=1]
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const parent = sp.get("parent") === "B" ? "B" : "A";
  const { answers } = await readState();
  const r = await fillApplication(answers, parent);
  if (sp.get("info")) return Response.json({ pages: r.pages, filled: r.filled, manual: r.manual });
  const name = `Elterngeldantrag_${parentName(answers, parent).replace(/[^\p{L}\d]+/gu, "_")}.pdf`;
  return new Response(new Uint8Array(r.bytes), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `${sp.get("download") ? "attachment" : "inline"}; filename="${name}"`, "Cache-Control": "no-store" },
  });
}
