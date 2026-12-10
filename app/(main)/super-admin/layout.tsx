import { requireSuperAdmin } from "@/lib/auth-guard";

export const instant = false;

export default async function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireSuperAdmin();

  return <>{children}</>;
}
