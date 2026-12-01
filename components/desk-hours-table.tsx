import { business } from '../content/business';
import { dayPeriods, formatClock12, type OpeningHours } from '../lib/hours';
import { timeZoneLabel } from '../lib/time-zone';

/** Semantic table of pool desk hours, including split periods and optional day notes. */
export function DeskHoursTable({ hours }: { hours: readonly OpeningHours[] }) {
  if (hours.length === 0) return null;
  const tz = timeZoneLabel(business.timeZone);
  return (
    <table className="w-full border-collapse text-left text-sm sm:text-base tabular-nums">
      <caption className="sr-only">
        {tz ? `Pool front desk hours (${tz})` : 'Pool front desk hours'}
      </caption>
      <tbody>
        {hours.map(entry => {
          const periods = dayPeriods(entry)
            .map(p => `${formatClock12(p.opens)}–${formatClock12(p.closes)}`)
            .join(' & ');
          return (
            <tr key={entry.day} className="border-b border-grout/80 last:border-b-0">
              <th scope="row" className="py-2.5 pr-4 font-display font-bold text-ink">
                {entry.day}
              </th>
              <td className="py-2.5 text-right text-ink">
                <span>{periods || 'Closed'}</span>
                {entry.note ? (
                  <span className="mt-0.5 block text-xs font-medium text-muted">{entry.note}</span>
                ) : null}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
