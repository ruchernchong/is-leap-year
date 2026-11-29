import { isGregorianLeapYear } from "@/utils/leap-year";

const WEEKDAYS = [
  { key: "mon", initial: "M" },
  { key: "tue", initial: "T" },
  { key: "wed", initial: "W" },
  { key: "thu", initial: "T" },
  { key: "fri", initial: "F" },
  { key: "sat", initial: "S" },
  { key: "sun", initial: "S" },
];

/** February of any year as a Monday-first grid; the 29th is coral when it exists. */
interface FebruaryCardProps {
  year: number;
  /** Animate the 29th when it appears or disappears; off for the first render. */
  animate?: boolean;
}

export const FebruaryCard = ({ year, animate = false }: FebruaryCardProps) => {
  const leap = isGregorianLeapYear(year);
  const offset = (new Date(Date.UTC(year, 1, 1)).getUTCDay() + 6) % 7;
  const days = Array.from({ length: 29 }, (_, index) => index + 1);
  const cell =
    "flex aspect-square items-center justify-center rounded-sm font-display font-medium text-[15px]";

  return (
    <section
      aria-label={`February ${year}`}
      className="border-line bg-raised shadow-card flex max-w-[440px] flex-col gap-4 rounded-xl border p-7"
    >
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-2xl font-bold">February {year}</h2>
        <span className="text-muted text-sm">{leap ? 29 : 28} days</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {WEEKDAYS.map(({ key, initial }) => (
          <span
            key={key}
            aria-hidden="true"
            className="text-muted text-center text-[13px] font-semibold"
          >
            {initial}
          </span>
        ))}
        {days.map((day) => {
          // The 1st starts in its weekday column; the rest flow after it
          const start = day === 1 ? { gridColumnStart: offset + 1 } : undefined;
          if (day === 29) {
            return leap ? (
              // Distinct keys remount the cell when the 29th flips, which replays its animation
              <span
                key="29-leap"
                className={`${cell} bg-accent text-accent-ink text-lg font-extrabold ${animate ? "motion-safe:animate-pop motion-reduce:animate-fade" : ""}`}
              >
                29<span className="sr-only">: February 29 exists</span>
              </span>
            ) : (
              <span
                key="29-common"
                className={`${cell} border-muted text-muted after:bg-muted relative border border-dashed after:absolute after:inset-x-[30%] after:top-1/2 after:h-px after:origin-left ${animate ? "motion-safe:after:animate-strike motion-reduce:after:animate-fade" : ""}`}
              >
                29<span className="sr-only">: no February 29 this year</span>
              </span>
            );
          }
          return (
            <span key={day} style={start} className={`${cell} bg-cell`}>
              {day}
            </span>
          );
        })}
      </div>
      <p className="text-muted text-sm">
        {leap
          ? "The 29th exists. Treasure it."
          : "No 29th this time. It was never here."}
      </p>
    </section>
  );
};
