import { connection } from "next/server";
import { readTraces } from "@/lib/store/user";

export async function GET() {
  await connection();
  return Response.json({ events: await readTraces(40) });
}
