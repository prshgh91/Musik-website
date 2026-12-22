import type { Metadata } from "next";
import { PageHeading } from "@/components/site/page-heading";
import { EmptyState } from "@/components/site/empty-state";
import { getTimelineEvents } from "@/lib/content";

export const metadata: Metadata = { title: "Timeline" };

export default async function TimelinePage() {
  const events = await getTimelineEvents();
  return (
    <div className="container page-shell">
      <PageHeading eyebrow="ACTIVITY / EVENTS" title={<>A timeline of <em>practice.</em></>} description="Performances, collaborations, education and other milestones — listed only when their details have been confirmed." />
      {events.length ? (
        <div className="timeline-list">
          {events.map((event) => (
            <article className="timeline-item" key={event.id}>
              <div className="timeline-date">{event.event_date ?? "Date not supplied"}</div>
              <div><p className="eyebrow">{event.category ?? "ACTIVITY"}</p><h2>{event.title}</h2><p>{event.description ?? "Description not supplied."}</p></div>
              <span className="timeline-location">{event.location ?? "Location not supplied"}</span>
            </article>
          ))}
        </div>
      ) : <EmptyState title="The timeline is being assembled." description="No event date, venue or activity record is readable in the supplied screenshot. Confirmed milestones will be added here." />}
    </div>
  );
}
