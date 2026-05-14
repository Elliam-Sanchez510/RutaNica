import { NextResponse } from "next/server";
import { getMyReservations } from "@/app/(sites)/actions/getMyReservations";

export async function GET() {
  const reservations = await getMyReservations();
  return NextResponse.json(reservations);
}
