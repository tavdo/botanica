import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession, COOKIE_NAME } from "@/lib/auth";
import { getSettings, saveSettings } from "@/lib/store";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

async function isAuthed(request: NextRequest) {
  return verifyAdminSession(request.cookies.get(COOKIE_NAME)?.value);
}

export async function GET(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  return NextResponse.json(await getSettings());
}

export async function PUT(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  const settings = await request.json();
  await saveSettings(settings);
  return NextResponse.json({ success: true });
}
