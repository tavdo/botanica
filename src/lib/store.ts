import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import {
  fetchJsonFromCloud,
  saveJsonToCloud,
  isCloudinaryConfigured,
} from "@/lib/cloudinary";
import type { Bouquet, Flower, Order } from "@/types/database";

const DATA_DIR = join(process.cwd(), "data");

type Settings = Record<string, string>;

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

async function readJson<T>(name: string, fallback: T): Promise<T> {
  if (isCloudinaryConfigured()) {
    const remote = await fetchJsonFromCloud<T>(name);
    if (remote !== null) return remote;
  }

  const filePath = join(DATA_DIR, `${name}.json`);
  if (existsSync(filePath)) {
    return JSON.parse(readFileSync(filePath, "utf8")) as T;
  }
  return fallback;
}

async function writeJson<T>(name: string, data: T): Promise<void> {
  if (isCloudinaryConfigured()) {
    await saveJsonToCloud(name, data);
  }
  ensureDataDir();
  writeFileSync(
    join(DATA_DIR, `${name}.json`),
    JSON.stringify(data, null, 2),
    "utf8"
  );
}

export async function getFlowers(): Promise<Flower[]> {
  return readJson<Flower[]>("flowers", []);
}

export async function saveFlowers(flowers: Flower[]): Promise<void> {
  await writeJson("flowers", flowers);
}

export async function getBouquets(): Promise<Bouquet[]> {
  return readJson<Bouquet[]>("bouquets", []);
}

export async function saveBouquets(bouquets: Bouquet[]): Promise<void> {
  await writeJson("bouquets", bouquets);
}

export async function getOrders(): Promise<Order[]> {
  return readJson<Order[]>("orders", []);
}

export async function saveOrders(orders: Order[]): Promise<void> {
  await writeJson("orders", orders);
}

export async function getOrderById(id: string): Promise<Order | null> {
  const orders = await getOrders();
  return orders.find((o) => o.id === id) || null;
}

export async function createOrder(
  order: Omit<Order, "id" | "created_at">
): Promise<Order> {
  const orders = await getOrders();
  const newOrder: Order = {
    ...order,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  orders.unshift(newOrder);
  await saveOrders(orders);
  return newOrder;
}

export async function updateOrder(
  id: string,
  updates: Partial<Order>
): Promise<Order | null> {
  const orders = await getOrders();
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) return null;
  orders[index] = { ...orders[index], ...updates };
  await saveOrders(orders);
  return orders[index];
}

export async function getSettings(): Promise<Settings> {
  return readJson<Settings>("settings", {
    delivery_fee: "10",
    minimum_order_amount: "30",
  });
}

export async function saveSettings(settings: Settings): Promise<void> {
  await writeJson("settings", settings);
}
