import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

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
    const buf = await readFile(vm.audioPath);
    return new NextResponse(buf, {
      headers: {
        "Content-Type": vm.mimeType,
        "Content-Disposition": `inline; filename="${vm.referenceId}.webm"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Audio file missing" }, { status: 404 });
  }
}
