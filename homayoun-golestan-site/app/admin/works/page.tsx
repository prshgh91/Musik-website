import { AdminCollection } from "@/components/admin/admin-collection";
export default async function AdminWorksPage({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string; error?: string }> }) {
  const query = await searchParams;
  const message = query.saved ? "Work saved." : query.deleted ? "Work deleted." : query.error ? "The change could not be completed. Check required fields and try again." : undefined;
  return <main className="container admin-main"><AdminCollection kind="works" message={message} /></main>;
}
