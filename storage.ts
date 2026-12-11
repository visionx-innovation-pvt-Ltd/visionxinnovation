import { get, put } from "@vercel/blob";

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export async function uploadPrivateFile(params: {
  pathname: string;
  file: File;
}): Promise<{ url: string; sizeBytes: number }> {
  if (!isBlobConfigured()) {
    throw new Error("Vercel Blob storage is not configured");
  }

  const blob = await put(params.pathname, params.file, {
    access: "private",
    addRandomSuffix: true,
    contentType: params.file.type || "application/octet-stream",
  });

  return {
    url: blob.url,
    sizeBytes: params.file.size,
  };
}

export async function readPrivateFile(url: string) {
  if (!isBlobConfigured()) {
    throw new Error("Vercel Blob storage is not configured");
  }

  return get(url, {
    access: "private",
    useCache: false,
  });
}
