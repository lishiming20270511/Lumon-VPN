import { renewExpiration } from "@/lib/business";
import { fail, ok } from "@/lib/api";
import { readStore } from "@/lib/store";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { userId?: string; planId?: string; method?: "alipay" }
    | null;

  const store = await readStore();
  const user = store.users.find((item) => item.id === body?.userId);
  const plan = store.plans.find((item) => item.id === body?.planId);

  if (!user || !plan || body?.method !== "alipay") {
    return fail("订单参数无效，仅支持支付宝支付", 422);
  }

  return ok(
    {
      orderId: `ord_${Date.now()}`,
      status: "pending",
      amountCny: plan.priceCny,
      paymentMethod: "alipay",
      renewalPreview: renewExpiration(user.expirationTime, plan.durationDays),
    },
    { status: 201 },
  );
}
