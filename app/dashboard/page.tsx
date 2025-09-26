// app/dashboard/page.tsx
import { requireAuth } from "@/lib/auth-utils";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import TicketsList from "@/components/dashboard/tickets-list";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { AuthSessionProvider } from "@/components/providers/session-provider";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const user = await requireAuth();

  let tickets: any[] | undefined = [];

  try {
    // Use Prisma directly instead of HTTP fetch
    tickets = await prisma.ticket.findMany({
      where: { clientId: user.id },
      include: {
        client: true,
        payments: true,
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Failed to fetch tickets:", error);
    tickets = [];
  }

  return (
    <AuthSessionProvider>
      <div className="min-h-screen bg-gradient-to-b from-[#0D1164]/20 to-[#F78D60]/40">
        <DashboardHeader user={user} />
        <main className="w-full py-4 sm:py-6 space-y-6 sm:space-y-8 px-3 sm:px-4 lg:px-6 container mx-auto max-w-7xl">
          <DashboardStats userId={user.id} />
          <TicketsList tickets={tickets} />
        </main>
      </div>
    </AuthSessionProvider>
  );
}