"use server";

import prisma from "@/lib/db";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function registerUser(formData: FormData) {
    const name = formData.get("fullName")?.toString();
    const email = formData.get("email")?.toString();
    const password = formData.get("password")?.toString();

    if (!name || !email || !password) {
        return { error: "Todos los campos son obligatorios." };
    }

    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        return { error: "El correo ya está registrado." };
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Obtener rol 'User'
    const userRole = await prisma.role.findUnique({
        where: { roleName: "User" },
    });

    if (!userRole) {
        return { error: "El rol de usuario no existe en la base de datos." };
    }

    // Crear usuario
    await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            roleId: userRole.id,
        },
    });

    // Redirigir automáticamente al login
    redirect("/login");
}
