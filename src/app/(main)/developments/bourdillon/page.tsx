import type { Metadata } from "next";
import BourdillonContent from "@/components/BourdillonContent";
import { bourdillon } from "@/data/bourdillon";
import { getPropertiesByProjectSlug } from "@/data/properties";
import { getProjectContent } from "@/data/project-content";

export const metadata: Metadata = {
  title: "The Town House, Bourdillon Road, Ikoyi — Current Project | Kreebz Ltd",
  description:
    "The Town House is a private compound of 12 six-floor homes on Bourdillon Road, Ikoyi, currently at foundation stage. Request the approved brochure or arrange a private consultation with the Kreebz team.",
  openGraph: {
    title: "The Town House, Bourdillon Road, Ikoyi — Current Project | Kreebz Ltd",
    description:
      "A private compound of 12 six-floor homes on Bourdillon Road, Ikoyi — currently at foundation stage. Request the approved project information.",
    url: "/developments/bourdillon",
    images: [bourdillon.heroImage],
  },
  alternates: {
    canonical: "/developments/bourdillon",
  },
};

export default async function BourdillonPage() {
  const [residences, content] = await Promise.all([
    getPropertiesByProjectSlug("bourdillon"),
    getProjectContent("bourdillon"),
  ]);
  return (
    <BourdillonContent
      residences={residences}
      progress={content.progress}
      siteMedia={content.siteMedia}
      assets={content.assets}
      projectName={content.name}
      projectStatus={content.status}
    />
  );
}
