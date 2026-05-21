"use server";

import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";

export interface UserSession {
  id: number;
  name: string;
  email: string;
  role: string;
  image?: string | null;
}

const SECRET_KEY = new TextEncoder().encode(process.env.AUTH_SECRET || "clave_super_secreta");
const COOKIE_NAME = "user_session";
const ADMIN_COOKIE_NAME = "admin_session";

// Obtener usuario autenticado desde la cookie
export async function getUserSession() {
    const token = (await cookies()).get(COOKIE_NAME)?.value;
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, SECRET_KEY);
        return payload.user as UserSession;
    } catch {
        return null;
    }
}

// Obtener sesión de administrador
export async function getAdminSession() {
    const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, SECRET_KEY);
        const user = payload.user as UserSession;
        
        // Verificación estricta de rol Admin
        if (user.role !== "Admin") return null;
        
        return user;
    } catch {
        return null;
    }
}

// Cerrar sesión
export async function logoutUser() {
    (await cookies()).delete(COOKIE_NAME);
}

// Cerrar sesión admin
export async function logoutAdmin() {
    (await cookies()).delete(ADMIN_COOKIE_NAME);
}

// Crear sesión después del login (público)
export async function createUserSession(user: UserSession) {
    const token = await new SignJWT({ user })
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("7d")
        .sign(SECRET_KEY);

    (await cookies()).set(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 días
    });
}

// Crear sesión admin
export async function createAdminSession(user: UserSession) {
    const token = await new SignJWT({ user })
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("1d") // Sesión admin más corta por seguridad
        .sign(SECRET_KEY);

    (await cookies()).set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24, // 1 día
    });
}
