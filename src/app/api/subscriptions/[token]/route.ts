import {
  getAccessibleNodesFromStore,
  getPlanByIdFromPlans,
  isUserInServiceWindow,
} from "@/lib/business";
import { fail } from "@/lib/api";
import {
  buildClashProfile,
  buildShadowrocketSubscription,
} from "@/lib/subscription";
import { readStore } from "@/lib/store";

type Params = {
  params: Promise<{
    token: string;
  }>;
};

export async function GET(request: Request, { params }: Params) {
  const { token } = await params;
  const store = await readStore();
  const user = store.users.find((item) => item.subscriptionToken === token);

  if (!user) {
    return fail("订阅不存在或 Token 已重置", 404);
  }

  if (!isUserInServiceWindow(user)) {
    return fail("订阅已过期，请续费后恢复节点访问", 403);
  }

  const url = new URL(request.url);
  const client = url.searchParams.get("client") || "shadowrocket";
  const plan = getPlanByIdFromPlans(user.planId, store.plans);
  const accessibleNodes = getAccessibleNodesFromStore(user, store);
  const total = (plan?.trafficGb ?? 999999) * 1024 ** 3;
  const upload = Math.round(user.trafficUsedGb * 1024 ** 3);
  const expire = Math.floor(new Date(user.expirationTime).getTime() / 1000);

  if (client === "clash") {
    return new Response(buildClashProfile(accessibleNodes, user), {
      headers: {
        "Content-Type": "text/yaml; charset=utf-8",
        "Profile-Title": "Lumena AI Studio VPN",
        "Subscription-Userinfo": `upload=${upload}; download=0; total=${total}; expire=${expire}`,
      },
    });
  }

  return new Response(buildShadowrocketSubscription(accessibleNodes, user), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Profile-Title": "Lumena AI Studio VPN",
      "Subscription-Userinfo": `upload=${upload}; download=0; total=${total}; expire=${expire}`,
    },
  });
}
