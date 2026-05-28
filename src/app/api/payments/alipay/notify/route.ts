import { getAlipayAppId, verifyAlipayNotify } from "@/lib/alipay";
import { markOrderPaid, readStore } from "@/lib/store";

function formDataToObject(formData: FormData) {
  const params: Record<string, string> = {};

  formData.forEach((value, key) => {
    params[key] = String(value);
  });

  return params;
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const params = formDataToObject(formData);

  try {
    if (!verifyAlipayNotify(params)) {
      return new Response("failure", { status: 400 });
    }

    if (params.app_id !== getAlipayAppId()) {
      return new Response("failure", { status: 400 });
    }

    if (!["TRADE_SUCCESS", "TRADE_FINISHED"].includes(params.trade_status)) {
      return new Response("success");
    }

    const orderId = params.out_trade_no;
    const paidAmount = Number(params.total_amount);
    const store = await readStore();
    const order = store.orders.find((item) => item.id === orderId);

    if (!order || Number(order.amountCny.toFixed(2)) !== paidAmount) {
      return new Response("failure", { status: 400 });
    }

    await markOrderPaid(orderId);
    return new Response("success");
  } catch {
    return new Response("failure", { status: 500 });
  }
}
