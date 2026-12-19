import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toDateKey } from '../lib/format';

interface CalendarSectionProps {
  blockedDates: Set<string>;
  onSelectAvailableDate: (dateKey: string) => void;
  onSelectBookedDate: (dateKey: string) => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const WEEKDAYS_FULL = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function CalendarSection({
  blockedDates,
  onSelectAvailableDate,
  onSelectBookedDate,
}: CalendarSectionProps) {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);
  const todayKey = useMemo(() => toDateKey(today), [today]);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const monthName = useMemo(
    () => new Date(viewYear, viewMonth, 1).toLocaleDateString('en-IN', { month: 'long' }),
    [viewYear, viewMonth]
  );

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ key: string; day: number | null; isPast: boolean }> = [];

    for (let i = 0; i < firstDay; i += 1) {
      cells.push({ key: `empty-${i}`, day: null, isPast: false });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      const dateObj = new Date(viewYear, viewMonth, d);
      cells.push({
        key: toDateKey(dateObj),
        day: d,
        isPast: dateObj.getTime() < today.getTime(),
      });
    }
    return cells;
  }, [viewYear, viewMonth, today]);

  const isAtCurrentMonth =
    viewYear === today.getFullYear() && viewMonth === today.getMonth();

  const shiftMonth = (delta: 1 | -1) => {
    if (delta === -1 && isAtCurrentMonth) return;
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const jumpToToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
  };

  return (
    <section
      id="calendar"
      className="relative mx-auto max-w-3xl scroll-mt-20 px-4 pt-6 pb-10 sm:px-6 md:pt-8 md:pb-12"
    >
      <div className="mb-5 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#4F5B4B]">
          Live Date Availability
        </p>
        <h2 className="mt-1.5 font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-medium leading-tight text-[#23201B]">
          Check Your Celebration Date
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-[#635A4F]">
          Tap any soft green date to continue to booking and confirm directly on WhatsApp.
        </p>
      </div>

      {/* Authentic iOS / Phone-style pastel calendar sheet */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const delta = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(delta) > 55) shiftMonth(delta < 0 ? 1 : -1);
          setTouchStartX(null);
        }}
        className="phone-calendar-sheet overflow-hidden rounded-[2.25rem]"
      >
        {/* Top phone-style month header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#EAE2D6] px-6 pt-5 pb-4 sm:px-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#8A7E70]">{viewYear}</p>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#23201B] sm:text-3xl md:text-4xl">
              {monthName}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {!isAtCurrentMonth && (
              <button
                type="button"
                onClick={jumpToToday}
                className="mr-1 rounded-full border border-[#D8CFC1] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-semibold text-[#4F5B4B] transition-colors hover:bg-[#E5EEE7]"
              >
                Today
              </button>
            )}
            <button
              type="button"
              disabled={isAtCurrentMonth}
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF7F2] text-[#23201B] transition-colors hover:bg-[#EFE9E1] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF7F2] text-[#23201B] transition-colors hover:bg-[#EFE9E1]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clean weekday bar */}
        <div className="grid grid-cols-7 border-b border-[#F1EAE0] bg-[#FCF9F4] px-3 py-3 text-center sm:px-6">
          {WEEKDAYS.map((short, idx) => (
            <div
              key={WEEKDAYS_FULL[idx]}
              className="text-xs font-semibold tracking-wider text-[#8A7E70]"
            >
              <span className="sm:hidden">{short}</span>
              <span className="hidden sm:inline">{WEEKDAYS_FULL[idx]}</span>
            </div>
          ))}
        </div>

        {/* Day grid — large, clean rounded phone calendar cells with soft pastel tints & dots */}
        <div className="grid grid-cols-7 gap-y-2.5 gap-x-1 px-2.5 py-5 sm:gap-y-3 sm:gap-x-2 sm:px-6 sm:py-6">
          {calendarCells.map((cell) => {
            if (cell.day === null) {
              return (
                <div
                  key={cell.key}
                  aria-hidden="true"
                  className="h-13 sm:h-16 md:h-[4.25rem]"
                />
              );
            }

            const isToday = cell.key === todayKey;
            const isBooked = blockedDates.has(cell.key);

            if (cell.isPast) {
              return (
                <button
                  key={cell.key}
                  type="button"
                  disabled
                  aria-label={`${cell.key} (past date)`}
                  className="mx-auto flex h-12 w-12 cursor-not-allowed flex-col items-center justify-center rounded-full text-base font-normal text-[#C2B9AD] tabular-nums sm:h-16 sm:w-16 sm:text-lg md:h-[4.25rem] md:w-[4.25rem]"
                >
                  <span>{cell.day}</span>
                </button>
              );
            }

            if (isBooked) {
              return (
                <button
                  key={cell.key}
                  type="button"
                  onClick={() => onSelectBookedDate(cell.key)}
                  aria-label={`${cell.key} — already booked`}
                  className={`mx-auto flex h-12 w-12 flex-col items-center justify-center gap-1 rounded-full bg-[#F5DFDD] text-base font-semibold text-[#8C3B36] transition-colors hover:bg-[#EDD0CD] tabular-nums sm:h-16 sm:w-16 sm:text-lg md:h-[4.25rem] md:w-[4.25rem] ${
                    isToday ? 'ring-2 ring-[#8C3B36] ring-offset-2 ring-offset-[#FFFDF9]' : ''
                  }`}
                >
                  <span className="leading-none">{cell.day}</span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#B8655F] sm:h-2 sm:w-2"
                  />
                </button>
              );
            }

            return (
              <button
                key={cell.key}
                type="button"
                onClick={() => onSelectAvailableDate(cell.key)}
                aria-label={`${cell.key} — available, click to book`}
                className={`mx-auto flex h-12 w-12 flex-col items-center justify-center gap-1 rounded-full bg-[#E3EFE6] text-base font-semibold text-[#2B593A] transition-all hover:scale-105 hover:bg-[#D4E6D8] active:scale-95 tabular-nums sm:h-16 sm:w-16 sm:text-lg md:h-[4.25rem] md:w-[4.25rem] ${
                  isToday ? 'ring-2 ring-[#23201B] ring-offset-2 ring-offset-[#FFFDF9] font-bold' : ''
                }`}
              >
                <span className="leading-none">{cell.day}</span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#588F6A] sm:h-2 sm:w-2"
                />
              </button>
            );
          })}
        </div>

        {/* Clean phone-style pastel legend footer */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#EAE2D6] bg-[#FCF9F4] px-4 py-3.5 text-xs font-medium text-[#635A4F]">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-4 w-4 items-center justify-center rounded-full bg-[#E3EFE6] border border-[#B9D4C0]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#588F6A]" />
            </span>
            Available
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-4 w-4 items-center justify-center rounded-full bg-[#F5DFDD] border border-[#DFB8B4]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8655F]" />
            </span>
            Booked
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-4 w-4 rounded-full border-2 border-[#23201B]" />
            Today
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-4 w-4 rounded-full bg-[#EFECE7]" />
            Past
          </span>
        </div>
      </motion.div>
    </section>
  );
}
