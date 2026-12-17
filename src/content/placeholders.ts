/**
 * PLACEHOLDERS — the single source of unverified / omitted content.
 *
 * Everything in this file is a placeholder or deliberately omitted pending
 * verified sources. None of it is rendered on the site.
 */
export const PLACEHOLDERS = {
  unverifiedOmitted: {
    attendanceNumbers: 'Not shown — unverified attendance figures for any event.',
    winners: 'Not shown — unverified event winners.',
    speakers: 'Not shown — unverified guest speakers.',
    teamMembers: "Not shown — only the owner's roles are published; other members' names are unverified.",
    photos: 'Not shown — no verified club photos/archive images are available yet. Old posters/covers contained contact details and are omitted.',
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
  campus: {
    // Verified by the researcher but missing a source URL in the brief, so omitted from the page.
    itemsMissingSourceUrl: [
      { year: 2021, dateLabel: '26 June 2021', title: 'IT webinar: Career in Data Science and AI' },
      { year: 2022, dateLabel: '21–25 June 2022', title: '5-day workshop: Data Science & ML using Python 3' },
      { year: 2022, dateLabel: '23 November 2022', title: 'ML hands-on session by Aveen Dayal (IIT Hyderabad)' },
      { year: 2023, dateLabel: '22 September 2023', title: 'AI/ML workshop' },
      { year: 2023, dateLabel: '2023', title: 'M.Tech Data Sciences started (intake 12)' },
      { year: 2024, dateLabel: '4–5 September 2024', title: 'Smart India Internal Hackathon (top 30 teams forwarded to SIH)' },
    ],
  },
  bvrit: {
    affiliation: null as string | null,
    campusDetails: null as string | null,
  },
  timeline: {
    post2024Outcomes: null as string | null,
  },
} as const;
