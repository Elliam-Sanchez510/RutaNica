import { getAdminSession, logoutAdmin } from "@/lib/session";
import { redirect } from "next/navigation";
import { AdminShell } from "./AdminShell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getAdminSession();

  // Verificación estricta de sesión administrativa
  if (!user) {
    redirect("/admin/login");
  }

  async function handleLogout() {
    "use server";
    await logoutAdmin();
    redirect("/admin/login");
  }

  return (
    <AdminShell user={user} logoutAction={handleLogout}>
      {children}
    </AdminShell>
  );
}
