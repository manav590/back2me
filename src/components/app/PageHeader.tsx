import type { ReactNode } from "react";
import { Eyebrow } from "../ui";

export default function PageHeader({
  eyebrow,
  title,
  sub,
  action,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="display mt-2 text-3xl sm:text-4xl">{title}</h1>
        {sub && <p className="mt-2 max-w-xl text-sm text-mist">{sub}</p>}
      </div>
      {action}
    </div>
  );
}
