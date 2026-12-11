import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { readPrivateFile } from "@/lib/storage";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const { id } = await context.params;
  const vm = await prisma.voiceMessage.findUnique({ where: { id } });
  if (!vm) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  try {
    const blob = await readPrivateFile(vm.audioPath);
    if (!blob || blob.statusCode !== 200) {
      return NextResponse.json({ error: "Audio file missing" }, { status: 404 });
    }
    return new NextResponse(blob.stream, {
      headers: {
        "Content-Type": vm.mimeType,
        "Content-Disposition": `inline; filename="${vm.referenceId}.webm"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Audio file missing" }, { status: 404 });
  }
}
