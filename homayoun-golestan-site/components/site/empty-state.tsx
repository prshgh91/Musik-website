export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="empty-state">
      <span className="empty-state-mark">✳</span>
      <p className="eyebrow">ARCHIVE IN PROGRESS</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
