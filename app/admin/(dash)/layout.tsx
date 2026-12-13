import { requireAdmin } from "@/lib/server/admin-auth";
import { dbEnabled } from "@/lib/server/db";
import { getRange } from "@/lib/server/admin-range";
import { AdminNav, RangeBar } from "@/components/admin/client";
import { SetupScreen } from "@/components/admin/ui";
import { cookies } from "next/headers";

export default async function DashLayout({ children }: LayoutProps<"/admin">) {
  await requireAdmin();
  const r = await getRange();
  const c = await cookies();
  return (
    <div className="flex">
      <AdminNav />
      <div className="min-w-0 flex-1 px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-10 lg:pt-8">
        <div className="mx-auto max-w-6xl">
          {dbEnabled() ? (
            <>
              <RangeBar range={r.key} test={r.test} label={r.label} from={c.get("ff_adm_from")?.value} to={c.get("ff_adm_to")?.value} />
              {children}
            </>
          ) : <SetupScreen />}
        </div>
      </div>
    </div>
  );
}
