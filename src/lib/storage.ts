import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export function isBlobStorageConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

/**
 * Uploads a file to Vercel Blob when BLOB_READ_WRITE_TOKEN is configured
 * (production/Vercel), otherwise falls back to writing into
 * /public/uploads so local development works without a Blob store.
 */
export async function uploadFile(filename: string, buffer: Buffer, contentType: string) {
  if (isBlobStorageConfigured()) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`uploads/${filename}`, buffer, {
      access: "public",
      contentType,
      addRandomSuffix: false,
    });
    return blob.url;
  }

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, filename), buffer);
  return `/uploads/${filename}`;
}
