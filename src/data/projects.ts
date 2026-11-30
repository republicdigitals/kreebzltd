/**
 * Project registry — links Property rows (via `projectSlug`) to project pages.
 *
 * EDITING GUIDE:
 * - Each entry maps a `projectSlug` (set on the Property row) to a project
 *   page URL and its shared site media.
 * - To add a project: add an entry here, create its data file + page under
 *   `src/app/(main)/developments/<slug>/page.tsx`, then set `projectSlug` on any
 *   Property rows that belong to it.
 */

import { bourdillon, type ProgressUpdate } from "./bourdillon";

export interface SiteMedia {
  clips: { src: string; label: string }[];
  photos: { src: string; label: string }[];
}

export interface ProjectRef {
  slug: string;
  name: string;
  url: string;
  siteMedia: SiteMedia;
  location?: string;
  status?: string;
  positioning?: string;
  image?: string;
  imageLabel?: string;
  /** Looping muted video shown in place of `image` on cards — poster must equal frame 1. */
  video?: string;
  videoPoster?: string;
}

const registry: Record<string, ProjectRef> = {
  bourdillon: {
    slug: "bourdillon",
    name: bourdillon.name,
    url: bourdillon.url,
    siteMedia: bourdillon.siteMedia,
    location: bourdillon.location,
    status: bourdillon.status,
    positioning: bourdillon.positioning,
    image: bourdillon.heroImage,
    imageLabel: bourdillon.heroImageLabel,
    video: "/videos/morphix/bourdillon-concept-wide.mp4",
    videoPoster: "/videos/morphix/bourdillon-concept-wide-poster.jpg",
  },
};

/** Resolve a Property.projectSlug to its project page, if one exists. */
export function getProjectBySlug(slug: string | null | undefined): ProjectRef | null {
  if (!slug) return null;
  return registry[slug] ?? null;
}

/** All registered projects — e.g. for admin dropdowns. */
export function getAllProjects(): ProjectRef[] {
  return Object.values(registry);
}


export interface ProjectRenderView {
  src: string;
  label: string;
}

export interface ProjectAssets {
  heroImage: string;
  heroImageLabel: string;
  /** Listing-card picture (homepage + developments index); falls back to heroImage. */
  cardImage: string;
  /** Picture beside the spec sheet on the project page; falls back to heroImage. */
  detailImage: string;
  video: string;
  videoPoster: string;
  /** Concept renders rotated in the compound explorer. */
  renders: ProjectRenderView[];
  /** Floor-plan imagery keyed by floor id (ground, first…rooftop). */
  floorImages: Record<string, string>;
}

/** File defaults for page imagery — used until an admin saves overrides. */
export const FILE_PROJECT_ASSETS: Record<string, ProjectAssets> = {
  bourdillon: {
    heroImage: bourdillon.heroImage,
    heroImageLabel: bourdillon.heroImageLabel,
    cardImage: "/images/bourdillon/facade-one.webp",
    detailImage: "/images/bourdillon/facade-two.webp",
    video: "/videos/morphix/bourdillon-concept-wide.mp4",
    videoPoster: "/videos/morphix/bourdillon-concept-wide-poster.jpg",
    renders: [
      { src: "/images/townhouse-ibj-render-aerial.webp", label: "Aerial" },
      { src: "/images/bourdillon/facade-one.webp", label: "Facade 01" },
      { src: "/images/bourdillon/facade-two.webp", label: "Facade 02" },
      { src: "/images/townhouse-ibj-render-angle.webp", label: "Angle" },
    ],
    floorImages: {
      ground: "/images/bourdillon/floor-ground-crop.webp",
      first: "/images/bourdillon/floor-first-crop.webp",
      second: "/images/bourdillon/floor-second-crop.webp",
      third: "/images/bourdillon/floor-third-crop.webp",
      fourth: "/images/bourdillon/floor-fourth-crop.webp",
      fifth: "/images/bourdillon/floor-fifth-crop.webp",
      rooftop: "/images/bourdillon/floor-rooftop-crop.webp",
    },
  },
};

export interface ProjectContent {
  /** DB-backed display name override — absent when only file defaults exist. */
  name?: string;
  /** DB-backed construction status override — absent falls back to file default. */
  status?: string;
  progress: ProgressUpdate[];
  siteMedia: SiteMedia;
  assets: ProjectAssets;
}

/**
 * File defaults per project — used when no `Project` DB row exists yet.
 * Server code should prefer `getProjectContent` from `./project-content`.
 */
export const FILE_PROJECT_CONTENT: Record<string, ProjectContent> = {
  bourdillon: {
    progress: bourdillon.progress,
    siteMedia: bourdillon.siteMedia,
    assets: FILE_PROJECT_ASSETS.bourdillon,
  },
};
