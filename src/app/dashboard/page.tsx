import {
  canAcceptNewConnectionWithPlans,
  formatDate,
  formatTraffic,
  getAccessibleNodesFromStore,
  getPlanByIdFromPlans,
} from "@/lib/business";
import { readStore } from "@/lib/store";
import Link from "next/link";

const setupSteps = [
  "复制本页的订阅链接",
  "安装与你设备匹配的客户端",
  "在客户端里导入订阅链接",
  "更新订阅并选择节点",
  "开启系统代理后测试 Google / ChatGPT",
];

const clientGuides = [
  ["iOS", "Shadowrocket", "右上角 + → 类型选择 Subscribe → 粘贴订阅链接 → 保存 → 更新。"],
  ["Android", "v2rayNG", "点击 + → 从剪贴板导入 → 右上角更新订阅 → 选择节点连接。"],
  ["Windows", "v2rayN", "订阅分组 → 添加订阅 → 粘贴链接 → 更新订阅 → 设为自动配置系统代理。"],
  ["macOS", "Clash Verge", "Profiles → New → Remote URL → 粘贴链接 → Update → Proxies 选择节点。"],
];

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const store = await readStore();
  const user = store.users[0];
  const plan = getPlanByIdFromPlans(user.planId, store.plans);
  const accessibleNodes = getAccessibleNodesFromStore(user, store);
  const connection = canAcceptNewConnectionWithPlans(user, store.plans);
  const subscriptionUrl = `https://portal.lumenaistudio.co/api/subscriptions/${user.subscriptionToken}`;
  const trafficPercent = plan?.trafficGb
    ? Math.min(100, Math.round((user.trafficUsedGb / plan.trafficGb) * 100))
    : 18;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-6 text-slate-950">
      <div className="mx-auto max-w-7xl">
        <header className="page-header">
          <div>
            <Link className="text-sm font-medium text-slate-500" href="/">
              Lumena AI Studio VPN
            </Link>
            <h1 className="mt-1 text-2xl font-semibold">用户中心</h1>
          </div>
          <a className="btn-primary" href={`/api/subscriptions/${user.subscriptionToken}`}>
            打开订阅
          </a>
        </header>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="panel">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">{user.email}</p>
                <h2 className="mt-2 text-3xl font-semibold">{user.nickname}</h2>
              </div>
              <span className={user.status === "active" ? "status-ok" : "status-warn"}>
                {user.status === "active" ? "服务中" : "已过期"}
              </span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="metric compact">
                <p className="text-sm text-slate-500">当前套餐</p>
                <p className="mt-1 font-semibold">{plan?.name}</p>
              </div>
              <div className="metric compact">
                <p className="text-sm text-slate-500">到期时间</p>
                <p className="mt-1 font-semibold">{formatDate(user.expirationTime)}</p>
              </div>
              <div className="metric compact">
                <p className="text-sm text-slate-500">在线 IP</p>
                <p className="mt-1 font-semibold">
                  {connection.current} / {connection.limit}
                </p>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">流量用量</h2>
              <span className="text-sm text-slate-500">
                {user.trafficUsedGb}GB / {formatTraffic(plan?.trafficGb ?? null)}
              </span>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${trafficPercent}%` }} />
            </div>
            <p className="mt-4 text-sm text-slate-600">
              {connection.allowed ? "当前账号允许新连接。" : connection.reason}
            </p>
          </div>
        </section>

        <section className="mt-6 panel">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Quick Start</p>
              <h2 className="mt-3 text-xl font-semibold">傻瓜式配置流程</h2>
              <p className="mt-2 text-sm text-slate-500">
                不需要手动填写节点参数，只要把订阅链接导入客户端。
              </p>
            </div>
            <a className="btn-secondary" href={subscriptionUrl}>
              复制前先打开订阅
            </a>
          </div>
          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">订阅链接</p>
            <p className="mt-2 break-all font-mono text-sm text-slate-700">{subscriptionUrl}</p>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-5">
            {setupSteps.map((step, index) => (
              <div className="rounded-lg border border-slate-200 bg-white p-4" key={step}>
                <span className="step-index">{index + 1}</span>
                <p className="mt-3 text-sm font-medium text-slate-700">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="panel">
            <h2 className="font-semibold">按设备选择教程</h2>
            <div className="mt-4 space-y-3">
              {clientGuides.map(([platform, app, guide]) => (
                <div className="rounded-lg border border-slate-200 p-4" key={platform}>
                  <p className="font-medium">{platform} · {app}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{guide}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">可用节点</h2>
              <span className="text-sm text-slate-500">{accessibleNodes.length} 条线路</span>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table min-w-[680px]">
                <thead>
                  <tr>
                    <th>节点</th>
                    <th>协议</th>
                    <th>节点组</th>
                    <th>负载</th>
                    <th>AI</th>
                  </tr>
                </thead>
                <tbody>
                  {accessibleNodes.map((node) => (
                    <tr key={node.id}>
                      <td>
                        <p className="font-medium text-slate-900">{node.name}</p>
                        <p className="text-slate-500">{node.domain}</p>
                      </td>
                      <td>{node.protocol === "vless_reality" ? "VLESS Reality" : "Hysteria2"}</td>
                      <td>{node.nodeGroup}</td>
                      <td>{node.load}%</td>
                      <td>{node.supportsAi ? "支持" : "否"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="panel">
            <h2 className="font-semibold">在线 IP</h2>
            <div className="mt-4 space-y-3">
              {user.onlineIps.map((ip) => (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm" key={ip}>
                  {ip}
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500">系统不绑定设备，仅限制同时在线 IP 数。</p>
          </div>
          <div className="panel">
            <h2 className="font-semibold">QQ 客服</h2>
            <p className="mt-3 text-sm text-slate-600">QQ：后台配置后显示</p>
            <p className="mt-2 text-sm text-slate-500">适合处理无法连接、节点延迟、支付不到账。</p>
          </div>
          <div className="panel">
            <h2 className="font-semibold">微信客服</h2>
            <p className="mt-3 text-sm text-slate-600">微信号：后台配置后显示</p>
            <p className="mt-2 text-sm text-slate-500">可放二维码图片或微信号，方便手机用户添加。</p>
          </div>
        </section>
      </div>
    </main>
  );
}
