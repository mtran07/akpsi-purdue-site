// Shapes of the brother-only data returned by the portal Apps Script
// (apps-script/portal.gs). Safe to import from client components: types only.

export type Alumnus = {
  /** Row number in the alumni sheet, used to look the record up again on the server. */
  id: string;
  name: string;
  email?: string;
  gradYear?: string;
  major?: string;
  position?: string;
  company?: string;
  location?: string;
  linkedin?: string;
  sector?: string;
  /** Comma-separated list, as typed in the sheet. */
  prevCompanies?: string;
};

export type Member = {
  email: string;
  name?: string;
};

export type Resource = {
  title: string;
  url: string;
  description?: string;
  category?: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  allDay: boolean;
  /** ISO timestamp, or YYYY-MM-DD for all-day events. */
  start: string;
  /** ISO timestamp, or YYYY-MM-DD (exclusive, Google's convention) for all-day events. */
  end: string;
  location?: string;
  description?: string;
};

export type ChapterCalendar = {
  calendarId: string;
  events: CalendarEvent[];
};

/** A brother from the Roster tab. Contact fields only come from the portal. */
export type Brother = {
  id: string;
  name: string;
  pledgeClass?: string;
  gradYear?: string;
  major?: string;
  minor?: string;
  position?: string;
  linkedin?: string;
  email?: string;
  personalEmail?: string;
  phone?: string;
};

export type PointsStatus = "present" | "unexcused" | "excused" | "ooc-involvement" | "ooc-required";

/** A brother's own row of the points table (see apps-script/portal.gs, readPoints_). */
export type MyPoints =
  | { configured: false }
  | { configured: true; found: false; sheetName?: string }
  | {
      configured: true;
      found: true;
      sheetName?: string;
      name: string;
      total: number | null;
      semesterGoal: number | null;
      midSemesterGoal: number | null;
      events: { name: string; date: string; points: number | null; status?: PointsStatus }[];
    };

/** A row of the Officers tab: who may open the exec dashboard. */
export type Officer = { email: string; name: string; position: string };

export type ExecDashboard = {
  sheetUrl: string;
  members: { activeEmails: number; pending: { email: string; name: string; note: string }[] };
  excusals: { submitted: string; name: string; event: string; eventDate: string; proof: string; decision: string }[];
  contact: { received: string; name: string; email: string; topic: string; message: string; handledBy: string }[];
  points?: {
    sheetUrl: string;
    brothers: number;
    average: number;
    metGoal: number;
    metMid: number;
    behind: { name: string; total: number; mid: number | null; goal: number | null }[];
    meetings: { name: string; date: string; present: number; excused: number; unexcused: number; other: number }[];
  };
};

/** The current chapter check-in session (see apps-script/portal.gs, "Chapter Check-In"). */
export type CheckinSession = {
  id: string;
  event: string;
  date: string;
  openedAt: number;
  closesAt: number;
  closed: boolean;
  geo: { lat: number; lng: number; radius: number } | null;
  startedBy: string;
};
export type Checkin = { name: string; email: string; at: number; method: string };
export type CheckinState = { session: CheckinSession | null; checkins: Checkin[] };
export type CheckinAddResult = { result: "checked-in" | "already" | "closed" | "no-session"; at?: number };
export type CheckinApplyResult = {
  present: number;
  alreadyPresent: number;
  unexcused: number;
  skipped: string[];
  unmatched: string[];
};
