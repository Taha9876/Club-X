import { wa } from "@/lib/site";
import SnookerTable from "@/components/ui/SnookerTable";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

const POINTS = [
  { k: "Tables", v: "Well-lit and kept in great shape" },
  { k: "Hours", v: "Open 24 / 7 — play any time" },
  { k: "Price", v: "Charged per table, not part of gym plans" },
];

/** The half of Club X people do not expect: a full snooker floor. */
export default function SnookerBand() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-ink-2 py-24 lg:py-32" id="snooker">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_25%_50%,rgba(20,140,70,0.14),transparent_75%)]"
        aria-hidden
      />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto aspect-4/5 max-w-md overflow-hidden border border-line clip-corner">
            <SnookerTable upright className="absolute inset-0 h-full w-full" />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-brand" />
            <span className="eyebrow text-brand">Not just a gym</span>
          </Reveal>
          <SplitHeading
            text="The snooker floor never closes"
            className="display mt-5 text-4xl leading-[0.92] sm:text-6xl lg:text-7xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Regulars call it one of the best snooker spots around: clean, well-lit, with a
              setup that feels professional. You do not need a gym membership to play. Tables
              are charged separately, so message us for the current table rate or to hold a
              table. Train first and rack up after, or just come for the frames.
            </p>
          </Reveal>

          <Reveal className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3" stagger>
            {POINTS.map((p) => (
              <div key={p.k} className="bg-ink px-5 py-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted-2">{p.k}</p>
                <p className="mt-2 text-sm text-chalk">{p.v}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            <Button href={wa("Hi Club X, I want to book a snooker table. What is the table rate?")} external>
              Book a table
            </Button>
            <Button href="/facilities#snooker" variant="outline">
              See the snooker floor
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
