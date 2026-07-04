import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession, COOKIE_NAME } from "@/lib/auth";
import { getBouquets, saveBouquets } from "@/lib/store";
import type { Bouquet } from "@/types/database";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

async function isAuthed(request: NextRequest) {
  return verifyAdminSession(request.cookies.get(COOKIE_NAME)?.value);
}

export async function GET(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  return NextResponse.json(await getBouquets());
}

export async function POST(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  const body = (await request.json()) as Partial<Bouquet> & { id?: string };
  const bouquets = await getBouquets();

  if (body.id) {
    const index = bouquets.findIndex((b) => b.id === body.id);
    if (index === -1) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    bouquets[index] = { ...bouquets[index], ...body } as Bouquet;
  } else {
    bouquets.unshift({
      id: crypto.randomUUID(),
      name_ka: body.name_ka!,
      description_ka: body.description_ka ?? null,
      price: body.price!,
      image_urls: body.image_urls ?? [],
      occasion: body.occasion ?? null,
      active: body.active ?? true,
      created_at: new Date().toISOString(),
    });
  }

  await saveBouquets(bouquets);
  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  const { id } = await request.json();
  const bouquets = await getBouquets();
  await saveBouquets(bouquets.filter((b) => b.id !== id));
  return NextResponse.json({ success: true });
}
