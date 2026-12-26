// Single place for studio facts. Everything here comes from docs/01 + docs/06.

// Every lead (buttons and forms) goes to this number. Digits only, no + or 00.
export const WHATSAPP_NUMBER = "971547798577";

export const SITE_URL = "https://aistudio.idp-int.com";
export const SITE_NAME = "IDP AI Creative Studio";
export const SITE_SHORT = "AI Creative Studio";
export const PARENT_NAME = "IDP Engineering Consultancy";
export const PARENT_URL = "https://www.idp-int.com";

export const PHONE = "+97144469761";
export const PHONE_DISPLAY = "+971 4 446 9761";
export const EMAIL = "info@idp-int.com";

export const ADDRESS = {
  line1: "Suite 601, Sama Building",
  area: "Al Barsha",
  poBox: "P.O. Box 391406",
  city: "Dubai",
  country: "United Arab Emirates",
  countryCode: "AE",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sama+Building+Al+Barsha+Dubai",
};

export const OFFICES = [
  { city: "Dubai", country: "UAE", note: "Headquarters" },
  { city: "Riyadh", country: "Saudi Arabia" },
  { city: "London", country: "United Kingdom" },
  { city: "Johannesburg", country: "South Africa" },
  { city: "Muscat", country: "Oman" },
] as const;

// Award as described in docs/01. Year awaiting client confirmation (docs/09), so none shown.
export const AWARD = {
  title: "Consultant of the Year",
  by: "Design Middle East Architecture Leaders Awards",
  holder: PARENT_NAME,
};

// Real media slots. Leave empty until the client supplies files (docs/09).
export const MEDIA = {
  heroReel: "", // a single showreel file overrides the project reel in the hero, e.g. "/media/showreel.mp4"
  // Same project as still and as film: the Azaiba glimpse (client PDF page 2), no audio.
  beforeAfterRender: "/media/styles/architecture-flythrough.jpg",
  beforeAfterFilm: "/media/styles/architecture-flythrough.mp4",
  studioPhoto: "/media/site/studio-team.jpg",
  logoMark: "/media/site/idp-ai-mark.png",
};

export const SOCIALS: { label: string; href: string }[] = []; // TODO(client)
