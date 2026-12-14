// Site-wide details.
// A link whose href is 'TODO' is shown as "link TODO" rather than as a broken link.
// `{{write: ID}}` marks a writing area: text Cici has not independently supplied yet.
// Earlier text for these areas is preserved in Git history and in the local workbooks.

export const site = {
  name: 'Cici Xie',
  role: 'Computer Science Student at Grinnell College',
  course: 'CSC 324: Software Design and Development',
  tagline:
    'This is my CSC324 Software Design and Development portfolio, and it shows my individual contributions to the GrinnSkill project and the software development competencies I built during the course.',
  bio: [
    'I am Haotong (Cici) Xie, a Computer Science major at Grinnell College. I am interested in software engineering, backend development and system design, and I enjoy building and testing collaborative full-stack applications. In my free time I also like digital art and creative design.',
    'During the GrinnSkill project, I used several AI tools in software development. I used Claude Code for code implementation, debugging, writing unit and regression tests, refactoring, technical documentation, and the setup of Oxlint, the pre-commit hook and SpotBugs. I used ChatGPT for technical research, troubleshooting, turning my hand-drawn prototype into an interactive prototype, and discussing some suggestions for the formal evaluation tasks and questionnaire. My job in this work is to define the requirements, select the technical approach, review the AI-assisted implementation, verify the test results, find the real problems and make the design decisions, and also talk with my teammates about the implementation and the integration.',
    'For the portfolio website and Daybook, Claude Code helped build the website structure, collect the GitHub evidence and verify it, and insert my written text into the correct page. The Daybook shows 46 photos of my handwritten notebook (three redacted), and some of these photos are also displayed on competency pages. Some notebook content was supplemented retrospectively from my recollection, with AI-assisted factual verification against project records, not copied from earlier AI-generated prose. I also used Claude Code to prepare the anonymized Formal Evaluation PDF, which is now public. ChatGPT and Claude also helped organize the writing materials for each competency. Still remaining on the current website are AI-compiled evidence-reference lists, the 14 Daybook "Related records" lines and Daybook front matter, the "Displayed evidence" captions and labels, the two "Provisional questions, pending instructor confirmation" labels, and the two Sep 28 SVG recreations (linked, not displayed). As for unpublished historical AI-assisted materials, there is the Before/After diagram, which is not published on the website, and the GPT interactive prototype, which is also not displayed in the portfolio.',
    'I want to be honest about the earlier version. The portfolio I published on November 30 had some portfolio prose drafted by AI, and the course does not allow text-predictive generative AI tools to write the portfolio prose. To fix this, I worked with Claude Code to re-check the evidence for all 16 competencies and I reviewed the results myself, and I rewrote the main competency prose by myself, so the old AI-drafted text is replaced by author-written text. The AI-assisted Daybook transcriptions and the AI titles, tags and placeholder texts were also removed, and all 16 front-matter summaries, the two status notes and the 10 "Recorded authorship facts" blocks were also removed. The professor approved revising this disclosure paragraph on Dec 14, but this is not a confirmation of any competency.',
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
