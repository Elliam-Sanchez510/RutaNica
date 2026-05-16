"use server";

import prisma from "@/lib/db";
import { createAdminSession } from "@/lib/session";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function loginAdmin(prevState: any, formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
        return { error: "Por favor ingresa todos los campos." };
    }

    try {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user || !user.password) {
            return { error: "Credenciales de administrador inválidas." };
        }

        // Verificación estricta de rol ADMIN
        if (user.role !== "ADMIN") {
            return { error: "No tienes permisos de administrador." };
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            return { error: "Credenciales de administrador inválidas." };
        }

        // ✅ Crea la cookie de sesión administrativa
        await createAdminSession({
            id: user.id,
            name: user.name || "Admin",
            email: user.email || "",
            role: user.role,
            image: user.image,
        });
        
        return { success: true };
    } catch (error) {
        console.error("Login Admin Error:", error);
        return { error: "Algo salió mal. Inténtalo de nuevo." };
    }
}
