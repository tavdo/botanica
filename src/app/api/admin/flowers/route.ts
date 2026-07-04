import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession, COOKIE_NAME } from "@/lib/auth";
import { getFlowers, saveFlowers } from "@/lib/store";
import type { Flower } from "@/types/database";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

async function isAuthed(request: NextRequest) {
  return verifyAdminSession(request.cookies.get(COOKIE_NAME)?.value);
}

export async function GET(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  return NextResponse.json(await getFlowers());
}

export async function POST(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  const body = (await request.json()) as Partial<Flower> & { id?: string };
  const flowers = await getFlowers();

  if (body.id) {
    const index = flowers.findIndex((f) => f.id === body.id);
    if (index === -1) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    flowers[index] = { ...flowers[index], ...body } as Flower;
  } else {
    flowers.push({
      id: crypto.randomUUID(),
      name_ka: body.name_ka!,
      price_per_stem: body.price_per_stem!,
      image_url: body.image_url ?? null,
      in_stock: body.in_stock ?? true,
      created_at: new Date().toISOString(),
    });
  }

  await saveFlowers(flowers);
  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  const { id } = await request.json();
  const flowers = await getFlowers();
  await saveFlowers(flowers.filter((f) => f.id !== id));
  return NextResponse.json({ success: true });
}
