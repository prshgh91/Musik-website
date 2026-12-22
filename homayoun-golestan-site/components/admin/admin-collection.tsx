import Link from "next/link";
import { deleteContent, saveContent } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { MediaPathField } from "@/components/admin/media-path-field";

type Kind = "works" | "timeline" | "courses" | "journal";
type Field = { name: string; label: string; type?: "text" | "number" | "date" | "textarea" | "select" | "media"; required?: boolean; hint?: string };

const CONFIG: Record<Kind, { title: string; table: string; fields: Field[] }> = {
  works: {
    title: "Works",
    table: "works",
    fields: [
      { name: "title", label: "Title", required: true },
      { name: "slug", label: "URL slug", required: true, hint: "Use lowercase letters and hyphens, e.g. piano-study-01." },
      { name: "year", label: "Year", type: "number" },
      { name: "category", label: "Category" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "cover_path", label: "Cover image", type: "media" },
    ],
  },
  timeline: {
    title: "Timeline",
    table: "timeline_events",
    fields: [
      { name: "title", label: "Event title", required: true },
      { name: "event_date", label: "Date", type: "date" },
      { name: "location", label: "Location" },
      { name: "category", label: "Type / category" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
  courses: {
    title: "Courses",
    table: "courses",
    fields: [
      { name: "title", label: "Course title", required: true },
      { name: "slug", label: "URL slug", required: true },
      { name: "summary", label: "Short introduction", type: "textarea" },
      { name: "description", label: "Full description", type: "textarea" },
      { name: "duration", label: "Duration" },
      { name: "format", label: "Format" },
    ],
  },
  journal: {
    title: "Journal",
    table: "blog_posts",
    fields: [
      { name: "title", label: "Article title", required: true },
      { name: "slug", label: "URL slug", required: true },
      { name: "excerpt", label: "Excerpt", type: "textarea" },
      { name: "content", label: "Article text (Markdown supported)", type: "textarea" },
      { name: "cover_path", label: "Cover image", type: "media" },
    ],
  },
};

function FieldControl({ field, value, folder }: { field: Field; value?: unknown; folder: string }) {
  const stringValue = value == null ? "" : String(value);
  if (field.type === "media") return <MediaPathField name={field.name} value={stringValue} folder={folder} />;
  if (field.type === "textarea") return <textarea className="admin-input admin-textarea" name={field.name} defaultValue={stringValue} rows={4} />;
  if (field.type === "select") {
    return <select className="admin-input" name={field.name} defaultValue={stringValue || "draft"}><option value="draft">Draft</option><option value="published">Published</option></select>;
  }
  return <input className="admin-input" name={field.name} type={field.type ?? "text"} defaultValue={stringValue} required={field.required} />;
}

function ContentForm({ kind, item, fields }: { kind: Kind; item?: Record<string, unknown>; fields: Field[] }) {
  return (
    <form action={saveContent} className="admin-form">
      <input type="hidden" name="kind" value={kind} />
      {item?.id ? <input type="hidden" name="id" value={String(item.id)} /> : null}
      <div className="admin-fields">
        {fields.map((field) => (
          <label className="admin-field" key={field.name}>
            <span>{field.label}{field.required ? " *" : ""}</span>
            <FieldControl field={field} value={item?.[field.name]} folder={kind} />
            {field.hint ? <small>{field.hint}</small> : null}
          </label>
        ))}
        <label className="admin-field">
          <span>Visibility</span>
          <select className="admin-input" name="status" defaultValue={String(item?.status ?? "draft")}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </label>
      </div>
      <button className="button button-primary" type="submit">{item ? "Save changes" : "Add entry"}</button>
    </form>
  );
}

export async function AdminCollection({ kind, message }: { kind: Kind; message?: string }) {
  const config = CONFIG[kind];
  const context = await requireAdmin();
  if (!context) {
    return <div className="admin-connection-note">Connect a Supabase project to activate the content manager. The public demo remains available without it.</div>;
  }
  const { data } = await (context.supabase as any).from(config.table).select("*").order("created_at", { ascending: false });
  const records = (data ?? []) as Record<string, unknown>[];
  return (
    <div className="admin-content">
      <div className="admin-page-top">
        <div><p className="eyebrow">CONTENT MANAGER</p><h1>{config.title}</h1></div>
        <Link href="/admin" className="text-link">← Dashboard</Link>
      </div>
      {message ? <p className="form-notice success">{message}</p> : null}
      <section className="admin-panel">
        <h2>Add a new entry</h2>
        <ContentForm kind={kind} fields={config.fields} />
      </section>
      <section className="admin-panel">
        <div className="admin-panel-heading"><h2>Existing entries</h2><span>{records.length} total</span></div>
        {records.length ? records.map((record) => (
          <details className="admin-record" key={String(record.id)}>
            <summary>
              <span>{String(record.title ?? "Untitled")}</span>
              <span className={`status-pill ${record.status === "published" ? "is-published" : "is-draft"}`}>{String(record.status ?? "draft")}</span>
            </summary>
            <ContentForm kind={kind} item={record} fields={config.fields} />
            <form action={deleteContent} className="delete-form">
              <input type="hidden" name="kind" value={kind} />
              <input type="hidden" name="id" value={String(record.id)} />
              <button className="button button-danger button-small" type="submit">Delete entry</button>
            </form>
          </details>
        )) : <p className="muted-copy">No entries have been added yet.</p>}
      </section>
    </div>
  );
}
