import type { WorkItem } from "@/types/content";

// These are crops from the Instagram profile screenshot supplied by the artist's representative.
// No title, release year, category, or description has been inferred from the thumbnails.
export const INITIAL_GALLERY: WorkItem[] = Array.from({ length: 9 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    id: `instagram-capture-${number}`,
    title: null,
    slug: `instagram-capture-${number}`,
    year: null,
    category: null,
    description: null,
    image: `/images/instagram-${number}.webp`,
    sourceLabel: `Instagram image ${number}`,
  };
});

export const DEFAULT_PROFILE = {
  display_name: "Homayoun Golestan",
  headline: "Composer · Pianist · Music Instructor",
  roles: ["Composer", "Pianist", "Music Instructor"],
  biography: null,
  artist_statement: null,
  portrait_path: "/images/portrait.webp",
};
