import { NextResponse } from "next/server";

// Authentication/OTP removed. This endpoint intentionally returns 404.
export async function POST() {
  return NextResponse.json({ error: "Not found" }, { status: 404 });
}


