import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { saveProfile } from "@/app/admin/actions";
import { MediaPathField } from "@/components/admin/media-path-field";

export default async function AdminProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const query = await searchParams;
  const context = await requireAdmin();
  if (!context) return <main className="container admin-main"><div className="admin-connection-note">Connect Supabase to edit the profile.</div></main>;
  const { data } = await (context.supabase as any).from("site_profile").select("*").eq("id", 1).maybeSingle();
  return (
    <main className="container admin-main">
      <div className="admin-page-top"><div><p className="eyebrow">CONTENT MANAGER</p><h1>Artist profile</h1></div><Link href="/admin" className="text-link">← Dashboard</Link></div>
      {query.saved ? <p className="form-notice success">Profile saved.</p> : null}
      {query.error ? <p className="form-notice error">The profile could not be saved. Check required fields.</p> : null}
      <section className="admin-panel">
        <h2>Public profile information</h2>
        <form action={saveProfile} className="admin-form">
          <div className="admin-fields">
            <label className="admin-field"><span>Display name *</span><input className="admin-input" name="display_name" defaultValue={data?.display_name ?? "Homayoun Golestan"} required /></label>
            <label className="admin-field"><span>Headline</span><input className="admin-input" name="headline" defaultValue={data?.headline ?? "Composer · Pianist · Music Instructor"} /></label>
            <label className="admin-field"><span>Roles (comma separated)</span><input className="admin-input" name="roles" defaultValue={Array.isArray(data?.roles) ? data.roles.join(", ") : "Composer, Pianist, Music Instructor"} /></label>
            <label className="admin-field"><span>Biography</span><textarea className="admin-input admin-textarea" name="biography" rows={7} defaultValue={data?.biography ?? ""} /></label>
            <label className="admin-field"><span>Artist statement</span><textarea className="admin-input admin-textarea" name="artist_statement" rows={5} defaultValue={data?.artist_statement ?? ""} /></label>
            <div className="admin-field"><span>Portrait image</span><MediaPathField name="portrait_path" value={data?.portrait_path ?? ""} folder="profile" /></div>
          </div>
          <button type="submit" className="button button-primary">Save profile</button>
        </form>
      </section>
    </main>
  );
}
