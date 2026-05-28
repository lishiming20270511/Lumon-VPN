import { fail, ok } from "@/lib/api";
import { readStore, upsertNode } from "@/lib/store";
import type { Node } from "@/lib/types";

export async function GET() {
  const store = await readStore();
  return ok(store.nodes.sort((a, b) => a.sort - b.sort));
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Node | null;

  if (!body?.id || !body.name || !body.domain || !body.protocol || !body.port) {
    return fail("节点参数无效", 422);
  }

  return ok(await upsertNode(body), { status: 201 });
}
