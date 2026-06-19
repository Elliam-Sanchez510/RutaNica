"use server";

import prisma from "@/lib/db";
import { createUserSession } from "@/lib/session";
import bcrypt from "bcryptjs";
// import { createSession } from "@/lib/session";

export async function loginUser(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
        return { error: "Por favor ingresa todos los campos." };
    }

    const user = await prisma.user.findUnique({
        where: { email },
        include: { role: true },
    });

    if (!user || !user.role) {
        return { error: "Usuario no encontrado." };
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
        return { error: "Contraseña incorrecta." };
    }

    // ✅ Crea la cookie de sesión
    await createUserSession({
        id: user.id,
        name: user.name || "",
        email: user.email || "",
        role: user.role.roleName,
        image: user.image,
    });

    return { success: true, name: user.name, role: user.role.roleName };
}
