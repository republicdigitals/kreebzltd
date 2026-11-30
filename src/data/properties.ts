import type { Property as PrismaProperty, PropertyMedia } from "@prisma/client";
import prisma from "@/lib/prisma";
export interface PropertyRoom {
  heading: string;
  body: string;
}

export interface PropertyFloorPlan {
  title: string;
  image: string;
}

export interface PropertyPrincipal {
  name: string;
  title: string;
  phone: string;
}

// Map Prisma JSON types to our concrete types
export interface Property extends Omit<PrismaProperty, 'rooms' | 'floorPlans' | 'principal'> {
  rooms: PropertyRoom[];
  floorPlans: PropertyFloorPlan[] | null;
  principal: PropertyPrincipal;
  media?: PropertyMedia[];
}

// Convert from Prisma to our typed object
function mapPrismaProperty(p: PrismaProperty & { media?: PropertyMedia[] }): Property {
  let computedImage = "";
  let computedGallery: string[] = [];
  
  if (p.media && p.media.length > 0) {
    const cover = p.media.find(m => m.isCover) || p.media[0];
    computedImage = cover.url;
    // Gallery includes ALL media, cover first — the detail page uses
    // gallery[0] as the hero image, so the cover must lead the set.
    computedGallery = [cover, ...p.media.filter(m => m.id !== cover.id).sort((a, b) => a.order - b.order)].map(m => m.url);
  } else {
    // Graceful fallback for unmigrated data, but warn in console
    computedImage = p.image || "";
    computedGallery = Array.isArray(p.gallery) ? p.gallery as string[] : [];
    if (!computedImage) {
      console.warn(`[PropertyMapper] Property ${p.id} has no PropertyMedia.`);
    }
  }

  return {
    ...p,
    image: computedImage,
    gallery: computedGallery,
    rooms: p.rooms as unknown as PropertyRoom[],
    floorPlans: p.floorPlans as unknown as PropertyFloorPlan[] | null,
    principal: p.principal as unknown as PropertyPrincipal,
    media: p.media,
  };
}

/**
 * Homepage featured listings: admin-ordered via `featuredOrder` (1 first).
 * Falls back to the newest published listings when nothing is featured yet,
 * so the homepage never renders an empty strip.
 */
export async function getFeaturedProperties(limit = 4): Promise<Property[]> {
  try {
    const featured = await prisma.property.findMany({
      where: { publicationStatus: "PUBLISHED", featuredOrder: { not: null } },
      include: { media: true },
      orderBy: { featuredOrder: "asc" },
      take: limit,
    });
    if (featured.length > 0) return featured.map(mapPrismaProperty);
    const latest = await prisma.property.findMany({
      where: { publicationStatus: "PUBLISHED" },
      include: { media: true },
      orderBy: { priceValue: "desc" },
      take: limit,
    });
    return latest.map(mapPrismaProperty);
  } catch (error) {
    console.error("Failed to fetch featured properties from database", error);
    return [];
  }
}

export async function getPublishedProperties(): Promise<Property[]> {
  try {
    const properties = await prisma.property.findMany({
      where: { publicationStatus: "PUBLISHED" },
      include: { media: true }
    });
    return properties.map(mapPrismaProperty);
  } catch (error) {
    console.error("Failed to fetch published properties from database", error);
    return [];
  }
}

export async function getPublishedPropertyById(id: string): Promise<Property | null> {
  try {
    const property = await prisma.property.findFirst({
      where: { id, publicationStatus: "PUBLISHED" },
      include: { media: true }
    });
    if (!property) return null;
    return mapPrismaProperty(property);
  } catch (error) {
    console.error("Failed to fetch published property from database", error);
    return null;
  }
}

export async function getPublishedPropertyBySlug(slug: string): Promise<Property | null> {
  try {
    const property = await prisma.property.findFirst({
      where: { slug, publicationStatus: "PUBLISHED" },
      include: { media: true }
    });
    if (!property) return null;
    return mapPrismaProperty(property);
  } catch (error) {
    console.error("Failed to fetch published property by slug", error);
    return null;
  }
}

/** All published listings that belong to a project page (e.g. "bourdillon"). */
export async function getPropertiesByProjectSlug(projectSlug: string): Promise<Property[]> {
  try {
    const properties = await prisma.property.findMany({
      where: { projectSlug, publicationStatus: "PUBLISHED" },
      include: { media: true },
      orderBy: { priceValue: "desc" },
    });
    return properties.map(mapPrismaProperty);
  } catch (error) {
    console.error("Failed to fetch properties by project slug", error);
    return [];
  }
}

/** Published listings in any of the given neighbourhood names (case-insensitive). */
export async function getPropertiesByNeighbourhoods(neighbourhoods: string[]): Promise<Property[]> {
  try {
    const properties = await prisma.property.findMany({
      where: {
        publicationStatus: "PUBLISHED",
        OR: neighbourhoods.map((n) => ({
          neighbourhood: { equals: n, mode: "insensitive" },
        })),
      },
      include: { media: true },
      orderBy: { priceValue: "desc" },
    });
    return properties.map(mapPrismaProperty);
  } catch (error) {
    console.error("Failed to fetch properties by neighbourhoods", error);
    return [];
  }
}

export async function getAdminProperties(): Promise<Property[]> {
  try {
    const properties = await prisma.property.findMany({
      include: { media: true }
    });
    return properties.map(mapPrismaProperty);
  } catch (error) {
    console.error("Failed to fetch admin properties from database", error);
    return [];
  }
}

export async function getAdminPropertyById(id: string): Promise<Property | null> {
  try {
    const property = await prisma.property.findUnique({
      where: { id },
      include: { media: true }
    });
    if (!property) return null;
    return mapPrismaProperty(property);
  } catch (error) {
    console.error("Failed to fetch admin property from database", error);
    return null;
  }
}

export async function getSavedPropertiesForUser(userId: string): Promise<Property[]> {
  try {
    const saved = await prisma.savedProperty.findMany({
      where: { userId },
      include: { property: { include: { media: true } } },
      orderBy: { createdAt: "desc" }
    });
    return saved.map(s => mapPrismaProperty(s.property));
  } catch (error) {
    console.error("Failed to fetch saved properties for user", error);
    return [];
  }
}

// Keeping this as an empty array to prevent synchronous import errors if any components still use it.
export const properties: Property[] = [];
