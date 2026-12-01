// Site-wide details.
// A link whose href is 'TODO' is shown as "link TODO" rather than as a broken link.

export const site = {
  name: 'Cici Xie',
  role: 'Computer Science Student at Grinnell College',
  course: 'CSC 324: Software Development and Design',
  tagline:
    'A portfolio of my work in CSC 324 at Grinnell College, centered on GrinnSkill, a student skill-exchange web application.',
  bio: [
    "Hi, I'm Cici Xie. I study Computer Science at Grinnell College, where I'm interested in software development, user-centered design, and building practical applications that people actually want to use. I enjoy working across the whole process, from sketching an idea and thinking about who it is for to building and refining the features that bring it to life.",
    'This site documents my work in CSC 324: Software Development and Design at Grinnell College (Fall 2026): the GrinnSkill team project, evidence for course competencies, and an engineering daybook.',
    'The GrinnSkill repository is private to the course GitHub organization, so links to it need access. Only anonymized user-study results are shown on this site.',
    '**AI use:** I used Claude (through Claude Code) as a programming assistant on GrinnSkill, and 31 of my 51 GrinnSkill commits include a `Co-Authored-By: Claude` line. I also used Claude Code to collect evidence from my GitHub records and draft text for this portfolio, which I reviewed and modified. The Daybook includes my original notebook notes and entries compiled from course materials and project records. I used Claude Code to assist with transcription, organization, and drafting.',
  ],
  links: [
    { label: 'GitHub profile', href: 'https://github.com/CiciXie-haotong' },
    {
      label: 'GrinnSkill repository (private, course access needed)',
      href: 'https://github.com/grinnell-csc324-fall-2026/skill-trade',
    },
    { label: 'This portfolio on GitHub', href: 'https://github.com/CiciXie-haotong/csc324-portfolio' },
  ],
};

export const featuredProjectSlug = 'grinnskill';
