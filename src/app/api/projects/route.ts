import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { createProjectSchema } from "@/lib/validations/project";
import { getMergedProjects } from "@/data/project-content";
import { getAllProjects } from "@/data/projects";

export const dynamic = "force-dynamic";

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Lists every project — registry and admin-created — so the property editor can link listings. */
export async function GET() {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;

    const projects = await getMergedProjects();
    return NextResponse.json(projects.map((p) => ({ slug: p.slug, name: p.name, url: p.url })));
  } catch (error) {
    console.error("Projects list error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Failed to list projects" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;

    const body = await request.json().catch(() => null);
    const parsed = createProjectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data", details: parsed.error.format() }, { status: 400 });
    }

    const registrySlugs = new Set(getAllProjects().map((p) => p.slug));
    const base = slugify(parsed.data.name) || "project";
    let slug = base;
    for (
      let i = 2;
      registrySlugs.has(slug) || (await prisma.project.findUnique({ where: { slug } }));
      i += 1
    ) {
      slug = `${base}-${i}`;
    }

    const created = await prisma.project.create({
      data: {
        slug,
        name: parsed.data.name,
        location: parsed.data.location || null,
        summary: parsed.data.summary || null,
        progress: [],
        siteMedia: { clips: [], photos: [] },
      },
    });
    return NextResponse.json({ slug: created.slug }, { status: 201 });
  } catch (error) {
    console.error("Project create error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
