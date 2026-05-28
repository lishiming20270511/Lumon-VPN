"use client";

import { useState } from "react";
import type { Plan } from "@/lib/types";

type EditablePlan = Plan & {
  nodeGroupsText: string;
  trafficGbText: string;
};

function toEditablePlan(plan: Plan): EditablePlan {
  return {
    ...plan,
    nodeGroupsText: plan.nodeGroups.join(", "),
    trafficGbText: plan.trafficGb === null ? "" : String(plan.trafficGb),
  };
}

const emptyPlan: EditablePlan = {
  id: "new-plan",
  name: "新套餐",
  type: "monthly",
  priceUsd: 0,
  priceCny: 0,
  durationDays: 30,
  trafficGb: 100,
  trafficGbText: "100",
  onlineIpLimit: 3,
  nodeGroups: ["Standard Nodes"],
  nodeGroupsText: "Standard Nodes",
  speedLevel: "标准速率",
  netflix: false,
  aiServices: true,
  p2p: false,
  visible: true,
  sort: 100,
  highlight: "请输入套餐卖点",
};

type Props = {
  plans: Plan[];
};

export function AdminPlansForm({ plans }: Props) {
  const [items, setItems] = useState(plans.map(toEditablePlan));
  const [message, setMessage] = useState("");

  function updatePlan(index: number, patch: Partial<EditablePlan>) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    );
  }

  async function savePlan(plan: EditablePlan) {
    setMessage("");

    const payload: Plan = {
      ...plan,
      trafficGb: plan.trafficGbText.trim()
        ? Number(plan.trafficGbText)
        : null,
      nodeGroups: plan.nodeGroupsText
        .split(",")
        .map((group) => group.trim())
        .filter(Boolean),
    };

    const response = await fetch("/api/plans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = (await response.json()) as {
      success: boolean;
      error?: string;
    };

    setMessage(result.success ? `${plan.name} 已保存` : result.error || "保存失败");
  }

  return (
    <section className="panel">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold">套餐配置</h2>
          <p className="mt-1 text-sm text-slate-500">
            价格、流量、在线 IP、节点组都可以编辑。
          </p>
        </div>
        <button
          className="btn-secondary"
          onClick={() => setItems((current) => [...current, { ...emptyPlan, id: `plan_${Date.now()}` }])}
          type="button"
        >
          新增套餐
        </button>
      </div>
      {message ? <p className="mt-3 text-sm text-emerald-700">{message}</p> : null}
      <div className="mt-4 grid gap-4">
        {items.map((plan, index) => (
          <div className="rounded-lg border border-slate-200 p-4" key={plan.id}>
            <div className="grid gap-3 md:grid-cols-4">
              <label className="form-field">
                <span>套餐 ID</span>
                <input value={plan.id} onChange={(event) => updatePlan(index, { id: event.target.value })} />
              </label>
              <label className="form-field">
                <span>套餐名称</span>
                <input value={plan.name} onChange={(event) => updatePlan(index, { name: event.target.value })} />
              </label>
              <label className="form-field">
                <span>人民币价格</span>
                <input type="number" value={plan.priceCny} onChange={(event) => updatePlan(index, { priceCny: Number(event.target.value) })} />
              </label>
              <label className="form-field">
                <span>有效期天数</span>
                <input type="number" value={plan.durationDays} onChange={(event) => updatePlan(index, { durationDays: Number(event.target.value) })} />
              </label>
              <label className="form-field">
                <span>流量 GB，留空为不限量</span>
                <input value={plan.trafficGbText} onChange={(event) => updatePlan(index, { trafficGbText: event.target.value })} />
              </label>
              <label className="form-field">
                <span>在线 IP 上限</span>
                <input type="number" value={plan.onlineIpLimit} onChange={(event) => updatePlan(index, { onlineIpLimit: Number(event.target.value) })} />
              </label>
              <label className="form-field">
                <span>节点组，英文逗号分隔</span>
                <input value={plan.nodeGroupsText} onChange={(event) => updatePlan(index, { nodeGroupsText: event.target.value })} />
              </label>
              <label className="form-field">
                <span>速率说明</span>
                <input value={plan.speedLevel} onChange={(event) => updatePlan(index, { speedLevel: event.target.value })} />
              </label>
              <label className="form-field md:col-span-3">
                <span>套餐卖点</span>
                <input value={plan.highlight || ""} onChange={(event) => updatePlan(index, { highlight: event.target.value })} />
              </label>
              <div className="flex flex-wrap items-end gap-4 text-sm text-slate-600">
                <label className="flex items-center gap-2">
                  <input checked={plan.visible} onChange={(event) => updatePlan(index, { visible: event.target.checked })} type="checkbox" />
                  显示
                </label>
                <label className="flex items-center gap-2">
                  <input checked={plan.aiServices} onChange={(event) => updatePlan(index, { aiServices: event.target.checked })} type="checkbox" />
                  AI
                </label>
                <label className="flex items-center gap-2">
                  <input checked={plan.netflix} onChange={(event) => updatePlan(index, { netflix: event.target.checked })} type="checkbox" />
                  Netflix
                </label>
                <button className="btn-primary" onClick={() => savePlan(plan)} type="button">
                  保存套餐
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
