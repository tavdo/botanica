import { v2 as cloudinary } from "cloudinary";

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

function getCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  return cloudinary;
}

const DATA_PREFIX = "botanica/data";

export async function uploadImage(
  buffer: Buffer,
  folder = "botanica/bouquets"
): Promise<string> {
  const cld = getCloudinary();
  return new Promise((resolve, reject) => {
    cld.uploader
      .upload_stream(
        { folder, resource_type: "image" },
        (error, result) => {
          if (error || !result) reject(error || new Error("Upload failed"));
          else resolve(result.secure_url);
        }
      )
      .end(buffer);
  });
}

export async function fetchJsonFromCloud<T>(name: string): Promise<T | null> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return null;

  const url = `https://res.cloudinary.com/${cloudName}/raw/upload/${DATA_PREFIX}/${name}.json`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function saveJsonToCloud<T>(name: string, data: T): Promise<void> {
  const cld = getCloudinary();
  const json = JSON.stringify(data, null, 2);
  await cld.uploader.upload(json, {
    resource_type: "raw",
    public_id: `${DATA_PREFIX}/${name}`,
    overwrite: true,
  });
}

export function getCloudinaryCloudName(): string | undefined {
  return process.env.CLOUDINARY_CLOUD_NAME;
}
