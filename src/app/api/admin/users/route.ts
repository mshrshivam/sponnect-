import { NextResponse } from "next/server";

// Admin users endpoint removed — authentication system is no longer part of the project.
export async function GET() {
  return NextResponse.json({ error: "Not found" }, { status: 404 });
}


