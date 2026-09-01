"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function deleteActivity(id: number) {
  await prisma.activity.delete({ where: { id } });
  revalidatePath("/admin/actividades");
}
