import { NextResponse } from "next/server";

// Authentication system removed. Keep this route as a 404 to avoid client errors.
export async function GET() {
  return NextResponse.json({ error: "Not found" }, { status: 404 });
}


