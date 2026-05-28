import Link from "next/link";

const applicationIntro =
  "Lumena AI Studio 网络加速订阅平台为用户提供按月订阅的跨境网络加速服务，适用于合法跨境办公、远程协作、开发者工具访问和 AI 工具连接场景。用户可在官网查看套餐、提交订单、完成支付，并在用户中心获取订阅链接、节点状态、使用教程和售后支持。";

const appUrl = "https://portal.lumenaistudio.co";

const screenshots = [
  {
    title: "官网首页",
    desc: "展示服务名称、套餐入口、节点区域、使用教程和客服入口。",
  },
  {
    title: "套餐购买页",
    desc: "展示套餐名称、服务周期、在线 IP 上限、节点组、价格和支付宝支付入口。",
  },
  {
    title: "用户中心",
    desc: "展示订阅状态、到期时间、流量使用、订阅链接、可用节点和设备导入教程。",
  },
  {
    title: "售后支持",
    desc: "展示 QQ、微信、在线客服和工单处理说明，用于连接异常、支付不到账和套餐咨询。",
  },
];

export default function PaymentApplicationPage() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8 text-slate-950 print:bg-white">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <p className="text-sm font-medium text-emerald-700">支付开通申请材料</p>
            <h1 className="mt-2 text-2xl font-semibold">Lumena AI Studio 网络加速订阅平台</h1>
          </div>
          <Link className="btn-secondary" href="/">
            返回官网
          </Link>
        </header>

        <section className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-slate-500">应用图标上传素材</p>
            <div className="mt-4 grid aspect-square w-full place-items-center rounded-2xl bg-[linear-gradient(135deg,#059669,#0f766e)] text-white">
              <div className="text-center">
                <div className="mx-auto grid size-24 place-items-center rounded-2xl border border-white/40 bg-white/15 text-5xl font-bold">
                  L
                </div>
                <p className="mt-5 text-2xl font-semibold">Lumena</p>
                <p className="mt-2 text-sm text-emerald-50">AI Studio VPN</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              建议截图为 320 x 320 像素后上传，格式使用 JPG 或 PNG，文件小于 3MB。
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold">申请表填写内容</h2>
            <dl className="mt-5 grid gap-4">
              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="text-sm font-semibold text-slate-500">应用名称</dt>
                <dd className="mt-2 text-xl font-semibold">Lumena AI Studio 网络加速订阅平台</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="text-sm font-semibold text-slate-500">应用类型</dt>
                <dd className="mt-2 text-xl font-semibold">网页应用</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="text-sm font-semibold text-slate-500">网址 URL</dt>
                <dd className="mt-2 break-all font-mono text-base">{appUrl}</dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="text-sm font-semibold text-slate-500">应用简介</dt>
                <dd className="mt-2 text-base leading-8 text-slate-700">{applicationIntro}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-emerald-700">Business Flow</p>
              <h2 className="mt-2 text-xl font-semibold">支付审核截图区域</h2>
            </div>
            <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-600">
              用于展示真实业务链路，不替代正式资质文件
            </p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {screenshots.map((item, index) => (
              <article className="rounded-lg border border-slate-200 bg-slate-50 p-5" key={item.title}>
                <span className="step-index">{index + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold">商品与订单说明</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <li>商品类型：网络加速订阅服务。</li>
              <li>计费方式：按套餐周期购买，当前支持月付套餐和独立 IP 附加服务。</li>
              <li>交付方式：支付成功后，用户在用户中心获取订阅链接并按设备教程导入客户端。</li>
              <li>订单信息：系统记录订单号、套餐、金额、支付方式、支付状态和服务到期时间。</li>
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold">售后与合规说明</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <li>客服渠道：QQ、微信、在线客服插件和工单系统。</li>
              <li>服务支持：连接异常、节点维护、订阅导入、支付不到账和套餐变更。</li>
              <li>退款处理：未交付或重复支付的订单可联系人工客服核验处理。</li>
              <li>使用要求：用户应遵守所在地法律法规，不得用于违法违规用途。</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
