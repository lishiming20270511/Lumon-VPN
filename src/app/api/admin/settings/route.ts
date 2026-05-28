import { fail, ok } from "@/lib/api";
import { readStore, updateSettings } from "@/lib/store";
import type { SiteSettings } from "@/lib/types";

export async function GET() {
  const store = await readStore();
  return ok(store.settings);
}

export async function PUT(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | Partial<SiteSettings>
    | null;

  if (!body) {
    return fail("配置参数无效", 422);
  }

  if (body.adminUsername !== undefined && body.adminUsername.trim().length < 3) {
    return fail("管理员账号至少 3 个字符", 422);
  }

  return ok(await updateSettings(body));
}
