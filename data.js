// Start here. Almost everything on the page comes from this file.
// The rest (hero text, resume section, About text) is in index.html, marked with "EDIT".

const ME = {
  first: 'Jamie',                 // the big title. Up to about 9 letters looks best
  full: 'Jamie Doe',
  role: 'Frontend Engineer',
  city: 'Your City',
  // Leave any link as '' to hide its button
  email: 'you@example.com',
  linkedin: 'https://www.linkedin.com/',
  github: 'https://github.com/',
  instagram: 'https://www.instagram.com/',
  resume: 'assets/resume.pdf',
};

// "Who's watching?" Each profile shows the same sections in a different order
const PROFILES = [
  { id: 'main', name: ME.first, note: 'The full series, in order', photo: true,
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'] },
  { id: 'recruiter', name: 'Recruiter', note: 'Resume, impact and journey first', color: 'blue', icon: 'R',
    order: ['story', 'moments', 'journey', 'skills', 'originals', 'about', 'picks'] },
  { id: 'developer', name: 'Developer', note: 'Projects, stack and GitHub first', color: 'green', icon: '</>',
    order: ['originals', 'skills', 'picks', 'moments', 'story', 'journey', 'about'] },
  { id: 'explorer', name: 'Explorer', note: 'The person and the journey first', color: 'amber', icon: '✦',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] },
];

const EPISODES = {
  story:     { title: 'The full story', nav: 'Resume', color: 'violet', glyph: 'CV' },
  moments:   { title: 'Top moments', nav: 'Moments', color: 'red', glyph: '★' },
  skills:    { title: 'My skills', nav: 'Skills', color: 'blue', glyph: '{ }' },
  originals: { title: 'My projects', nav: 'Originals', color: 'crimson', glyph: '▶' },
  about:     { title: 'About me', nav: 'About', color: 'plum', glyph: 'Hi' },
  journey:   { title: 'My journey', nav: 'Journey', color: 'amber', glyph: 'S1' },
  picks:     { title: 'Top picks', nav: 'Top picks', color: 'green', glyph: '10' },
};

// Your wins. Swap these samples for real ones you can back up
const MOMENTS = [
  { tag: 'Design system', title: 'Your biggest win', by: 'Where it happened', text: 'Say what you built, who used it and what changed because of it.' },
  { tag: 'Accessibility', title: 'A result you can prove', by: 'How it was measured', text: 'Numbers are great here, as long as they are true.' },
  { tag: 'Teamwork', title: 'Something you led', by: 'Team or project', text: 'Describe the goal, your part in it and how it ended.' },
  { tag: 'Performance', title: 'Something you made faster', by: 'Tools you used', text: 'Before and after makes a good story.' },
  { tag: 'Learning', title: 'A certificate or award', by: 'Who gave it', text: 'Courses, hackathons and talks all count.' },
];

// Small facts under the wins: [big text, small text]
const EXTRAS = [
  ['1 team', 'you worked with'],
  ['10+', 'features shipped'],
  ['5', 'people mentored'],
  ['3', 'side projects'],
  ['1', 'very good reason to hire you'],
];

const SKILLS = [
  { name: 'Frontend', note: 'The main cast', color: '#e5162b', items: ['React', 'Next.js', 'Tailwind CSS', 'Redux Toolkit', 'Zustand', 'TanStack Query', 'GraphQL'] },
  { name: 'Languages', note: 'Always on set', color: '#4d8fd1', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { name: 'Architecture', note: 'How it holds together', color: '#8a5cf0', items: ['Design systems', 'Storybook', 'Component-driven', 'SPA', 'SSR'] },
  { name: 'Access & speed', note: 'For every viewer', color: '#e0a336', items: ['WCAG', 'ARIA', 'Core Web Vitals', 'Lighthouse', 'Code splitting'] },
  { name: 'Testing', note: 'No bad takes ship', color: '#d95b9a', items: ['Jest', 'React Testing Library', 'Cypress', 'Playwright'] },
  { name: 'Backend & DevOps', note: 'Behind the scenes', color: '#5aa7b8', items: ['Node.js', 'Express', 'REST APIs', 'Docker', 'GitHub Actions'] },
];

// Projects. color: violet, red, crimson, blue, plum, amber or green
// art: portal, field, blocks, cricket, rows, map or graph (line drawings in script.js)
// or shot: 'assets/your-screenshot.webp' for a wide featured card with a picture
// live, code and note are all optional
const ORIGINALS = [
  { kind: 'Featured project', title: 'Your best project', color: 'blue', shot: 'assets/project.svg',
    text: 'Lead with the problem it solves. Then say what it does and what you built. Two or three sentences are plenty.',
    stack: ['Next.js', 'React', 'Tailwind CSS'], live: 'https://example.com/', code: ME.github },
  { kind: 'Now building', title: 'Work in progress', color: 'amber', art: 'field',
    text: 'People like seeing what you are working on right now.',
    stack: ['React Native', 'TypeScript'], live: 'https://example.com/' },
  { kind: 'At work', title: 'Something private', color: 'crimson', art: 'portal',
    text: 'You can describe work you cannot link to. Check what your employer is happy for you to share.',
    stack: ['React', 'TypeScript'], note: 'Private code' },
  { kind: 'Design system', title: 'Component library', color: 'violet', art: 'blocks',
    text: 'Reusable pieces that made a whole team quicker.',
    stack: ['React', 'Storybook'], code: ME.github },
  { kind: 'Streaming', title: 'A clone you learned from', color: 'red', art: 'rows',
    text: 'Clones are fine. Say what you learned or added.',
    stack: ['React', 'REST API'], live: 'https://example.com/', code: ME.github },
  { kind: 'Data & maps', title: 'An experiment', color: 'green', art: 'map',
    text: 'Small, odd and fun projects show curiosity.',
    stack: ['Leaflet', 'Chart.js'], code: ME.github },
];

const SEASONS = [
  { tab: 'The beginning', when: '2020', title: 'Where it started', place: 'School or city',
    text: 'What did you study, and what pulled you towards code?', tags: ['Degree', 'First program'] },
  { tab: 'Learning to build', when: '2021', title: 'Clone, break, repeat', place: 'GitHub',
    text: 'The first projects, the first bugs, the first thing you were proud of.', tags: ['JavaScript', 'React'] },
  { tab: 'Going pro', when: '2022 – 2024', title: 'Your first role', place: 'Company, city',
    text: 'What did you own, and what did you get better at?', tags: ['Performance', 'Testing'] },
  { tab: 'Now showing', when: '2024 – Present', title: 'Your current role', place: 'Company, city',
    text: 'What are you responsible for today?', tags: ['Design systems', 'Mentoring'] },
  { tab: "What's next", when: 'Coming soon', title: 'Your team, maybe?', place: 'Next season',
    text: 'The next season is unwritten. Say what kind of work you are looking for.', tags: [], cta: true },
];
const OPEN_SEASON = 3; // which season is open first, counting from 0

const PICKS = [
  { title: 'React', kind: 'The lead', text: 'Why it is your favourite', color: 'blue' },
  { title: 'TypeScript', kind: 'Co-star', text: 'What it saves you from', color: 'violet' },
  { title: 'Next.js', kind: 'Fan favourite', text: 'Pages people can find', color: 'red' },
  { title: 'Storybook', kind: 'Limited series', text: 'Components, documented', color: 'plum' },
  { title: 'Tailwind CSS', kind: 'Costume design', text: 'Styled without leaving the page', color: 'green' },
  { title: 'Zustand', kind: 'Short film', text: 'State, without the ceremony', color: 'amber' },
  { title: 'Playwright', kind: 'Thriller', text: 'Catches the twist before users do', color: 'crimson' },
  { title: 'Docker', kind: 'Travel', text: 'Same app, everywhere it lands', color: 'blue' },
  { title: 'Figma', kind: 'Storyboard', text: 'Where scenes are planned', color: 'plum' },
  { title: 'Git', kind: 'Time travel', text: 'Every take, saved', color: 'green' },
];
