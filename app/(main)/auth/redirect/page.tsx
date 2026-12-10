import { redirect } from "next/navigation";
import prisma from "@/utils/prisma";
import { getSession } from "@/lib/auth-guard";

export default async function AuthRedirectPage() {
  const session = await getSession();

  if (!session?.user) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      role: true,
      status: true,
      hospitalId: true,
      hospital: {
        select: {
          status: true,
        },
      },
    },
  });

  if (!user || user.status !== "ACTIVE") {
    redirect("/login?error=inactive");
  }

  if (user.role === "SUPER_ADMIN") {
    redirect("/super-admin");
  }

  if (user.role === "HOSPITAL_ADMIN") {
    if (!user.hospitalId || user.hospital?.status !== "ACTIVE") {
      redirect("/login?error=inactive");
    }

    redirect("/hospital");
  }

  redirect("/login");
}
