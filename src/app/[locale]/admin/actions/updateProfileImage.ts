"use server";

import prisma from "@/lib/db";
import { createAdminSession, createUserSession, getAdminSession, getUserSession } from "@/lib/session";

async function persistProfileImage(userId: number, image: string) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { image },
    include: { role: true },
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role.roleName,
    image: user.image,
  };
}

export async function updateUserProfileImage(image: string) {
  const sessionUser = await getUserSession();

  if (!sessionUser) {
    throw new Error("No autenticado");
  }

  if (!image) {
    throw new Error("La imagen es obligatoria");
  }

  const sessionPayload = await persistProfileImage(sessionUser.id, image);

  await createUserSession(sessionPayload);

  return { success: true, image: sessionPayload.image };
}

export async function updateAdminProfileImage(image: string) {
  const sessionUser = await getAdminSession();

  if (!sessionUser) {
    throw new Error("No autenticado");
  }

  if (!image) {
    throw new Error("La imagen es obligatoria");
  }

  const sessionPayload = await persistProfileImage(sessionUser.id, image);

  await createAdminSession(sessionPayload);

  return { success: true, image: sessionPayload.image };
}
