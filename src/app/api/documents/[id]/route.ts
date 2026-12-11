import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { readPrivateFile } from "@/lib/storage";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const doc = await prisma.projectDocument.findUnique({
    where: { id },
    include: { projectRequest: true },
  });
  if (!doc) {
    return NextResponse.json({ error: "Document not found" }, { status: 404 });
  }
  if (
    user.role !== "ADMIN" &&
    doc.projectRequest.userId !== user.id &&
    doc.projectRequest.customerEmail !== user.email
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const blob = await readPrivateFile(doc.storedPath);
    if (!blob || blob.statusCode !== 200) {
      return NextResponse.json({ error: "File unavailable" }, { status: 404 });
    }
    return new NextResponse(blob.stream, {
      headers: {
        "Content-Type": doc.mimeType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(
          doc.fileName
        )}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "File unavailable" }, { status: 404 });
  }
}
