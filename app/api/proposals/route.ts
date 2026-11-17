import { readState, resolveProposal } from "@/lib/store/user";

export async function POST(req: Request) {
  const { id, accept } = (await req.json()) as { id: string; accept: boolean };
  await resolveProposal(id, !!accept);
  return Response.json(await readState());
}
