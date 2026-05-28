import { visiblePlansFromStore } from "@/lib/business";
import { readStore } from "@/lib/store";
import Link from "next/link";
import { AlipayCheckoutButton } from "./AlipayCheckoutButton";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const store = await readStore();
  const plans = await visiblePlansFromStore();
  const plan = plans[1] ?? plans[0];
  const user = store.users[0];
  const now = new Date();
  const serviceEnd = new Date(
    now.getTime() + plan.durationDays * 24 * 60 * 60 * 1000,
  ).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link className="flex items-center gap-3" href="/">
            <span className="grid size-10 place-items-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
              L
            </span>
            <span>
              <span className="block text-sm font-semibold">Lumena VPN</span>
              <span className="block text-xs text-slate-500">
                portal.lumenaistudio.co
              </span>
            </span>
          </Link>
          <Link className="btn-secondary" href="/#plans">
            返回套餐
          </Link>
        </nav>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-10 lg:grid-cols-[1fr_380px]">
        <div className="panel">
          <p className="eyebrow">订单确认</p>
          <h1 className="mt-4 text-3xl font-semibold">
            确认订阅服务并完成支付
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            本页面用于确认 Lumena VPN 订阅套餐、服务周期、设备数量和支付金额。付款成功后，系统会为账号开通对应服务时长，并在用户中心提供订阅链接和设备配置教程。
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="metric compact">
              <p className="text-sm text-slate-500">服务名称</p>
              <p className="mt-2 font-semibold">{plan.name}</p>
            </div>
            <div className="metric compact">
              <p className="text-sm text-slate-500">服务周期</p>
              <p className="mt-2 font-semibold">{plan.durationDays} 天</p>
            </div>
            <div className="metric compact">
              <p className="text-sm text-slate-500">在线 IP 上限</p>
              <p className="mt-2 font-semibold">{plan.onlineIpLimit} 个</p>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-500">
              <span>商品或服务</span>
              <span>金额</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-4 px-4 py-5">
              <div>
                <p className="font-semibold">{plan.name}</p>
                <p className="mt-2 text-sm text-slate-500">
                  包含 {plan.nodeGroups.join(" / ")} 节点组，到期日预计为 {serviceEnd}。
                </p>
              </div>
              <p className="text-lg font-semibold">￥{plan.priceCny}</p>
            </div>
          </div>
        </div>

        <aside className="panel h-fit">
          <p className="text-sm font-medium text-slate-500">应付金额</p>
          <p className="mt-2 text-4xl font-semibold">￥{plan.priceCny}</p>
          <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <p className="font-semibold text-emerald-800">支付宝支付</p>
            <p className="mt-2 text-sm leading-6 text-emerald-800">
              当前仅支持支付宝。点击下方按钮后，系统会创建订单并跳转到支付宝收银台。
            </p>
          </div>
          <AlipayCheckoutButton planId={plan.id} userId={user.id} />
          <p className="mt-4 text-xs leading-6 text-slate-500">
            支付完成后，请返回用户中心查看订阅状态。若支付结果未及时同步，请联系客服提供订单号处理。
          </p>
        </aside>
      </section>
    </main>
  );
}
