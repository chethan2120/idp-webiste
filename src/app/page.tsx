import Story from "@/components/story/Story";
import WhatWeMake from "@/components/sections/home/WhatWeMake";
import Process from "@/components/sections/home/Process";
import FreePreview from "@/components/sections/home/FreePreview";
import Styles from "@/components/sections/home/Styles";
import Pricing from "@/components/sections/home/Pricing";
import Campaigns from "@/components/sections/home/Campaigns";
import SelectedProjects from "@/components/sections/home/SelectedProjects";
import Studio from "@/components/sections/home/Studio";
import Faq from "@/components/sections/home/Faq";
import FinalCta from "@/components/sections/home/FinalCta";
import JsonLd from "@/components/shared/JsonLd";
import { HOME_FAQ } from "@/config/content";
import { faqSchema, servicesSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "AI Property Video Production UAE | IDP AI Creative Studio",
  description:
    "Turn property photos and architectural renders into cinematic marketing films in 24–48 hours. Property reels from AED 950, reel bundles and full launch campaigns.",
  og: "home",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Story />
      <WhatWeMake />
      <Process />
      <FreePreview />
      <Styles />
      <Pricing />
      <Campaigns />
      <SelectedProjects />
      <Studio />
      <Faq />
      <FinalCta />
      <JsonLd data={servicesSchema} />
      <JsonLd data={faqSchema(HOME_FAQ)} />
    </>
  );
}
