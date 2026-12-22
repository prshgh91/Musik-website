import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { logoutAction } from "@/app/admin/actions";

const sections = [
  { title: "Works", description: "Add and edit works, cover images and metadata.", href: "/admin/works", number: "01" },
  { title: "Timeline", description: "Manage confirmed activities and events.", href: "/admin/timeline", number: "02" },
  { title: "Courses", description: "Edit course descriptions and publish course information.", href: "/admin/courses", number: "03" },
  { title: "Journal", description: "Write and publish articles and notes.", href: "/admin/journal", number: "04" },
  { title: "Artist profile", description: "Update the biography, roles and portrait.", href: "/admin/profile", number: "05" },
];

export default async function AdminDashboard() {
  const context = await getAdminContext();
  if (isSupabaseConfigured() && !context) redirect("/admin/login");
  return (
    <main className="container admin-main">
      <div className="admin-page-top"><div><p className="eyebrow">PRIVATE CONTENT STUDIO</p><h1>Dashboard<span>.</span></h1><p className="muted-copy">Manage the public website without editing code.</p></div>{context ? <form action={logoutAction}><button className="button button-outline button-small">Sign out</button></form> : null}</div>
      {!context ? <div className="admin-connection-note"><h2>Supabase connection required</h2><p>The public website is ready in demo mode. To enable secure login, image uploads, content editing and form submissions, connect a Supabase project and apply the included SQL migration.</p><p>Once connected, create an administrator user and assign the <code>app_metadata.role = admin</code> claim as described in the README.</p><Link href="/admin/login" className="button button-primary">Go to admin login</Link></div> : <div className="admin-card-grid">{sections.map((section) => <Link href={section.href} key={section.href} className="admin-link-card"><span>{section.number}</span><div><h2>{section.title}</h2><p>{section.description}</p></div><b>↗</b></Link>)}</div>}
      <div className="admin-footer-note">Changes made here affect published pages. Draft entries remain private until published.</div>
    </main>
  );
}
