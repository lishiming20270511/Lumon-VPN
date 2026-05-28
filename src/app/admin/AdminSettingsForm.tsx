"use client";

import { useState } from "react";
import type { SiteSettings } from "@/lib/types";

type Props = {
  settings: SiteSettings;
};

export function AdminSettingsForm({ settings }: Props) {
  const [form, setForm] = useState(settings);
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function updateField(field: keyof SiteSettings, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function saveSettings() {
    setIsSaving(true);
    setMessage("");

    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });
    const payload = (await response.json()) as {
      success: boolean;
      error?: string;
    };

    setIsSaving(false);
    setMessage(payload.success ? "配置已保存" : payload.error || "保存失败");
  }

  return (
    <section className="mt-6 panel">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Operation Config</p>
          <h2 className="mt-3 text-xl font-semibold">运营配置</h2>
          <p className="mt-2 text-sm text-slate-500">
            保存后会写入本地 store，后续接 MySQL 时可平移到数据库配置表。
          </p>
        </div>
        <div className="flex items-center gap-3">
          {message ? <span className="text-sm text-slate-500">{message}</span> : null}
          <button className="btn-primary" disabled={isSaving} onClick={saveSettings} type="button">
            {isSaving ? "保存中..." : "保存配置"}
          </button>
        </div>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <label className="form-field">
          <span>门户域名</span>
          <input value={form.portalDomain} onChange={(event) => updateField("portalDomain", event.target.value)} />
        </label>
        <label className="form-field">
          <span>主域名</span>
          <input value={form.rootDomain} onChange={(event) => updateField("rootDomain", event.target.value)} />
        </label>
        <label className="form-field">
          <span>节点域名规则</span>
          <input value={form.nodeDomainPattern} onChange={(event) => updateField("nodeDomainPattern", event.target.value)} />
        </label>
        <label className="form-field">
          <span>支付方式</span>
          <input readOnly value="仅支付宝" />
        </label>
        <label className="form-field">
          <span>管理员账号</span>
          <input value={form.adminUsername} onChange={(event) => updateField("adminUsername", event.target.value)} />
        </label>
        <label className="form-field">
          <span>密码规则</span>
          <input value={form.passwordRule} onChange={(event) => updateField("passwordRule", event.target.value)} />
        </label>
        <label className="form-field">
          <span>QQ 客服号</span>
          <input value={form.supportQq} onChange={(event) => updateField("supportQq", event.target.value)} placeholder="例如 123456789" />
        </label>
        <label className="form-field">
          <span>微信客服号</span>
          <input value={form.supportWechat} onChange={(event) => updateField("supportWechat", event.target.value)} placeholder="例如 lumena_support" />
        </label>
        <label className="form-field">
          <span>客服插件服务商</span>
          <input value={form.supportWidgetProvider} onChange={(event) => updateField("supportWidgetProvider", event.target.value)} placeholder="Crisp / Tawk.to / 美洽" />
        </label>
        <label className="form-field md:col-span-3">
          <span>第三方客服插件代码</span>
          <textarea value={form.supportWidgetScript} onChange={(event) => updateField("supportWidgetScript", event.target.value)} placeholder="粘贴第三方客服 JS 代码" />
        </label>
      </div>
    </section>
  );
}
