import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button, Eyebrow, GlassCard } from "../../components/ui";
import { Reveal, SplitReveal } from "../../components/motion";
import FAQAccordion from "../../components/marketing/FAQAccordion";
import { faqs } from "../../data/mock";

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-36">
      <div className="text-center">
        <Reveal>
          <Eyebrow className="justify-center">FAQ</Eyebrow>
        </Reveal>
        <h1 className="display mt-4 text-5xl sm:text-6xl">
          <SplitReveal lines={["Everything people ask", "before they trust us."]} />
        </h1>
        <Reveal delay={0.25}>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-mist">
            Fair questions deserve straight answers — especially the privacy ones.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="mt-12">
        <FAQAccordion items={faqs} />
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <GlassCard className="flex flex-col items-center gap-4 p-10 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="display text-2xl">Still wondering something?</p>
            <p className="mt-1 text-sm text-mist">The fastest answer is a live demo of the finder page.</p>
          </div>
          <Link to="/f/B2M-7F4K-2Q9X" className="shrink-0">
            <Button>Try a scan <ArrowRight size={15} /></Button>
          </Link>
        </GlassCard>
      </Reveal>
    </div>
  );
}
