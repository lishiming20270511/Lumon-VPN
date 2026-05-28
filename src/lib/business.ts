import { dedicatedIps, nodes, orders, plans, tickets, users } from "./data";
import { readStore } from "./store";
import type { AppStore, Node, Plan, User } from "./types";

export const gracePeriodDays = 30;

export function formatTraffic(gb: number | null) {
  return gb === null ? "不限量" : `${gb}GB`;
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function getPlanById(planId: string) {
  return getPlanByIdFromPlans(planId, plans);
}

export function getPlanByIdFromPlans(planId: string, sourcePlans: Plan[]) {
  return sourcePlans.find((plan) => plan.id === planId);
}

export function getUserByToken(token: string) {
  return users.find((user) => user.subscriptionToken === token);
}

export function getAccessibleNodes(user: User): Node[] {
  return getAccessibleNodesFromLists(user, plans, nodes);
}

export function getAccessibleNodesFromLists(
  user: User,
  sourcePlans: Plan[],
  sourceNodes: Node[],
): Node[] {
  const plan = getPlanByIdFromPlans(user.planId, sourcePlans);

  if (!plan || user.status === "banned" || user.status === "pending") {
    return [];
  }

  if (!isUserInServiceWindow(user)) {
    return [];
  }

  return sourceNodes
    .filter((node) => node.status === "online")
    .filter((node) => plan.nodeGroups.includes(node.nodeGroup))
    .sort((a, b) => a.sort - b.sort);
}

export function getAccessibleNodesFromStore(user: User, store: AppStore) {
  return getAccessibleNodesFromLists(user, store.plans, store.nodes);
}

export function isUserInServiceWindow(user: User) {
  if (user.status === "active") {
    return true;
  }

  const expiration = new Date(user.expirationTime).getTime();
  const graceEnd = expiration + gracePeriodDays * 24 * 60 * 60 * 1000;

  return user.status === "expired" && Date.now() <= graceEnd;
}

export function canAcceptNewConnection(user: User) {
  return canAcceptNewConnectionWithPlans(user, plans);
}

export function canAcceptNewConnectionWithPlans(user: User, sourcePlans: Plan[]) {
  const plan = getPlanByIdFromPlans(user.planId, sourcePlans);

  if (!plan || !isUserInServiceWindow(user)) {
    return {
      allowed: false,
      reason: "订阅已过期或账号不可用",
      limit: 0,
      current: user.onlineIps.length,
    };
  }

  return {
    allowed: user.onlineIps.length < plan.onlineIpLimit,
    reason:
      user.onlineIps.length < plan.onlineIpLimit
        ? "允许新连接"
        : "在线 IP 数已达到套餐上限",
    limit: plan.onlineIpLimit,
    current: user.onlineIps.length,
  };
}

export function renewExpiration(currentExpiration: string, durationDays: number) {
  const now = Date.now();
  const current = new Date(currentExpiration).getTime();
  const base = Math.max(now, current);
  const renewed = new Date(base + durationDays * 24 * 60 * 60 * 1000);

  return renewed.toISOString();
}

export function getAdminOverview() {
  const onlineNodes = nodes.filter((node) => node.status === "online").length;
  const activeUsers = users.filter((user) => user.status === "active").length;
  const paidRevenue = orders
    .filter((order) => order.status === "paid")
    .reduce((sum, order) => sum + order.amountCny, 0);
  const avgLoad =
    nodes.reduce((sum, node) => sum + node.load, 0) / Math.max(nodes.length, 1);

  return {
    activeUsers,
    paidRevenue,
    onlineNodes,
    avgLoad: Math.round(avgLoad),
    pendingTickets: tickets.filter((ticket) => ticket.status !== "resolved")
      .length,
    lockedDedicatedIps: dedicatedIps.filter((ip) => ip.status === "locked")
      .length,
    recentOrders: orders,
    users,
    nodes,
    plans,
    dedicatedIps,
  };
}

export function visiblePlans(): Plan[] {
  return plans.filter((plan) => plan.visible).sort((a, b) => a.sort - b.sort);
}

export async function visiblePlansFromStore(): Promise<Plan[]> {
  const store = await readStore();
  return store.plans
    .filter((plan) => plan.visible)
    .sort((a, b) => a.sort - b.sort);
}

export async function getAdminOverviewFromStore() {
  const store = await readStore();
  const onlineNodes = store.nodes.filter((node) => node.status === "online").length;
  const activeUsers = store.users.filter((user) => user.status === "active").length;
  const paidRevenue = store.orders
    .filter((order) => order.status === "paid")
    .reduce((sum, order) => sum + order.amountCny, 0);
  const avgLoad =
    store.nodes.reduce((sum, node) => sum + node.load, 0) /
    Math.max(store.nodes.length, 1);

  return {
    activeUsers,
    paidRevenue,
    onlineNodes,
    avgLoad: Math.round(avgLoad),
    pendingTickets: store.tickets.filter((ticket) => ticket.status !== "resolved")
      .length,
    lockedDedicatedIps: store.dedicatedIps.filter((ip) => ip.status === "locked")
      .length,
    recentOrders: store.orders,
    users: store.users,
    nodes: store.nodes,
    plans: store.plans,
    dedicatedIps: store.dedicatedIps,
    settings: store.settings,
  };
}
