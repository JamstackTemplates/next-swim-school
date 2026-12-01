import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

/** Homepage hero headline. */
export const headline: string = "Little splashes to big lengths.";
/** Plain-text introduction used on the homepage, metadata and structured data. */
export const introduction: string = "Small classes in a warm, shallow pond, eight levels from first bubbles to all four strokes, and a make-up swim when life gets in the way.";
/** Public contact address, never a private notification destination. */
export const publicEmail = "hello@next-swim-school.jamstacks.net";
/** Public phone number, or "" when omitted. */
export const publicPhone: string = "(206) 555-0164";
/** Physical address used on the public website, map embed and structured data, or "" when omitted. */
export const mapAddress: string = "Across the path from Green Lake Park's east beach, Seattle, WA, 98115, US";
/** Pool front-desk schedule in local time, or "" when omitted. */
export const openingSchedule: string = "Mo-Tu 15:00–20:00; We 09:00–10:30, 15:00–20:00; Th-Fr 15:00–20:00; Sa 07:30–13:00; Su 08:30–11:30 (Make-up swims only)";

export interface Business {
  /** Public display name from site.config.json. */
  name: string;
  /** Short headline for the home page. */
  tagline: string;
  /** Plain-text introduction used by metadata and structured data. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public phone number, or "" when omitted. */
  phone: string;
  /** Public location address, or "" when omitted. */
  location: string;
  /** IANA time zone from site.config.json. */
  timeZone: string;
  /** Pool front-desk hours in local time, or [] when omitted. No range crosses midnight. */
  deskHours: readonly OpeningHours[];
  /** Contact page copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Must frame all requests as enquiries — never confirmed bookings or payments. */
    introduction: string;
    /** Guidance for what parents and swimmers should include in the message box. */
    usefulToInclude: readonly string[];
  };
}

export const business: Business = {
  name: config.name,
  tagline: headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  location: mapAddress,
  timeZone: config.timeZone ?? '',
  deskHours: parseOpeningHours(openingSchedule),
  enquiries: {
    title: 'Ask the pool desk',
    introduction:
      'Send an enquiry for a free level check, a class or waitlist place, a make-up swim, or adult lessons. We’ll reply to confirm whether a place is free.',
    usefulToInclude: [
      'The swimmer’s first name and age',
      'Their current level, or what they can do in the water now',
      'Preferred days and times, or the class ID from the timetable (e.g. wed-1600-pebbles)',
      'For a make-up: the missed class and date',
    ],
  },
};
