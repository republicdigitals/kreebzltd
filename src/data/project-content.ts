import prisma from "@/lib/prisma";
import { FILE_PROJECT_CONTENT, FILE_PROJECT_ASSETS, getAllProjects, type ProjectAssets, type ProjectContent, type ProjectRef } from "./projects";

export type { ProjectContent, ProjectAssets };

type DbAssets = Partial<{
  heroImage: string;
  heroImageLabel: string;
  cardImage: string;
  detailImage: string;
  video: string;
  videoPoster: string;
  renders: { src: string; label: string }[];
  floorImages: Record<string, string>;
}>;

/**
 * Merge DB asset overrides over the file defaults.
 * A key present in the DB wins even when empty — an empty string or empty
 * list is a deliberate admin removal, not a missing value.
 */
export function mergeProjectAssets(db: unknown, slug: string): ProjectAssets {
  const fallback = FILE_PROJECT_ASSETS[slug] ?? {
    heroImage: "",
    heroImageLabel: "",
    cardImage: "",
    detailImage: "",
    video: "",
    videoPoster: "",
    renders: [],
    floorImages: {},
  };
  if (!db || typeof db !== "object") return fallback;
  const overrides = db as DbAssets;
  return {
    heroImage: typeof overrides.heroImage === "string" ? overrides.heroImage : fallback.heroImage,
    cardImage: typeof overrides.cardImage === "string" ? overrides.cardImage : fallback.cardImage,
    detailImage: typeof overrides.detailImage === "string" ? overrides.detailImage : fallback.detailImage,
    heroImageLabel:
      typeof overrides.heroImageLabel === "string" ? overrides.heroImageLabel : fallback.heroImageLabel,
    video: typeof overrides.video === "string" ? overrides.video : fallback.video,
    videoPoster: typeof overrides.videoPoster === "string" ? overrides.videoPoster : fallback.videoPoster,
    renders: Array.isArray(overrides.renders)
      ? overrides.renders.filter((r) => r && typeof r.src === "string")
      : fallback.renders,
    floorImages:
      overrides.floorImages && typeof overrides.floorImages === "object"
        ? { ...fallback.floorImages, ...overrides.floorImages }
        : fallback.floorImages,
  };
}

/**
 * Living project content (progress updates, site media, page imagery).
 * Reads the `Project` DB row when present so admins can publish updates
 * without a deploy; falls back to the file defaults otherwise.
 *
 * Server-only — client components receive this data via props.
 */
export async function getProjectContent(slug: string): Promise<ProjectContent> {
  const fallback = FILE_PROJECT_CONTENT[slug] ?? {
    progress: [],
    siteMedia: { clips: [], photos: [] },
    assets: mergeProjectAssets(null, slug),
  };
  try {
    const row = await prisma.project.findUnique({ where: { slug } });
    if (!row) return fallback;
    const dbProgress = row.progress as unknown as ProjectContent["progress"];
    const dbMedia = row.siteMedia as unknown as ProjectContent["siteMedia"];
    return {
      name: row.name,
      status: row.status ?? undefined,
      progress: Array.isArray(dbProgress) && dbProgress.length > 0 ? dbProgress : fallback.progress,
      siteMedia:
        dbMedia && (dbMedia.clips?.length || dbMedia.photos?.length)
          ? { clips: dbMedia.clips ?? [], photos: dbMedia.photos ?? [] }
          : fallback.siteMedia,
      assets: mergeProjectAssets(row.assets, slug),
    };
  } catch (error) {
    console.error("Failed to fetch project content", error);
    return fallback;
  }
}

/**
 * All registered projects with DB-backed names and imagery merged in —
 * what public listing surfaces (homepage, developments index) should use.
 */
export async function getMergedProjects(): Promise<ProjectRef[]> {
  const registryProjects = await Promise.all(
    getAllProjects().map(async (project) => {
      const content = await getProjectContent(project.slug);
      return {
        ...project,
        name: content.name ?? project.name,
        status: content.status ?? project.status,
        image: content.assets.cardImage || content.assets.heroImage || undefined,
        video: content.assets.video || undefined,
        videoPoster: content.assets.videoPoster || undefined,
      };
    })
  );
  try {
    const registrySlugs = new Set(registryProjects.map((p) => p.slug));
    const rows = await prisma.project.findMany({ orderBy: { createdAt: "asc" } });
    const dbOnly = rows
      .filter((row) => !registrySlugs.has(row.slug))
      .map((row) => {
        const assets = mergeProjectAssets(row.assets, row.slug);
        const media = row.siteMedia as unknown as ProjectRef["siteMedia"];
        return {
          slug: row.slug,
          name: row.name,
          url: `/developments/${row.slug}`,
          location: row.location ?? undefined,
          status: row.status ?? undefined,
          siteMedia: media && typeof media === "object" ? media : { clips: [], photos: [] },
          image: assets.cardImage || assets.heroImage || undefined,
          video: assets.video || undefined,
          videoPoster: assets.videoPoster || undefined,
        } satisfies ProjectRef;
      });
    return [...registryProjects, ...dbOnly];
  } catch (error) {
    console.error("Failed to fetch DB-created projects", error);
    return registryProjects;
  }
}
