import { useEffect, useMemo, useRef } from 'react';

type Props = {
  /** [ISO date, count] pairs; missing days count as 0. */
  days: [string, number][];
  /** Last day shown (ISO date). */
  end: string;
  /** Colour scale: GitHub green or LeetCode amber. */
  palette: 'gh' | 'lc';
  /** Word for the tooltip, e.g. "contribution" or "submission". */
  unit: string;
  label: string;
};

const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;
const LEFT = 28;
const TOP = 18;
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => {
  const c = new Date(d);
  c.setUTCDate(c.getUTCDate() + n);
  return c;
};

/** Thresholds at the quartiles of the non-zero days, like GitHub's graph. */
function levels(counts: number[]) {
  const nz = counts.filter((c) => c > 0).sort((a, b) => a - b);
  if (!nz.length) return () => 0;
  const q = (p: number) =>
    nz[Math.min(nz.length - 1, Math.floor(p * nz.length))];
  const t = [q(0.25), q(0.5), q(0.75)];
  return (c: number) =>
    c <= 0 ? 0 : c <= t[0] ? 1 : c <= t[1] ? 2 : c <= t[2] ? 3 : 4;
}

export default function Heatmap({ days, end, palette, unit, label }: Props) {
  const scroller = useRef<HTMLDivElement>(null);

  const { cells, months, width } = useMemo(() => {
    const byDate = new Map(days);
    const last = new Date(end + 'T00:00:00Z');
    // 53 columns, Sunday-first, ending with the week that holds `end`.
    const first = addDays(last, -(52 * 7 + last.getUTCDay()));
    const list: { x: number; y: number; date: string; count: number }[] = [];
    const monthMarks: { x: number; label: string }[] = [];
    let lastMonth = -1;
    for (let d = first, i = 0; d <= last; d = addDays(d, 1), i++) {
      const col = Math.floor(i / 7);
      const row = d.getUTCDay();
      const date = iso(d);
      list.push({
        x: LEFT + col * STEP,
        y: TOP + row * STEP,
        date,
        count: byDate.get(date) ?? 0,
      });
      if (row === 0 && d.getUTCMonth() !== lastMonth) {
        lastMonth = d.getUTCMonth();
        if (col < 51)
          monthMarks.push({ x: LEFT + col * STEP, label: MONTHS[lastMonth] });
      }
    }
    const lv = levels(list.map((c) => c.count));
    return {
      cells: list.map((c) => ({ ...c, level: lv(c.count) })),
      months: monthMarks,
      width: LEFT + 53 * STEP,
    };
  }, [days, end]);

  // On narrow screens, start scrolled to the most recent weeks.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  const height = TOP + 7 * STEP;
  const fmt = (date: string) =>
    new Date(date + 'T00:00:00Z').toLocaleDateString('en-SG', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });

  return (
    <div>
      <div ref={scroller} className="heat-scroll overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={`${palette} block w-full min-w-[640px]`}
          role="img"
          aria-label={label}
        >
          {months.map((m) => (
            <text key={m.x} x={m.x} y={10} className="fill-zinc-500 text-[9px]">
              {m.label}
            </text>
          ))}
          {['Mon', 'Wed', 'Fri'].map((d, i) => (
            <text
              key={d}
              x={0}
              y={TOP + (1 + i * 2) * STEP + 9}
              className="fill-zinc-500 text-[9px]"
            >
              {d}
            </text>
          ))}
          {cells.map((c) => (
            <rect
              key={c.date}
              x={c.x}
              y={c.y}
              width={CELL}
              height={CELL}
              rx={2}
              className={`heat-${c.level}`}
            >
              <title>
                {c.count === 0 ? 'No' : c.count} {unit}
                {c.count === 1 ? '' : 's'} on {fmt(c.date)}
              </title>
            </rect>
          ))}
        </svg>
      </div>
      <div
        className={`${palette} mt-2 flex items-center justify-end gap-1 text-[11px] text-zinc-500`}
      >
        Less
        <svg width={5 * STEP} height={CELL} aria-hidden>
          {[0, 1, 2, 3, 4].map((l) => (
            <rect
              key={l}
              x={l * STEP}
              width={CELL}
              height={CELL}
              rx={2}
              className={`heat-${l}`}
            />
          ))}
        </svg>
        More
      </div>
    </div>
  );
}
