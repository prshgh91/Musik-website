import type { Metadata } from "next";
import { PageHeading } from "@/components/site/page-heading";
import { FormNotice } from "@/components/site/notice";
import { INSTAGRAM_URL } from "@/lib/constants";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { submitContactMessage } from "@/app/actions";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ form?: string }> }) {
  const query = await searchParams;
  const connected = isSupabaseConfigured();
  return (
    <div className="container page-shell">
      <PageHeading eyebrow="CONTACT / COLLABORATIONS" title={<>Let’s talk <em>music.</em></>} description="For professional enquiries, collaborations and course-related questions." />
      <div className="contact-grid">
        <div className="contact-details">
          <div><p className="eyebrow">INSTAGRAM</p><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@homayoungolestan ↗</a></div>
          <div><p className="eyebrow">EMAIL</p><p className="muted-copy">Email address not supplied yet.</p></div>
          <div><p className="eyebrow">LOCATION</p><p className="muted-copy">Location not supplied yet.</p></div>
        </div>
        <div className="form-panel">
          <p className="eyebrow">SEND A MESSAGE</p>
          <FormNotice code={query.form} />
          {!connected ? <p className="form-notice info">Message storage will be enabled after the Supabase project is connected.</p> : null}
          <form action={submitContactMessage} className="site-form">
            <label>Full name<input name="full_name" type="text" placeholder="Your name" required maxLength={120} disabled={!connected} /></label>
            <label>Email address<input name="email" type="email" placeholder="you@example.com" required maxLength={254} disabled={!connected} /></label>
            <label>Subject<input name="subject" type="text" placeholder="How can we help?" maxLength={180} disabled={!connected} /></label>
            <label>Message<textarea name="message" rows={5} placeholder="Write your message…" required minLength={5} maxLength={5000} disabled={!connected} /></label>
            <button type="submit" className="button button-primary" disabled={!connected}>Send message <span>↗</span></button>
          </form>
        </div>
      </div>
    </div>
  );
}
