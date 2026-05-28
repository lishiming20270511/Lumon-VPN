import { fail, ok } from "@/lib/api";
import { isValidAdminPassword } from "@/lib/auth";
import { readStore } from "@/lib/store";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { email?: string; password?: string }
    | null;

  if (!body?.email || !body.password) {
    return fail("请输入邮箱和密码", 422);
  }

  const store = await readStore();
  const adminUsername = process.env.ADMIN_USERNAME || store.settings.adminUsername;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (body.email === adminUsername) {
    if (!adminPassword) {
      return fail("服务器未配置管理员密码", 500);
    }

    if (!isValidAdminPassword(adminPassword)) {
      return fail("服务器管理员密码不符合规则", 500);
    }

    if (body.password !== adminPassword) {
      return fail("账号不存在或密码错误", 401);
    }

    return ok({
      token: `demo.admin.${Buffer.from(adminUsername).toString("base64url")}`,
      user: {
        id: "admin",
        email: adminUsername,
        nickname: "管理员",
        role: "admin",
        status: "active",
      },
    });
  }

  const user = store.users.find((item) => item.email === body.email);

  if (!user) {
    return fail("账号不存在或密码错误", 401);
  }

  return ok({
    token: `demo.jwt.${Buffer.from(user.id).toString("base64url")}`,
    user: {
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      role: user.role,
      status: user.status,
    },
  });
}
