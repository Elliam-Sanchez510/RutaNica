"use server";

import prisma from "@/lib/db";
import { createUserSession } from "@/lib/session";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
// import { createSession } from "@/lib/session";

export async function loginUser(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
        throw new Error("Por favor ingresa todos los campos.");
    }

    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        throw new Error("Usuario no encontrado.");
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
        throw new Error("Contraseña incorrecta.");
    }

    // ✅ Crea la cookie de sesión
    await createUserSession({
        id: user.id,
        name: user.name || "",
        email: user.email || "",
        role: user.role,
    });

    redirect("/");
}
