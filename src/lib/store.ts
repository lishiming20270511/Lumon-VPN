import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import {
  dedicatedIps,
  nodes,
  orders,
  plans,
  settings,
  tickets,
  users,
} from "./data";
import type { AppStore, Node, Order, Plan, SiteSettings } from "./types";

const storePath = path.join(process.cwd(), "data", "store.json");

function renewStoreExpiration(currentExpiration: string, durationDays: number) {
  const now = Date.now();
  const current = new Date(currentExpiration).getTime();
  const base = Math.max(now, current);

  return new Date(base + durationDays * 24 * 60 * 60 * 1000).toISOString();
}

export const defaultStore: AppStore = {
  plans,
  nodes,
  users,
  orders,
  dedicatedIps,
  tickets,
  settings,
};

async function ensureStoreFile() {
  await mkdir(path.dirname(storePath), { recursive: true });

  try {
    await readFile(storePath, "utf8");
  } catch {
    await writeStore(defaultStore);
  }
}

export async function readStore(): Promise<AppStore> {
  await ensureStoreFile();

  const raw = await readFile(storePath, "utf8");
  const parsed = JSON.parse(raw) as Partial<AppStore>;

  return {
    ...defaultStore,
    ...parsed,
    settings: {
      ...defaultStore.settings,
      ...parsed.settings,
    },
  };
}

export async function writeStore(store: AppStore) {
  await mkdir(path.dirname(storePath), { recursive: true });
  await writeFile(storePath, `${JSON.stringify(store, null, 2)}\n`, "utf8");
}

export async function updateSettings(settingsPatch: Partial<SiteSettings>) {
  const store = await readStore();
  const nextStore = {
    ...store,
    settings: {
      ...store.settings,
      ...settingsPatch,
      paymentMethod: "alipay" as const,
    },
  };

  await writeStore(nextStore);
  return nextStore.settings;
}

export async function upsertPlan(plan: Plan) {
  const store = await readStore();
  const exists = store.plans.some((item) => item.id === plan.id);
  const plans = exists
    ? store.plans.map((item) => (item.id === plan.id ? plan : item))
    : [...store.plans, plan];

  const nextStore = { ...store, plans };
  await writeStore(nextStore);
  return plan;
}

export async function upsertNode(node: Node) {
  const store = await readStore();
  const exists = store.nodes.some((item) => item.id === node.id);
  const nodes = exists
    ? store.nodes.map((item) => (item.id === node.id ? node : item))
    : [...store.nodes, node];

  const nextStore = { ...store, nodes };
  await writeStore(nextStore);
  return node;
}

export async function createOrder(order: Order) {
  const store = await readStore();
  const nextStore = {
    ...store,
    orders: [order, ...store.orders],
  };

  await writeStore(nextStore);
  return order;
}

export async function markOrderPaid(orderId: string, paidAt = new Date()) {
  const store = await readStore();
  const order = store.orders.find((item) => item.id === orderId);

  if (!order) {
    return null;
  }

  if (order.status === "paid") {
    return order;
  }

  const plan = store.plans.find((item) => item.id === order.planId);
  const users = store.users.map((user) => {
    if (user.id !== order.userId || !plan) {
      return user;
    }

    return {
      ...user,
      planId: plan.id,
      expirationTime: renewStoreExpiration(user.expirationTime, plan.durationDays),
      status: "active" as const,
    };
  });
  const orders = store.orders.map((item) =>
    item.id === orderId
      ? {
          ...item,
          status: "paid" as const,
          paidAt: paidAt.toISOString(),
        }
      : item,
  );
  const nextStore = {
    ...store,
    users,
    orders,
  };

  await writeStore(nextStore);
  return orders.find((item) => item.id === orderId) ?? null;
}
