import ProjectsHero from "@/components/sections/projects/ProjectsHero";
import ProjectsGrid from "@/components/sections/projects/ProjectsGrid";
import CtaBand from "@/components/shared/CtaBand";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Property Films & Architectural Animation Projects | IDP AI Creative Studio",
  description:
    "Watch property films we've made for residential, hospitality, mixed-use, commercial and education projects across the UAE, Oman, KSA and beyond.",
  og: "projects",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsGrid />
      <CtaBand />
      <JsonLd data={breadcrumbSchema("Projects", "/projects/")} />
    </>
  );
}
