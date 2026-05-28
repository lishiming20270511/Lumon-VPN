import {
  formatDate,
  getAdminOverviewFromStore,
  getPlanByIdFromPlans,
} from "@/lib/business";
import Link from "next/link";
import { AdminNodesForm } from "./AdminNodesForm";
import { AdminPlansForm } from "./AdminPlansForm";
import { AdminSettingsForm } from "./AdminSettingsForm";

const orderStatusText = {
  paid: "已支付",
  pending: "待支付",
  expired: "已过期",
  cancelled: "已取消",
  refunded: "已退款",
};

const userStatusText = {
  active: "服务中",
  expired: "已过期",
  banned: "已封禁",
  pending: "待启用",
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const overview = await getAdminOverviewFromStore();

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-6 text-slate-950">
      <div className="mx-auto max-w-7xl">
        <header className="page-header">
          <div>
            <Link className="text-sm font-medium text-slate-500" href="/">
              Lumena AI Studio VPN
            </Link>
            <h1 className="mt-1 text-2xl font-semibold">管理后台</h1>
          </div>
          <span className="status-ok">RBAC: admin</span>
        </header>

        <section className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            ["活跃用户", overview.activeUsers],
            ["已收款", `¥${overview.paidRevenue}`],
            ["在线节点", overview.onlineNodes],
            ["平均负载", `${overview.avgLoad}%`],
          ].map(([label, value]) => (
            <div className="panel" key={label}>
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-2 text-3xl font-semibold">{value}</p>
            </div>
          ))}
        </section>

        <AdminSettingsForm settings={overview.settings} />

        <section className="mt-6">
          <AdminPlansForm plans={overview.plans} />
        </section>

        <section className="mt-6">
          <AdminNodesForm nodes={overview.nodes} />
        </section>

        <section className="mt-6 grid gap-4 xl:grid-cols-[1fr_0.9fr]">
          <div className="panel">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold">用户管理</h2>
              <span className="text-sm text-slate-500">搜索、封禁、改到期、加流量</span>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table min-w-[760px]">
                <thead>
                  <tr>
                    <th>用户</th>
                    <th>套餐</th>
                    <th>状态</th>
                    <th>到期</th>
                    <th>在线 IP</th>
                  </tr>
                </thead>
                <tbody>
                  {overview.users.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <p className="font-medium text-slate-900">{user.nickname}</p>
                        <p className="text-slate-500">{user.email}</p>
                      </td>
                      <td>{getPlanByIdFromPlans(user.planId, overview.plans)?.name}</td>
                      <td>{userStatusText[user.status]}</td>
                      <td>{formatDate(user.expirationTime)}</td>
                      <td>{user.onlineIps.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="panel">
            <h2 className="font-semibold">订单管理</h2>
            <div className="mt-4 space-y-3">
              {overview.recentOrders.map((order) => (
                <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-4 text-sm" key={order.id}>
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="mt-1 text-slate-500">支付宝 · ¥{order.amountCny}</p>
                  </div>
                  <span className={order.status === "paid" ? "status-ok" : "status-warn"}>
                    {orderStatusText[order.status]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 panel">
          <h2 className="font-semibold">客户端教程配置</h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
            <p>iOS：Shadowrocket / Stash 导入订阅教程</p>
            <p>Android：v2rayNG / Hiddify 导入订阅教程</p>
            <p>Windows：v2rayN / Clash Verge 导入订阅教程</p>
            <p>macOS：Clash Verge / Stash 导入订阅教程</p>
          </div>
        </section>
      </div>
    </main>
  );
}
