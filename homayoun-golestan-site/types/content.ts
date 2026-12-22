export type ArtistProfile = {
  display_name: string;
  headline: string;
  roles: string[];
  biography: string | null;
  artist_statement: string | null;
  portrait_path: string | null;
};

export type WorkItem = {
  id: string;
  title: string | null;
  slug: string;
  year: number | null;
  category: string | null;
  description: string | null;
  image: string;
  sourceLabel?: string;
};

export type PublicEntry = {
  id: string;
  title: string;
  slug?: string;
  summary?: string | null;
  description?: string | null;
  content?: string | null;
  category?: string | null;
  location?: string | null;
  event_date?: string | null;
  duration?: string | null;
  format?: string | null;
  cover_path?: string | null;
  published_at?: string | null;
};
