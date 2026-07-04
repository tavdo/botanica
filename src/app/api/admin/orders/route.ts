import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession, COOKIE_NAME } from "@/lib/auth";
import { getOrders, updateOrder } from "@/lib/store";
import type { OrderStatus } from "@/types/database";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

async function isAuthed(request: NextRequest) {
  return verifyAdminSession(request.cookies.get(COOKIE_NAME)?.value);
}

export async function GET(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  const status = request.nextUrl.searchParams.get("status");
  let orders = await getOrders();
  if (status) {
    orders = orders.filter((o) => o.status === status);
  }
  return NextResponse.json(orders);
}

export async function PATCH(request: NextRequest) {
  if (!(await isAuthed(request))) return unauthorized();
  const { id, status } = (await request.json()) as {
    id: string;
    status: OrderStatus;
  };
  const order = await updateOrder(id, { status });
  if (!order) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(order);
}
