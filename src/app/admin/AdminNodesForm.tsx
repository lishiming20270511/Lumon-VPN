"use client";

import { useState } from "react";
import type { Node, NodeStatus, Protocol } from "@/lib/types";

const emptyNode: Node = {
  id: "new-node",
  name: "新节点",
  region: "United States",
  city: "洛杉矶",
  ipAddress: "198.51.100.10",
  domain: "us02.lumenaistudio.co",
  protocol: "vless_reality",
  port: 443,
  status: "online",
  onlineUsers: 0,
  load: 0,
  nodeGroup: "Standard Nodes",
  sort: 100,
  supportsAi: true,
  supportsNetflix: false,
  isDedicated: false,
};

type Props = {
  nodes: Node[];
};

export function AdminNodesForm({ nodes }: Props) {
  const [items, setItems] = useState(nodes);
  const [message, setMessage] = useState("");

  function updateNode(index: number, patch: Partial<Node>) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    );
  }

  async function saveNode(node: Node) {
    setMessage("");

    const response = await fetch("/api/nodes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(node),
    });
    const result = (await response.json()) as {
      success: boolean;
      error?: string;
    };

    setMessage(result.success ? `${node.name} 已保存` : result.error || "保存失败");
  }

  return (
    <section className="panel">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold">节点配置</h2>
          <p className="mt-1 text-sm text-slate-500">
            配置二级域名、协议、端口、节点组和状态。
          </p>
        </div>
        <button
          className="btn-secondary"
          onClick={() => setItems((current) => [...current, { ...emptyNode, id: `node_${Date.now()}` }])}
          type="button"
        >
          新增节点
        </button>
      </div>
      {message ? <p className="mt-3 text-sm text-emerald-700">{message}</p> : null}
      <div className="mt-4 space-y-4">
        {items.map((node, index) => (
          <div className="rounded-lg border border-slate-200 p-4" key={node.id}>
            <div className="grid gap-3 md:grid-cols-4">
              <label className="form-field">
                <span>节点 ID</span>
                <input value={node.id} onChange={(event) => updateNode(index, { id: event.target.value })} />
              </label>
              <label className="form-field">
                <span>节点名称</span>
                <input value={node.name} onChange={(event) => updateNode(index, { name: event.target.value })} />
              </label>
              <label className="form-field">
                <span>地区</span>
                <input value={node.region} onChange={(event) => updateNode(index, { region: event.target.value })} />
              </label>
              <label className="form-field">
                <span>城市</span>
                <input value={node.city} onChange={(event) => updateNode(index, { city: event.target.value })} />
              </label>
              <label className="form-field">
                <span>节点域名</span>
                <input value={node.domain} onChange={(event) => updateNode(index, { domain: event.target.value })} />
              </label>
              <label className="form-field">
                <span>节点 IP</span>
                <input value={node.ipAddress} onChange={(event) => updateNode(index, { ipAddress: event.target.value })} />
              </label>
              <label className="form-field">
                <span>协议</span>
                <select value={node.protocol} onChange={(event) => updateNode(index, { protocol: event.target.value as Protocol })}>
                  <option value="vless_reality">VLESS Reality</option>
                  <option value="hysteria2">Hysteria2</option>
                  <option value="tuic_reserved">TUIC 预留</option>
                </select>
              </label>
              <label className="form-field">
                <span>端口</span>
                <input type="number" value={node.port} onChange={(event) => updateNode(index, { port: Number(event.target.value) })} />
              </label>
              <label className="form-field">
                <span>状态</span>
                <select value={node.status} onChange={(event) => updateNode(index, { status: event.target.value as NodeStatus })}>
                  <option value="online">在线</option>
                  <option value="maintenance">维护</option>
                  <option value="offline">离线</option>
                </select>
              </label>
              <label className="form-field">
                <span>节点组</span>
                <input value={node.nodeGroup} onChange={(event) => updateNode(index, { nodeGroup: event.target.value })} />
              </label>
              <label className="form-field">
                <span>负载</span>
                <input type="number" value={node.load} onChange={(event) => updateNode(index, { load: Number(event.target.value) })} />
              </label>
              <label className="form-field">
                <span>排序</span>
                <input type="number" value={node.sort} onChange={(event) => updateNode(index, { sort: Number(event.target.value) })} />
              </label>
              <div className="flex flex-wrap items-end gap-4 text-sm text-slate-600 md:col-span-4">
                <label className="flex items-center gap-2">
                  <input checked={node.supportsAi} onChange={(event) => updateNode(index, { supportsAi: event.target.checked })} type="checkbox" />
                  支持 AI
                </label>
                <label className="flex items-center gap-2">
                  <input checked={node.supportsNetflix} onChange={(event) => updateNode(index, { supportsNetflix: event.target.checked })} type="checkbox" />
                  Netflix
                </label>
                <label className="flex items-center gap-2">
                  <input checked={node.isDedicated} onChange={(event) => updateNode(index, { isDedicated: event.target.checked })} type="checkbox" />
                  独享 IP
                </label>
                <button className="btn-primary" onClick={() => saveNode(node)} type="button">
                  保存节点
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
