import ContactHero from "@/components/sections/contact/ContactHero";
import ContactBody from "@/components/sections/contact/ContactBody";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Contact IDP AI Creative Studio | Property Video Studio in Dubai",
  description:
    "Start your property film on WhatsApp or send an enquiry. Studio HQ in Al Barsha, Dubai, with offices in Riyadh, London, Johannesburg and Muscat.",
  og: "contact",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactBody />
      <JsonLd data={breadcrumbSchema("Contact Us", "/contact/")} />
    </>
  );
}
