export const profile = {
  name: 'Mossab Id', role: 'Digital Product Builder', location: 'Oujda, Morocco',
  github: 'https://github.com/idmossab', linkedin: 'https://www.linkedin.com/in/mossab-idbenkellal/',
  email: 'idmossab@gmail.com', cv: null as string | null,
};
export type Project = {
  id: 'inspector' | 'wortsuche' | 'language'; title: string; category: string;
  description: string; question: string; status: string;
  source: { label: string; href: string } | null;
  facts: string; exampleDecision: string; proposedTest: string; limitation: string;
};
export const projects: Project[] = [
  {
    id: 'inspector', title: 'Smart Error Inspector', category: 'Browser tool',
    description: 'A browser extension for inspecting console messages, runtime exceptions, and observable network failures in local development.',
    question: 'How do you find a useful error in a noisy stream of messages?', status: 'Published extension · local development',
    source: { label: 'View on Chrome Web Store', href: 'https://chromewebstore.google.com/detail/smart-error-inspector/moogpbllhkfjegcnhnjidbijgjgahaod' },
    facts: 'The store listing and published screenshots show console messages, runtime exceptions, and some observable network failures. The published version is restricted to local development URLs. The public README also describes repeated-error grouping, occurrence counts, and copying.',
    exampleDecision: 'Keep repeated messages together while retaining their occurrence count. The example beside this project illustrates the idea with sample errors.',
    proposedTest: 'Ask a developer to identify and share one recurring error, then observe where they hesitate. Compare raw and grouped views without assuming which is faster.',
    limitation: 'The interactive walkthrough is illustrative. The separate gallery contains real store screenshots. Browser restrictions limit network visibility, and current behavior still needs a fresh functional walkthrough.',
  },
  {
    id: 'wortsuche', title: 'Wortsuche', category: 'Language-learning game',
    description: 'A German word-search project exploring vocabulary learning through a familiar, playful task.',
    question: 'Can finding a word become a useful moment for learning it?', status: 'Android app in development',
    source: { label: 'Public project information', href: 'https://github.com/idmossab/wortsuche-privacy' },
    facts: 'The current public privacy policy describes offline vocabulary, translations, examples, and local game progress. Release status and the complete implemented feature set remain unconfirmed.',
    exampleDecision: 'Offer meaning directly after finding a word, close to the action. The preview explores this interaction using one German word and its Arabic meaning.',
    proposedTest: 'Observe whether learners notice the meaning, understand the selection gesture, and can recall the word afterward. This is a proposed test, not a reported learning result.',
    limitation: 'The preview is a portfolio illustration. Its visual design and interaction are not presented as the current app interface.',
  },
  {
    id: 'language', title: 'Language practice', category: 'Web platform',
    description: 'A React and NestJS project exploring language practice and exam preparation, with feedback and progress as product questions.',
    question: 'What should a learner do after receiving writing feedback?', status: 'Platform in development', source: null,
    facts: 'This is an independent language-learning project. Writing feedback, scoring, practice exams, and progress tracking are directions under exploration; their implementation status is not yet verified.',
    exampleDecision: 'Turn a broad feedback paragraph into one concrete next action. The illustrative preview shows a short German writing exercise and an example suggestion.',
    proposedTest: 'Give a learner the feedback and ask them to revise one sentence. Observe whether the next action is clear before building a broader scoring system.',
    limitation: 'Language practice is a descriptive label, not a confirmed public product name. This project has no Goethe-Institut affiliation. The preview is illustrative.',
  },
];
export const walkthrough = [
  { id: 'observe', label: 'Observe', title: 'One error. Four interruptions.', text: 'In this sample, the same error appears four times. Counting messages alone would hide that repetition.' },
  { id: 'decide', label: 'Decide', title: 'Group the noise. Keep the detail.', text: 'Bring repeated messages together and keep a visible count. The original context still matters.' },
  { id: 'test', label: 'Test', title: 'A clearer view is a hypothesis.', text: 'Ask someone to find and share the recurring error. Observe hesitation and missed context before calling the change an improvement.' },
] as const;
// Illustrative dataset, not connected to a real channel or a claimed reporting period.
export const analysisData = [
  { title: 'A practical tutorial', impressions: 8000, views: 480, averageViewed: 42 },
  { title: 'A short story', impressions: 12000, views: 480, averageViewed: 58 },
  { title: 'An instrumental piece', impressions: 6000, views: 300, averageViewed: 67 },
];
