import type { ReactNode } from "react";

type Props = { eyebrow: string; title: ReactNode; description?: string };

export function PageHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description ? <p className="page-description">{description}</p> : null}
    </div>
  );
}
