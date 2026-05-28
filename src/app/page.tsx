import { formatTraffic, visiblePlansFromStore } from "@/lib/business";
import { readStore } from "@/lib/store";
import Link from "next/link";

const stats = [
  { label: "可用地区", value: "6" },
  { label: "在线 IP 上限", value: "15" },
  { label: "可配置套餐", value: "后台管理" },
  { label: "支付方式", value: "支付宝" },
];

const regions = [
  ["美国", "Los Angeles"],
  ["日本", "Tokyo"],
  ["新加坡", "Singapore"],
  ["香港", "Dedicated IP"],
  ["韩国", "Seoul"],
  ["英国", "London"],
];

const clientGuides = [
  {
    platform: "iOS 手机",
    app: "Shadowrocket / Stash",
    steps: ["复制订阅链接", "打开客户端", "点击右上角 +", "选择订阅并粘贴链接", "更新节点后选择线路"],
  },
  {
    platform: "Android 手机",
    app: "v2rayNG / Hiddify",
    steps: ["复制订阅链接", "打开客户端", "点击 +", "选择从剪贴板导入", "测试延迟并连接"],
  },
  {
    platform: "Windows 电脑",
    app: "v2rayN / Clash Verge",
    steps: ["下载客户端", "导入订阅 URL", "更新订阅", "选择自动代理模式", "连接可用节点"],
  },
  {
    platform: "macOS 电脑",
    app: "Clash Verge / Stash",
    steps: ["安装客户端", "新增配置文件", "粘贴订阅 URL", "刷新配置", "启用系统代理"],
  },
];

export const dynamic = "force-dynamic";

export default async function Home() {
  const store = await readStore();
  const plans = await visiblePlansFromStore();
  const onlineNodes = store.nodes.filter((node) => node.status === "online");

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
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
          <div className="flex items-center gap-2 text-sm">
            <a className="btn-secondary" href="#guides">
              使用教程
            </a>
            <a className="btn-secondary" href="/dashboard">
              用户中心
            </a>
            <a className="btn-primary" href="/admin">
              管理后台
            </a>
          </div>
        </nav>
      </section>

      <section className="bg-[linear-gradient(180deg,#ffffff_0%,#eef8f4_100%)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div className="flex flex-col justify-center">
            <p className="eyebrow">面向中国网络环境优化</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-slate-950 md:text-6xl">
              买套餐、复制订阅、打开客户端，三步完成连接
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              平台支持 VLESS + Reality、Hysteria2、Shadowrocket、Clash、
              Hiddify、v2rayN 与 v2rayNG。用户无需理解复杂参数，只需要在用户中心复制订阅链接，
              按设备教程导入客户端即可使用。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn-primary px-5 py-3" href="/dashboard">
                进入用户中心
              </a>
              <a className="btn-secondary px-5 py-3" href="#plans">
                查看套餐
              </a>
              <a className="btn-secondary px-5 py-3" href="#support">
                联系客服
              </a>
            </div>
          </div>

          <div className="panel overflow-hidden p-0">
            <div className="border-b border-slate-200 bg-slate-950 px-5 py-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">节点运行状态</p>
                  <p className="mt-1 text-xl font-semibold">
                    {onlineNodes.length} 个节点在线
                  </p>
                </div>
                <span className="status-ok">正常</span>
              </div>
            </div>
            <div className="grid gap-3 p-4">
              {onlineNodes.slice(0, 4).map((node) => (
                <div className="node-row" key={node.id}>
                  <div>
                    <p className="font-semibold text-slate-950">{node.name}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {node.protocol === "vless_reality"
                        ? "VLESS + Reality"
                        : "Hysteria2"}{" "}
                      · {node.domain}
                    </p>
                  </div>
                  <div className="min-w-28 text-right">
                    <p className="text-sm font-medium text-emerald-700">
                      {node.load}% 负载
                    </p>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${node.load}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-3 px-5 py-8 md:grid-cols-4">
        {stats.map((item) => (
          <div className="metric" key={item.label}>
            <p className="text-2xl font-semibold">{item.value}</p>
            <p className="mt-2 text-sm text-slate-500">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="border-y border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Global Network</p>
              <h2 className="mt-3 text-2xl font-semibold">节点区域</h2>
              <p className="mt-2 max-w-3xl text-slate-600">
                门户建议使用二级域名 portal.lumenaistudio.co。节点域名也使用二级域名，
                例如 us01.lumenaistudio.co、jp01.lumenaistudio.co，并在 Cloudflare 保持 DNS only。
              </p>
            </div>
            <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-600">
              主域名：lumenaistudio.co
            </p>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-6">
            {regions.map(([region, city]) => (
              <div className="region-tile" key={region}>
                <p className="font-semibold">{region}</p>
                <p className="mt-1 text-xs text-slate-500">{city}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12" id="plans">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 className="mt-3 text-2xl font-semibold">订阅套餐</h2>
            <p className="mt-2 max-w-3xl text-slate-600">
              套餐价格、流量、在线 IP 上限、可访问节点组都可以在管理后台配置。支付方式仅支持支付宝。
            </p>
          </div>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
            支付宝支付
          </span>
        </div>
        <div className="grid gap-4 lg:grid-cols-4">
          {plans.map((plan) => (
            <article className="plan-card" key={plan.id}>
              <p className="text-sm font-medium text-emerald-700">
                {plan.highlight}
              </p>
              <h3 className="mt-3 text-xl font-semibold">{plan.name}</h3>
              <p className="mt-4 text-3xl font-semibold">
                ¥{plan.priceCny}
                <span className="text-sm font-normal text-slate-500">
                  {" "}
                  / {plan.durationDays} 天
                </span>
              </p>
              <div className="mt-5 space-y-3 text-sm text-slate-600">
                <p>流量：{formatTraffic(plan.trafficGb)}</p>
                <p>在线 IP：{plan.onlineIpLimit}</p>
                <p>节点组：{plan.nodeGroups.join(" / ")}</p>
                <p>AI 服务：{plan.aiServices ? "支持" : "不支持"}</p>
                <p>Netflix：{plan.netflix ? "支持" : "不支持"}</p>
              </div>
              <Link className="btn-primary mt-5 w-full" href="/checkout">
                立即购买
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-12" id="guides">
        <div className="mx-auto max-w-7xl px-5">
          <p className="eyebrow">Setup Guides</p>
          <h2 className="mt-3 text-2xl font-semibold">不同设备如何配置</h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            用户只需要先购买套餐，然后进入用户中心复制订阅链接，再按自己的设备选择教程。
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {clientGuides.map((guide) => (
              <article className="panel" key={guide.platform}>
                <p className="text-sm font-semibold text-emerald-700">
                  {guide.platform}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{guide.app}</h3>
                <ol className="mt-4 space-y-3 text-sm text-slate-600">
                  {guide.steps.map((step, index) => (
                    <li className="flex gap-3" key={step}>
                      <span className="step-index">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12" id="support">
        <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Support</p>
            <h2 className="mt-3 text-2xl font-semibold">联系客服</h2>
            <p className="mt-2 text-slate-600">
              可先放 QQ、微信或第三方在线客服入口。正式上线时建议同时保留工单系统，方便追踪节点和支付问题。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="panel">
              <p className="font-semibold">QQ 客服</p>
              <p className="mt-2 text-sm text-slate-500">QQ：请在后台配置</p>
              <a className="mt-4 inline-flex text-sm font-medium text-emerald-700" href="/dashboard">
                进入用户中心
              </a>
            </div>
            <div className="panel">
              <p className="font-semibold">微信客服</p>
              <p className="mt-2 text-sm text-slate-500">微信号：请在后台配置</p>
              <a className="mt-4 inline-flex text-sm font-medium text-emerald-700" href="/dashboard">
                查看联系方式
              </a>
            </div>
            <div className="panel">
              <p className="font-semibold">在线客服插件</p>
              <p className="mt-2 text-sm text-slate-500">可接入 Crisp、Tawk.to 或美洽代码。</p>
              <a className="mt-4 inline-flex text-sm font-medium text-emerald-700" href="/admin">
                后台配置
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
