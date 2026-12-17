/**
 * PLACEHOLDERS — the single source of unverified content.
 *
 * Everything in this file is unverified and deliberately omitted. None of it is
 * rendered on the site.
 */
export const PLACEHOLDERS = {
  unverifiedOmitted: {
    attendanceNumbers: 'Not shown — unverified attendance figures for any event.',
    winners: 'Not shown — unverified event winners.',
    speakers: 'Not shown — unverified guest speakers.',
    teamMembers: "Not shown — only the owner's roles are published; other members' names are unverified.",
    photos: 'Not shown — no verified club photos/archive images are available yet. Old posters/covers contained contact details and are omitted.',
    netclanOutcome: 'Not shown — the club post was an announcement for 22–23 February 2023; no verified report of attendance, winners or outcome is available.',
  },
  club: {
    foundingDate: null as string | null,
    foundingMembers: [] as string[],
    facultyAdvisor: null as string | null,
  },
  events: {
    promethean: {
      venue: null as string | null,
      tenthEvent: null as string | null, // original post says 10 events but names 9
    },
    netclanHackathon: {
      participants: null as number | null,
      winners: null as string | null,
      venue: null as string | null,
    },
    inauguration: {
      venue: null as string | null,
    },
  },
  bvrit: {
    affiliation: null as string | null,
    campusDetails: null as string | null,
  },
  timeline: {
    post2024Outcomes: null as string | null,
  },
} as const;
