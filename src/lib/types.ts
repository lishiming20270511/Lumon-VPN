export type UserStatus = "active" | "expired" | "banned" | "pending";
export type UserRole = "user" | "admin" | "support";
export type PlanType =
  | "monthly"
  | "quarterly"
  | "semi_annual"
  | "yearly"
  | "dedicated_ip"
  | "limited_time";
export type Protocol = "vless_reality" | "hysteria2" | "tuic_reserved";
export type NodeStatus = "online" | "maintenance" | "offline";
export type OrderStatus =
  | "pending"
  | "paid"
  | "expired"
  | "cancelled"
  | "refunded";
export type DedicatedIpStatus = "available" | "locked" | "expired";
export type TicketStatus = "open" | "pending" | "resolved" | "closed";

export type Plan = {
  id: string;
  name: string;
  type: PlanType;
  priceUsd: number;
  priceCny: number;
  durationDays: number;
  trafficGb: number | null;
  onlineIpLimit: number;
  nodeGroups: string[];
  speedLevel: string;
  netflix: boolean;
  aiServices: boolean;
  p2p: boolean;
  visible: boolean;
  sort: number;
  highlight?: string;
};

export type Node = {
  id: string;
  name: string;
  region: string;
  city: string;
  ipAddress: string;
  domain: string;
  protocol: Protocol;
  port: number;
  status: NodeStatus;
  onlineUsers: number;
  load: number;
  nodeGroup: string;
  sort: number;
  supportsAi: boolean;
  supportsNetflix: boolean;
  isDedicated: boolean;
};

export type User = {
  id: string;
  email: string;
  nickname: string;
  role: UserRole;
  planId: string;
  expirationTime: string;
  trafficUsedGb: number;
  status: UserStatus;
  onlineIps: string[];
  createdAt: string;
  subscriptionToken: string;
};

export type Order = {
  id: string;
  userId: string;
  planId: string;
  amountCny: number;
  method: "alipay" | "stripe_reserved" | "paypal_reserved";
  status: OrderStatus;
  autoRenewalReserved: boolean;
  createdAt: string;
  paidAt?: string;
};

export type DedicatedIp = {
  id: string;
  nodeId: string;
  userId?: string;
  expirationTime?: string;
  status: DedicatedIpStatus;
  region: string;
  ipAddress: string;
  priceCny: number;
};

export type Ticket = {
  id: string;
  userId: string;
  subject: string;
  status: TicketStatus;
  createdAt: string;
};

export type SiteSettings = {
  portalDomain: string;
  rootDomain: string;
  nodeDomainPattern: string;
  paymentMethod: "alipay";
  adminUsername: string;
  passwordRule: string;
  supportQq: string;
  supportWechat: string;
  supportWidgetProvider: string;
  supportWidgetScript: string;
};

export type AppStore = {
  plans: Plan[];
  nodes: Node[];
  users: User[];
  orders: Order[];
  dedicatedIps: DedicatedIp[];
  tickets: Ticket[];
  settings: SiteSettings;
};
