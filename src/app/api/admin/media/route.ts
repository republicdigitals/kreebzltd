import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth-guard";
import { listMedia, deleteMedia } from "@/lib/storage";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;

    const offset = Number(request.nextUrl.searchParams.get("offset") ?? 0);
    const { items, error } = await listMedia(200, Number.isFinite(offset) ? offset : 0);
    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }
    return NextResponse.json({ items });
  } catch (error) {
    console.error("Media list error:", error);
    return NextResponse.json({ error: "Failed to list media" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;

    const { name } = await request.json();
    if (typeof name !== "string" || !name || name.includes("..") || name.length > 300) {
      return NextResponse.json({ error: "Invalid file name" }, { status: 400 });
    }
    // Refuse to delete files still referenced by live content — listings,
    // jets and projects would otherwise render broken images.
    const [properties, jets, projects] = await Promise.all([
      prisma.property.findMany({
        select: { id: true, address: true, image: true, gallery: true, floorPlans: true },
      }),
      prisma.jet.findMany({ select: { id: true, name: true, image: true } }),
      prisma.project.findMany({ select: { id: true, name: true, progress: true, siteMedia: true, assets: true } }),
    ]);
    const usedBy: string[] = [];
    for (const prop of properties) {
      if (JSON.stringify([prop.image, prop.gallery, prop.floorPlans]).includes(name)) {
        usedBy.push(`listing "${prop.address}"`);
      }
    }
    for (const jet of jets) {
      if (jet.image?.includes(name)) usedBy.push(`jet "${jet.name}"`);
    }
    for (const project of projects) {
      if (JSON.stringify([project.progress, project.siteMedia, project.assets]).includes(name)) {
        usedBy.push(`project "${project.name}"`);
      }
    }
    if (usedBy.length > 0) {
      return NextResponse.json(
        { error: `In use by ${usedBy.slice(0, 3).join(", ")}${usedBy.length > 3 ? ` and ${usedBy.length - 3} more` : ""}. Remove it there first.` },
        { status: 409 }
      );
    }

    const { error } = await deleteMedia(name);
    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Media delete error:", error);
    return NextResponse.json({ error: "Failed to delete media" }, { status: 500 });
  }
}
