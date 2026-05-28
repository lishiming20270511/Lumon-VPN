"use client";

import { useState } from "react";

type Props = {
  userId: string;
  planId: string;
};

type OrderResponse = {
  success: boolean;
  data?: {
    paymentUrl: string;
  };
  error?: string;
};

export function AlipayCheckoutButton({ userId, planId }: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  async function createOrder() {
    setIsSubmitting(true);
    setMessage("");

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        planId,
        method: "alipay",
      }),
    });
    const payload = (await response.json()) as OrderResponse;

    setIsSubmitting(false);

    if (!payload.success || !payload.data?.paymentUrl) {
      setMessage(payload.error || "订单创建失败，请联系客服处理。");
      return;
    }

    window.location.href = payload.data.paymentUrl;
  }

  return (
    <>
      <button
        className="mt-5 w-full rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
        disabled={isSubmitting}
        onClick={createOrder}
        type="button"
      >
        {isSubmitting ? "正在创建订单..." : "去支付宝支付"}
      </button>
      {message ? (
        <p className="mt-3 text-sm leading-6 text-red-600">{message}</p>
      ) : null}
    </>
  );
}
