import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Tag } from "lucide-react";
import prisma from "@/lib/prisma";
import { mergeProjectAssets } from "@/data/project-content";
import { getProjectBySlug } from "@/data/projects";
import { getPropertiesByProjectSlug, type Property } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";

export const dynamic = "force-dynamic";

type ProgressEntry = { date: string; milestone: string; detail?: string; image?: string; imageLabel?: string };
type MediaEntry = { src: string; label?: string };

async function getDbProject(slug: string) {
  // Registry projects (bourdillon) have their own hand-built pages — this
  // dynamic route serves projects created from the admin portal.
  if (getProjectBySlug(slug)) return null;
  const row = await prisma.project.findUnique({ where: { slug } }).catch(() => null);
  return row;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const row = await getDbProject(slug);
  if (!row) return { title: "Development | Kreebz Ltd" };
  return {
    title: `${row.name}${row.location ? `, ${row.location}` : ""} — Development | Kreebz Ltd`,
    description: row.summary ?? `${row.name} — a current development by Kreebz Ltd.`,
  };
}

export default async function DynamicProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await getDbProject(slug);
  if (!row) notFound();

  const assets = mergeProjectAssets(row.assets, slug);
  const progress = (Array.isArray(row.progress) ? row.progress : []) as unknown as ProgressEntry[];
  const media = row.siteMedia as unknown as { clips?: MediaEntry[]; photos?: MediaEntry[] };
  const residences: Property[] = await getPropertiesByProjectSlug(slug);
  const hero = assets.heroImage || assets.cardImage;

  return (
    <div className="bg-obsidian text-white">
      {/* ---------- Hero ---------- */}
      <section className="relative min-h-[70svh] flex items-end overflow-hidden">
        {hero ? (
          <Image src={hero} alt={row.name} fill priority className="object-cover" sizes="100vw" />
        ) : (
          <div className="absolute inset-0 bg-neutral-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 pb-16 pt-40 w-full">
          {row.location ? (
            <p className="text-[11px] uppercase tracking-[0.25em] text-white/70 flex items-center gap-2">
              <MapPin size={13} strokeWidth={1.5} /> {row.location}
            </p>
          ) : null}
          <h1 className="font-editorial font-light text-[clamp(2.8rem,7vw,5.5rem)] leading-[1.02] tracking-[-0.01em] mt-4 max-w-4xl">
            {row.name}
          </h1>
          {row.status ? (
            <span className="mt-6 inline-flex items-center gap-2 border border-white/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/85">
              <Tag size={12} strokeWidth={1.5} /> {row.status}
            </span>
          ) : null}
          {row.summary ? (
            <p className="mt-6 max-w-xl text-white/75 leading-relaxed">{row.summary}</p>
          ) : null}
        </div>
      </section>

      {/* ---------- Residences ---------- */}
      {residences.length > 0 && (
        <section className="py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <p className="text-[11px] uppercase tracking-[0.25em] text-gold mb-4">Residences</p>
            <h2 className="font-editorial font-light text-3xl lg:text-5xl mb-10">Homes in this development</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {residences.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Construction progress ---------- */}
      {progress.length > 0 && (
        <section className="py-16 lg:py-24 border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <p className="text-[11px] uppercase tracking-[0.25em] text-gold mb-4">Construction progress</p>
            <h2 className="font-editorial font-light text-3xl lg:text-5xl mb-10">Verified on site</h2>
            <div className="space-y-8">
              {progress.map((entry, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-3 md:gap-8 border-b border-white/10 pb-8">
                  <p className="text-white/50 text-sm">{entry.date}</p>
                  <div>
                    <p className="font-semibold text-lg">{entry.milestone}</p>
                    {entry.detail ? <p className="text-white/70 mt-1 leading-relaxed">{entry.detail}</p> : null}
                    {entry.image ? (
                      <div className="relative mt-4 aspect-video max-w-2xl overflow-hidden rounded-[var(--radius-md)]">
                        <Image src={entry.image} alt={entry.imageLabel ?? entry.milestone} fill className="object-cover" sizes="(max-width: 768px) 100vw, 672px" />
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Site media ---------- */}
      {(media?.photos?.length ?? 0) > 0 && (
        <section className="py-16 lg:py-24 border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <p className="text-[11px] uppercase tracking-[0.25em] text-gold mb-4">Site photography</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {media.photos!.map((photo, index) => (
                <div key={index} className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)]">
                  <Image src={photo.src} alt={photo.label ?? "Site photograph"} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- CTA ---------- */}
      <section className="py-20 lg:py-28 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-editorial font-light text-3xl lg:text-5xl">Register your interest</h2>
          <p className="text-white/70 mt-4 max-w-lg mx-auto leading-relaxed">
            Speak directly with a Kreebz principal about {row.name} — pricing, timelines, and private viewings.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 bg-gold text-obsidian px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-gold-light transition-colors"
          >
            Talk to a principal <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </section>
    </div>
  );
}
