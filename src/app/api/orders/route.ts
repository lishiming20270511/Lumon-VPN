import { fail, ok } from "@/lib/api";
import { createAlipayPagePayUrl, formatAlipayAmount } from "@/lib/alipay";
import { createOrder, readStore } from "@/lib/store";
import type { Order } from "@/lib/types";

function getAppUrl(portalDomain: string) {
  const appUrl = process.env.APP_URL?.trim() || portalDomain;

  return appUrl.startsWith("http") ? appUrl : `https://${appUrl}`;
}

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

  const order: Order = {
    id: `ord_${Date.now()}`,
    userId: user.id,
    planId: plan.id,
    amountCny: plan.priceCny,
    method: "alipay",
    status: "pending",
    autoRenewalReserved: false,
    createdAt: new Date().toISOString(),
  };
  await createOrder(order);

  const appUrl = getAppUrl(store.settings.portalDomain);

  try {
    const paymentUrl = createAlipayPagePayUrl({
      outTradeNo: order.id,
      totalAmount: formatAlipayAmount(order.amountCny),
      subject: `Lumena VPN ${plan.name}`,
      body: `${plan.durationDays} days subscription`,
      notifyUrl:
        process.env.ALIPAY_NOTIFY_URL ||
        `${appUrl}/api/payments/alipay/notify`,
      returnUrl: `${appUrl}/dashboard?order=${order.id}`,
    });

    return ok(
      {
        orderId: order.id,
        status: order.status,
        amountCny: order.amountCny,
        paymentMethod: "alipay",
        paymentUrl,
      },
      { status: 201 },
    );
  } catch (error) {
    return fail(
      error instanceof Error ? error.message : "支付宝支付参数生成失败",
      500,
    );
  }
}
