// Project list from the live site (docs/03). Typos fixed on our side.
// Posters and films copied from the client's current site into public/media/projects/<slug>.{jpg,mp4}.

export const CATEGORIES = [
  "Residential",
  "Hospitality",
  "Mixed-Use",
  "Commercial",
  "Educational",
  "Marketing",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type Project = {
  slug: string;
  title: string;
  location: string;
  date: string;
  duration: string;
  categories: Category[];
  featured?: boolean;
  poster?: string;
  video?: string;
};

const LIST: Project[] = [
  { slug: "azura-marasi", title: "Azura Marasi", location: "Fujairah, UAE", date: "Jul 2026", duration: "1:38", categories: ["Marketing"], featured: true },
  { slug: "millennium-hotel", title: "Millennium Hotel", location: "Salalah, Oman", date: "Jul 2026", duration: "1:25", categories: ["Marketing"] },
  { slug: "aba-school", title: "ABA School", location: "Salalah, Oman", date: "Jul 2026", duration: "1:54", categories: ["Marketing"] },
  { slug: "nurseries", title: "Nurseries", location: "UAE", date: "Oct 2026", duration: "2:51", categories: ["Marketing", "Educational"] },
  { slug: "ghana-mixed-use", title: "Ghana Mixed-Use Development", location: "Accra, Ghana", date: "Sep 2026", duration: "1:59", categories: ["Hospitality", "Mixed-Use"], featured: true },
  { slug: "rak-mixed-use", title: "RAK Mixed-Use Development", location: "Ras Al Khaimah, UAE", date: "Mar 2026", duration: "1:45", categories: ["Hospitality", "Mixed-Use"] },
  { slug: "najd-tower", title: "Najd Tower", location: "Riyadh, KSA", date: "Aug 2026", duration: "0:30", categories: ["Hospitality"], featured: true },
  { slug: "salalah-resort", title: "Salalah Resort", location: "Oman", date: "Jul 2026", duration: "2:12", categories: ["Hospitality"], featured: true },
  { slug: "resort-wellness-uganda", title: "Resort & Wellness Center", location: "Uganda", date: "Sep 2026", duration: "1:55", categories: ["Hospitality"] },
  { slug: "ppp-schools", title: "PPP Schools", location: "Abu Dhabi, UAE", date: "Jul 2026", duration: "1:19", categories: ["Educational"] },
  { slug: "welwitschia-university", title: "Welwitschia University", location: "Swakopmund, Namibia", date: "2024", duration: "1:10", categories: ["Educational"] },
  { slug: "mixed-use-uk", title: "Mixed-Use Development UK", location: "Birmingham, UK", date: "Jan 2026", duration: "1:12", categories: ["Mixed-Use"] },
  { slug: "azaiba-mixed-use", title: "Azaiba Mixed-Use Development", location: "Muscat, Oman", date: "May 2026", duration: "3:51", categories: ["Mixed-Use"], featured: true },
  { slug: "villa-4bhk-dubai-hills", title: "Villa 4BHK", location: "Dubai Hills, UAE", date: "2024", duration: "1:14", categories: ["Residential"] },
  { slug: "villa-5bhk-jumeirah", title: "Villa 5BHK", location: "Jumeirah, UAE", date: "2024", duration: "0:34", categories: ["Residential"] },
  { slug: "kathban", title: "Kathban", location: "Muscat, Oman", date: "Jun 2026", duration: "1:14", categories: ["Residential"] },
  { slug: "dawn-properties", title: "Dawn Properties", location: "Dubai, UAE", date: "2024", duration: "1:34", categories: ["Residential"] },
  { slug: "fujairah-residential-tower", title: "Fujairah Residential Tower", location: "Fujairah, UAE", date: "2025", duration: "0:30", categories: ["Residential"] },
  { slug: "75-villas-oman", title: "75 Villas Community Development", location: "Oman", date: "May 2026", duration: "1:18", categories: ["Residential"] },
  { slug: "uk-villa", title: "UK Villa", location: "Birmingham, UK", date: "Feb 2026", duration: "0:48", categories: ["Residential"] },
  { slug: "diriyah-gate-1", title: "Diriyah Gate 1", location: "Riyadh, KSA", date: "Aug 2025", duration: "1:17", categories: ["Commercial"], featured: true },
  { slug: "al-namaa-business-park", title: "Al Namaa Business Park", location: "Muscat, Oman", date: "Jul 2026", duration: "1:14", categories: ["Commercial"] },
];

export const PROJECTS: Project[] = LIST.map((p) => ({
  ...p,
  poster: p.poster ?? `/media/projects/${p.slug}.jpg`,
  video: p.video ?? `/media/projects/${p.slug}.mp4`,
}));

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;

export const FEATURED = PROJECTS.filter((p) => p.featured);

// Home page "hold to play": the client's 20–25 second glimpses (Final.zip, 04.12.2026). Full films stay on /projects/.
export const GLIMPSES: Project[] = (
  [
    ["azaiba-mixed-use", "0:20"],
    ["ghana-mixed-use", "0:24"],
    ["najd-tower", "0:20"],
    ["salalah-resort", "0:20"],
    ["resort-wellness-uganda", "0:24"],
    ["fujairah-residential-tower", "0:20"],
  ] as const
).map(([slug, duration]) => ({ ...projectBySlug(slug), duration, poster: `/media/glimpses/${slug}.jpg`, video: `/media/glimpses/${slug}.mp4` }));

export const yearOf = (p: Project) => p.date.slice(-4);
