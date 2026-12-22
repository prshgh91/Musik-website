import type { Metadata } from "next";
import { PageHeading } from "@/components/site/page-heading";
import { EmptyState } from "@/components/site/empty-state";
import { FormNotice } from "@/components/site/notice";
import { getCourses } from "@/lib/content";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { submitCourseInterest } from "@/app/actions";

export const metadata: Metadata = { title: "Courses" };

export default async function CoursesPage({ searchParams }: { searchParams: Promise<{ form?: string }> }) {
  const [courses, query] = await Promise.all([getCourses(), searchParams]);
  const connected = isSupabaseConfigured();
  return (
    <div className="container page-shell">
      <PageHeading eyebrow="LEARNING / EDUCATION" title={<>Courses & <em>classes.</em></>} description="Course information will be published here when titles, syllabus, duration and schedule are confirmed by the artist." />
      {courses.length ? <div className="course-grid">{courses.map((course) => <article className="course-card" key={course.id}><p className="eyebrow">COURSE</p><h2>{course.title}</h2><p>{course.summary ?? course.description ?? "Course description pending."}</p><div className="course-meta"><span>{course.duration ?? "Duration pending"}</span><span>{course.format ?? "Format pending"}</span></div></article>)}</div> : <EmptyState title="No courses published yet." description="The screenshot identifies a music instructor, but it does not contain verified course titles, syllabi, dates or prices. These details will stay unpublished until supplied." />}
      <section className="interest-section">
        <div><p className="eyebrow">KEEP IN TOUCH</p><h2>Interested in<br /><em>future courses?</em></h2><p>Leave your contact details to express interest. This is not a paid registration.</p></div>
        <div className="form-panel">
          <FormNotice code={query.form} />
          {!connected ? <p className="form-notice info">The form is visible in this first version. It will accept and store submissions after Supabase is connected.</p> : null}
          <form action={submitCourseInterest} className="site-form">
            <label>Full name<input name="full_name" type="text" placeholder="Your name" required maxLength={120} disabled={!connected} /></label>
            <label>Email address<input name="email" type="email" placeholder="you@example.com" required maxLength={254} disabled={!connected} /></label>
            <label>What would you like to learn?<textarea name="message" rows={3} placeholder="Optional message" maxLength={2000} disabled={!connected} /></label>
            <button type="submit" className="button button-primary" disabled={!connected}>Send interest <span>↗</span></button>
            <small>No payment is collected. This is an interest form only.</small>
          </form>
        </div>
      </section>
    </div>
  );
}
