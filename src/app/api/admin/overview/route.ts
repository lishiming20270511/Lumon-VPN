import { getAdminOverviewFromStore } from "@/lib/business";
import { ok } from "@/lib/api";

export async function GET() {
  return ok(await getAdminOverviewFromStore());
}
