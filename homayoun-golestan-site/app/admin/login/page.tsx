import Link from "next/link";
import { redirect } from "next/navigation";
import { loginAction } from "@/app/admin/actions";
import { FormNotice } from "@/components/site/notice";
import { getAdminContext } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  const context = await getAdminContext();
  if (context) redirect("/admin");
  const connected = isSupabaseConfigured();
  return (
    <main className="admin-login-wrap">
      <div className="admin-login-card">
        <p className="eyebrow">PRIVATE ACCESS</p>
        <h1>Welcome<br /><em>back.</em></h1>
        <p className="muted-copy">Sign in to manage the artist website.</p>
        <FormNotice code={query.error} />
        {!connected ? <p className="form-notice info">Admin login becomes available after Supabase is connected. No password is stored in this project.</p> : null}
        <form action={loginAction} className="site-form">
          <label>Email address<input type="email" name="email" autoComplete="username" required disabled={!connected} /></label>
          <label>Password<input type="password" name="password" autoComplete="current-password" required disabled={!connected} /></label>
          <button type="submit" className="button button-primary" disabled={!connected}>Sign in <span>↗</span></button>
        </form>
        <Link href="/" className="back-link">← Return to website</Link>
      </div>
    </main>
  );
}
