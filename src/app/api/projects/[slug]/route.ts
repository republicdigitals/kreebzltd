import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { revalidatePath } from "next/cache";
import { updateProjectSchema } from "@/lib/validations/project";
import { getProjectBySlug } from "@/data/projects";
import { getProjectContent } from "@/data/project-content";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;

    const { slug } = await params;
    const project = getProjectBySlug(slug);
    const row = await prisma.project.findUnique({ where: { slug } });
    if (!project && !row) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const content = await getProjectContent(slug);
    return NextResponse.json({
      slug,
      name: row?.name ?? project?.name ?? slug,
      url: project?.url ?? `/developments/${slug}`,
      ...content,
    });
  } catch (error) {
    console.error("Project fetch error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Failed to fetch project" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;

    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) {
      const existing = await prisma.project.findUnique({ where: { slug } });
      if (!existing) {
        return NextResponse.json({ error: "Project not found" }, { status: 404 });
      }
    }

    const body = await request.json();
    const parsed = updateProjectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data", details: parsed.error.format() }, { status: 400 });
    }

    const updated = await prisma.project.upsert({
      where: { slug },
      update: {
        ...(parsed.data.name ? { name: parsed.data.name } : {}),
        ...(parsed.data.status !== undefined ? { status: parsed.data.status || null } : {}),
        progress: parsed.data.progress,
        siteMedia: parsed.data.siteMedia,
        ...(parsed.data.assets ? { assets: parsed.data.assets } : {}),
      },
      create: {
        slug,
        name: parsed.data.name ?? project?.name ?? slug,
        ...(parsed.data.status !== undefined ? { status: parsed.data.status || null } : {}),
        progress: parsed.data.progress,
        siteMedia: parsed.data.siteMedia,
        ...(parsed.data.assets ? { assets: parsed.data.assets } : {}),
      },
    });

    revalidatePath(project?.url ?? `/developments/${slug}`);
    revalidatePath("/developments");
    revalidatePath("/properties");
    return NextResponse.json(updated);
  } catch (error) {
    console.error("Project update error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}
