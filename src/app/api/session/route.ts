import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/session";

export async function GET() {
  const user = await getUserSession();
  return NextResponse.json({ user: user ?? null });
}
