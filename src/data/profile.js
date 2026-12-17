export const profile = {
  firstName: 'Surajit',
  lastName: 'Dey',
  fullName: 'Surajit Dey',
  initials: 'SD',
  handle: '@jitxcode',
  grade: 'Class XII',
  boardShort: 'WBCHSE',
  boardFull: 'West Bengal Council of Higher Secondary Education',
  region: 'West Bengal, IN',
  regionFull: 'West Bengal, India',
  year: '2026',

  /**
   * Portrait configuration:
   * Easiest method: drop `portrait.jpg` (or .jpeg / .png / .webp) into `src/assets/`.
   * It will load automatically with zero code edits.
   *
   * Alternative method: place your image in `public/portrait.jpg` and set
   * `fallbackUrl: '/portrait.jpg'` below.
   */
  portrait: {
    fallbackUrl: '',
    alt: 'Portrait of Surajit Dey',
    figureCode: 'FIG. 01',
  },

  nav: [
    { id: 'identity', label: 'Identity' },
    { id: 'domains', label: 'Domains' },
    { id: 'synthesis', label: 'Synthesis' },
    { id: 'contact', label: 'Contact' },
  ],

  marqueeItems: [
    { text: 'Science', voice: 'compressed' },
    { text: 'Quantum Mechanics', voice: 'serif' },
    { text: 'Programming', voice: 'wide' },
    { text: 'Computers', voice: 'mono' },
    { text: 'Neuroscience', voice: 'serif' },
    { text: 'Philosophy', voice: 'compressed' },
    { text: 'Mathematics', voice: 'wide' },
    { text: 'Development', voice: 'mono' },
    { text: 'Code', voice: 'serif' },
  ],

  ledger: [
    { label: 'Name', value: 'Surajit Dey' },
    { label: 'Academic', value: 'Class XII · WBCHSE' },
    { label: 'Board', value: 'West Bengal Council of Higher Secondary Education' },
    { label: 'Craft', value: 'Programmer · Developer · Coder' },
    { label: 'Focus', value: 'Science, Quantum & Computing' },
    { label: 'Location', value: 'West Bengal, India' },
  ],

  bio: [
    'I am Surajit Dey — a Class 12th student under the WBCHSE board with a restless pull toward how reality works beneath the surface. What starts as a question in physics often leads straight to a line of code, a mathematical structure, or a philosophical problem.',
    'As a programmer, developer, and coder, I treat software as a disciplined medium for thought. Outside the screen, my curiosity spans quantum physics and mechanics, computers, neuroscience, philosophy, and mathematics — studying each not as an isolated subject, but as part of one larger architecture.',
  ],

  domains: [
    {
      index: '01',
      tag: 'Physics',
      titleParts: [
        { text: 'Quantum Physics', voice: 'compressed' },
        { text: '& Mechanics', voice: 'serif' },
      ],
      summary:
        'Exploring reality at its smallest scale — where probability replaces certainty, states overlap, and simple laws produce deeply counterintuitive behavior.',
      formula: 'iℏ ∂ψ/∂t = Ĥψ',
      topics: ['Wave–Particle Duality', 'Superposition', 'Quantum Mechanics', 'Fundamental Science'],
    },
    {
      index: '02',
      tag: 'Engineering',
      titleParts: [
        { text: 'Programming,', voice: 'wide' },
        { text: 'Development', voice: 'serif' },
        { text: '& Code', voice: 'compressed' },
      ],
      summary:
        'Writing clean, intentional code as a programmer, developer, and coder — turning abstract ideas into working, structured, and responsive systems.',
      formula: 'INPUT -> LOGIC -> SYSTEM',
      topics: ['Software Development', 'Problem Solving', 'Clean Logic', 'Building'],
    },
    {
      index: '03',
      tag: 'Systems',
      titleParts: [
        { text: 'Computers', voice: 'compressed' },
        { text: '& Computation', voice: 'serif' },
      ],
      summary:
        'Understanding how machines carry out instructions — bridging raw bits and hardware architecture with algorithms, software design, and the scope of computation.',
      formula: '0 / 1 · ARCHITECTURE',
      topics: ['Computing Fundamentals', 'Algorithms', 'Digital Logic', 'System Design'],
    },
    {
      index: '04',
      tag: 'Formal',
      titleParts: [
        { text: 'Mathematics', voice: 'wide' },
        { text: '& Structure', voice: 'serif' },
      ],
      summary:
        'The precise grammar underneath science and computing alike — studying patterns, abstraction, calculus, and reasoning where every claim must earn its proof.',
      formula: 'e^(iπ) + 1 = 0',
      topics: ['Abstraction', 'Calculus', 'Probability', 'Mathematical Reasoning'],
    },
    {
      index: '05',
      tag: 'Cognition',
      titleParts: [
        { text: 'Neuroscience', voice: 'compressed' },
        { text: '& the Mind', voice: 'serif' },
      ],
      summary:
        'Looking at the biological counterpart to computation — how neurons, networks, perception, and memory give rise to learning and conscious thought.',
      formula: 'SYNAPSE · SIGNAL · MIND',
      topics: ['Neural Circuits', 'Perception', 'Memory & Learning', 'Cognition'],
    },
    {
      index: '06',
      tag: 'Inquiry',
      titleParts: [
        { text: 'Philosophy', voice: 'wide' },
        { text: '& First Principles', voice: 'serif' },
      ],
      summary:
        'Questioning the assumptions beneath every equation and program — examining logic, knowledge, consciousness, and clarity of thought from the ground up.',
      formula: 'FIRST PRINCIPLES',
      topics: ['Epistemology', 'Logic', 'Consciousness', 'Critical Thinking'],
    },
  ],

  intersections: [
    {
      roman: 'I.',
      left: 'Physics',
      right: 'Math',
      subtitle: 'Rigorous Wonder',
      description:
        'Mathematics strips away vague intuition until the exact mechanics governing physical reality stand clearly in view.',
      code: 'REALITY / PROOF',
    },
    {
      roman: 'II.',
      left: 'Code',
      right: 'Computers',
      subtitle: 'Executable Thought',
      description:
        'Programming converts abstract reasoning into craft — translating logic, precision, and curiosity directly into software.',
      code: 'IDEA / EXECUTION',
    },
    {
      roman: 'III.',
      left: 'Mind',
      right: 'Meaning',
      subtitle: 'Conscious Inquiry',
      description:
        'Neuroscience asks how the brain computes experience; philosophy asks what it means to be the observer inside it.',
      code: 'SIGNAL / QUESTION',
    },
  ],

  contacts: [
    {
      index: '01',
      label: 'Email',
      value: 'jitxcode@gmail.com',
      href: 'mailto:jitxcode@gmail.com',
      external: false,
      copyValue: 'jitxcode@gmail.com',
      actionLabel: 'Send mail',
    },
    {
      index: '02',
      label: 'Instagram',
      value: '@ssj.surajit',
      href: 'https://instagram.com/ssj.surajit',
      external: true,
      copyValue: '@ssj.surajit',
      actionLabel: 'Open profile',
    },
    {
      index: '03',
      label: 'Telegram',
      value: '@jitxcode',
      href: 'https://t.me/jitxcode',
      external: true,
      copyValue: '@jitxcode',
      actionLabel: 'Message',
    },
    {
      index: '04',
      label: 'WhatsApp',
      value: '@jitxcode',
      // Optional: replace `null` with 'https://wa.me/91XXXXXXXXXX' if you want a direct chat link
      href: null,
      external: false,
      copyValue: '@jitxcode',
      actionLabel: 'Copy handle',
    },
  ],
};
