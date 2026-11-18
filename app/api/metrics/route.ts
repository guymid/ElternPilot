import { connection } from "next/server";
import { computeMetrics } from "@/lib/metrics";

export async function GET() {
  await connection();
  return Response.json(await computeMetrics());
}
