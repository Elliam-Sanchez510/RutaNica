import { getMyReservations } from "@/app/[locale]/(sites)/actions/mis-reservaciones/getMyReservations";
import { NextResponse } from "next/server";

export async function GET() {
  const reservations = await getMyReservations();
  return NextResponse.json(reservations);
}
