import { requireAdmin } from "@/lib/auth-utils";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminStats } from "@/components/admin/admin-stats";
import { AdminTicketsList } from "@/components/admin/admin-tickets-list";
import { AuthSessionProvider } from "@/components/providers/session-provider";

export default async function AdminPage() {
  const user = await requireAdmin();

  return (
    <AuthSessionProvider>
      <div className="min-h-screen bg-gradient-to-b from-[#EA2264]/0 to-[#F78D60]/0">
        <AdminHeader user={user} />
        <main className="w-full mx-auto pb-8 space-y-8">
          <AdminStats />
          <div className="container max-w-7xl mx-auto">
            <AdminTicketsList />
          </div>
        </main>
      </div>
    </AuthSessionProvider>
  );
}
