import { fail, ok } from "@/lib/api";
import { visiblePlansFromStore } from "@/lib/business";
import { upsertPlan } from "@/lib/store";
import type { Plan } from "@/lib/types";

export async function GET() {
  return ok(await visiblePlansFromStore());
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Plan | null;

  if (!body?.id || !body.name || body.priceCny < 0 || body.durationDays <= 0) {
    return fail("套餐参数无效", 422);
  }

  return ok(await upsertPlan(body), { status: 201 });
}
