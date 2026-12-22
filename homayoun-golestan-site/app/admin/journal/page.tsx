import { AdminCollection } from "@/components/admin/admin-collection";
export default async function AdminJournalPage({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string; error?: string }> }) {
  const query = await searchParams;
  const message = query.saved ? "Article saved." : query.deleted ? "Article deleted." : query.error ? "The change could not be completed. Check required fields and try again." : undefined;
  return <main className="container admin-main"><AdminCollection kind="journal" message={message} /></main>;
}
