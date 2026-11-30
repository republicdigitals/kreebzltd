import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import FeaturedProperties from "@/components/FeaturedProperties";
import FeaturedDevelopments from "@/components/FeaturedDevelopments";
import ServiceCards from "@/components/ServiceCards";
import FAQ from "@/components/FAQ";
import { getPublishedProperties } from "@/data/properties";
import prisma from "@/lib/prisma";
import { getMergedProjects } from "@/data/project-content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const properties = await getPublishedProperties();
  const projects = await getMergedProjects();
  const settings = await prisma.agencySettings.findUnique({ where: { id: "singleton" } }).catch(() => null);

  return (
    <div className="bg-obsidian">
      <Hero
        eyebrow={settings?.heroEyebrow || undefined}
        title={settings?.heroTitle || undefined}
        subtitle={settings?.heroSubtitle || undefined}
      />
      <Manifesto />
      <FeaturedProperties properties={properties} />
      <FeaturedDevelopments projects={projects} />
      <ServiceCards />
      <FAQ />
    </div>
  );
}
