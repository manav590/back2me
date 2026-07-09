import { Eyebrow } from "../components/ui";
import { Hammer } from "lucide-react";

/* Generic placeholder for pages arriving in later phases */
export function Placeholder({ title, phase, description }: { title: string; phase: string; description: string }) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <div className="glass mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-signal">
        <Hammer size={22} strokeWidth={1.6} />
      </div>
      <Eyebrow>{phase}</Eyebrow>
      <h1 className="display mt-3 text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-mist">{description}</p>
    </div>
  );
}
