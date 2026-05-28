import { fail, ok } from "@/lib/api";
import { getPasswordRuleMessage, isValidAdminPassword } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { email?: string; code?: string; password?: string; nickname?: string }
    | null;

  if (!body?.email || !body.password || !body.code) {
    return fail("请输入邮箱、验证码和密码", 422);
  }

  if (!isValidAdminPassword(body.password)) {
    return fail(getPasswordRuleMessage(), 422);
  }

  return ok(
    {
      id: `usr_${Date.now()}`,
      email: body.email,
      nickname: body.nickname || "新用户",
      status: "pending",
      message: "注册成功，等待邮箱验证完成后激活",
    },
    { status: 201 },
  );
}
