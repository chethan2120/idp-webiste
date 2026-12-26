// Small content lists shared across pages (copy from docs/04).

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects/" },
  { label: "Contact Us", href: "/contact/" },
];

export const PROOF = [
  "Ready in 24–48 hours",
  "No site shoot needed",
  "Your design, kept faithful",
  "Arabic & English voice-over",
  "Ready to post",
];

export type Mood = "night" | "desert" | "stone" | "dusk" | "sea";

// The client's six styles: names and clips from their STYLES folder (04.12.2026). Clips have no audio track.
export const STYLES = [
  { name: "Architecture Facade Reveal", text: "From empty plot to finished tower: form, structure and façade.", project: "Fujairah Residential Tower · Fujairah, UAE", film: "/media/styles/architecture-facade-reveal.mp4", poster: "/media/styles/architecture-facade-reveal.jpg" },
  { name: "Architecture Flythrough", text: "One continuous flight around and through the development.", project: "Azaiba Mixed-Use · Muscat, Oman", film: "/media/styles/architecture-flythrough.mp4", poster: "/media/styles/architecture-flythrough.jpg" },
  { name: "Cinematic", text: "Golden-hour light and launch-film pacing for landmark projects.", project: "Ghana Mixed-Use · Accra, Ghana", film: "/media/styles/cinematic.mp4", poster: "/media/styles/cinematic.jpg" },
  { name: "Detailed Interior Walkthrough", text: "Close-up on materials, joinery and light, room by room.", project: "Salalah Resort · Oman", film: "/media/styles/detailed-interior-walkthrough.mp4", poster: "/media/styles/detailed-interior-walkthrough.jpg" },
  { name: "Dynamic Space Transition", text: "Move from room to room in one smooth sequence.", project: "Villa 4BHK · Dubai Hills, UAE", film: "/media/styles/dynamic-space-transition.mp4", poster: "/media/styles/dynamic-space-transition.jpg" },
  { name: "Lifestyle and Human Experience", text: "People living in the space, so buyers can picture themselves there.", project: "Resort & Wellness Center · Uganda", film: "/media/styles/lifestyle-and-human-experience.mp4", poster: "/media/styles/lifestyle-and-human-experience.jpg" },
];

export const STEPS = [
  { n: "01", title: "Send your images", text: "Share five or more high-resolution renders or photos on WhatsApp or by link." },
  { n: "02", title: "Pick a style", text: "Choose one of our six styles, or tell us how the project should feel." },
  { n: "03", title: "Get your film", text: "Your finished video arrives in 24–48 hours, sized and ready to publish." },
];

export const HOME_FAQ = [
  { q: "Do I need to arrange a video shoot?", a: "No. We work from renders or property photos you already have." },
  { q: "How many images do I need?", a: "Five or more high-resolution images for a reel. One image for the free preview." },
  { q: "Will the film change my design?", a: "Our architects review every film against your images, so materials, proportions and details stay true to the design." },
  { q: "Can I send real property photos instead of renders?", a: "Yes, if they are high-resolution and not watermarked. Send them over and we'll confirm." },
  { q: "How fast is delivery?", a: "Property films 24–48 hours, campaigns 5–7 working days. The clock starts once we have your images and confirmation." },
  { q: "Which formats do I get?", a: "Property films come in vertical (9:16) and landscape (16:9). The free preview is vertical only. Campaigns include widescreen, vertical and square." },
  { q: "Can you add my logo and a voice-over?", a: "Yes. Reel Plus and both campaigns include branding and Arabic or English voice-over." },
  { q: "Is a revision included?", a: "One revision on reels, two on Launch Campaign, three on Signature Campaign." },
  { q: "How do bundles work?", a: "Pay once for 5 or 10 reels and use them on any project within 60 days." },
  { q: "Is VAT included?", a: "We confirm VAT and usage rights in writing before you pay." },
];

export const CONTACT_FAQ = [
  { q: "How fast is delivery?", a: "Property films 24–48 hours, campaigns 5–7 working days, counted from when we have your images and confirmation." },
  { q: "Is VAT included in the prices?", a: "We confirm VAT and usage rights in writing before you pay." },
  { q: "How many revisions do I get?", a: "One on reels, two on Launch Campaign, three on Signature Campaign." },
  { q: "How do I send my files?", a: "Send images straight to us on WhatsApp, or share a download link such as Google Drive, Dropbox or WeTransfer." },
];

export const PROJECT_TYPES = [
  "Residential tower",
  "Villa / townhouse",
  "Hospitality",
  "Mixed-use",
  "Commercial",
  "Educational",
  "Other",
];
