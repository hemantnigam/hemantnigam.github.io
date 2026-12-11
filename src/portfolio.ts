import search from './assets/search.webp';
import dailyReads from './assets/daily_reads.webp';
import youtube from './assets/youtube.webp';

export const github = 'https://github.com/hemantnigam';
export const linkedin = 'https://www.linkedin.com/in/hemantnigam';
export const email = 'h.nigam654@gmail.com';

export const projects = [
  {
    title: 'Collaborative Whiteboard',
    category: 'Real-time web app',
    description: 'A shared canvas where multiple people can sketch together in real time.',
    stack: ['React', 'Socket.IO', 'JavaScript'],
    image: '/whiteboard.svg',
    theme: 'periwinkle',
    link: 'https://resonant-kataifi726e09.netlify.app/',
    source: github,
    sourceLabel: 'GitHub profile',
  },
  {
    title: 'React Search Autocomplete',
    category: 'Open-source package',
    description: 'A customizable React search component with result highlighting, debouncing, and support for server-side data.',
    stack: ['React', 'JavaScript', 'npm'],
    image: search,
    theme: 'lavender',
    link: 'https://www.npmjs.com/package/@hemantnigam/react-search-autocomplete',
    linkLabel: 'npm package',
    source: github + '/react-search-autocomplete',
  },
  {
    title: 'Daily Reads',
    category: 'Publishing platform',
    description: 'A Medium-inspired platform for writing, reading, bookmarking, and discussing articles, powered by the Conduit API.',
    stack: ['React', 'JavaScript', 'Conduit API'],
    image: dailyReads,
    theme: 'sky',
    link: 'https://readarticles.netlify.app/',
    source: github + '/medium-clone',
  },
  {
    title: 'YT Downloader',
    category: 'Web utility',
    description: 'A web app for downloading YouTube video, audio, and playlists in multiple formats.',
    stack: ['React', 'JavaScript'],
    image: youtube,
    theme: 'aqua',
    link: 'https://yt-download.netlify.app/',
    source: github + '/yt_downloader_frontend',
  },
  {
    title: 'Samvidhan Mitra',
    category: 'AI mobile app',
    description: 'An AI-powered guide to the Indian Constitution with English and Hindi questions, voice input, and references.',
    stack: ['Flutter', 'Dart'],
    image: '/samvidhan-mitra.svg',
    theme: 'aqua',
    source: github + '/samvidhan_mitra',
  },
  {
    title: 'Sarkari Job Bot',
    category: 'Telegram bot',
    description: 'Personalized alerts for Indian government jobs, filtered by category, state, and qualification.',
    stack: ['JavaScript', 'Telegram'],
    image: '/sarkari-job-bot.svg',
    theme: 'sky',
    source: 'https://github.com/er-hemantnigam/sarkari-job-bot',
  },
];

export const about = [
  "Hello! My Name is Hemant Nigam. I live in Delhi, India, and I enjoy creating things that live on the internet.",
  "I have serious passion for UI effects, animations and creating intuitive, dynamic user experiences.",
  "I enjoy the constant change in the technologies used in the area and love diving into new frameworks and technologies.",
  "Spending time customizing, improving and tinkering with my work environment and tools is something I enjoy a lot, as it is something I use for many hours daily. It allows me to have it exactly as I desire.",
];

export const experience = [
  {
    company: "Chegg",
    site: "https://www.chegg.com/",
    role: "Senior Software Engineer - Frontend",
    dates: "December 2022 - Present",
    highlights: [
      "Led sprint planning and task delegation across the engineering team, aligning work with product priorities, improving delivery velocity, and fostering team accountability.",
      "Achieved over 1 million page views on Chegg's signed-out pages by leading development using Next.js, ensuring exceptional performance and user engagement.",
      "Responsible for end-to-end development of the learner journey at Chegg Skills, including course enrollment workflows, mentor assignment systems, and full-stack feature delivery.",
      "Engineered scalable backend APIs using GraphQL, creating a Backend-for-Frontend (BFF) layer to efficiently fetch and aggregate data from Contentful CMS to streamline content management, improve accessibility, and enable seamless AWS deployment.",
      "Leveraged AI development tools including Claude Code and Cursor for system design and full-stack feature development, boosting productivity, accelerating delivery cycles, enabling efficient debugging, and improving overall code quality.",
      "Drove A/B experimentation initiatives using Optimizely and Amplitude, leveraging data-driven insights to enhance user experience and optimize feature performance.",
      "Contributed to project success through engaging demos, rigorous code reviews, system design discussions, and driving on-time, high-quality deployments.",
    ],
  },
  {
    company: "Ciena",
    site: "https://www.ciena.com/",
    role: "UI Engineer 2",
    dates: "June 2021 - December 2022",
    highlights: [
      "Bringing mock-ups to life using Ember components that are reusable and performant.",
      "Owns the responsibility of managing and handling modules and repositories.",
      "Proactively contributing in reviewing and approving the UI code PRs.",
      "Participating in high level design (HLD) discussion of epic requirements.",
    ],
  },
  {
    company: "Nagarro",
    site: "https://www.nagarro.com/",
    role: "Senior Frontend Engineer",
    dates: "August 2019 - May 2021",
    highlights: [
      "Build reusable and scalable components using React and Angular.",
      "Extensive use of Redux and React Router.",
      "Created responsive and attractive graphs using ECharts and chart.js library.",
      "Optimized web apps performance using Lighthouse and rectifying front-end-related issues.",
      "Assisted the backend developer on ongoing development projects.",
    ],
  },
  {
    company: "Accenture",
    site: "https://www.accenture.com/",
    role: "Frontend Engineer",
    dates: "February 2019 - July 2019",
    highlights: [
      "Build reusable and interactive web component using React and Vue.",
      "Implement complex data table component using Ag-Grid and Handsontable library.",
      "Build resizable and draggable web components using Gridster.js library.",
    ],
  },
];

export const skills = [
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'GraphQL', icon: 'graphql' },
  { name: 'Angular', icon: 'angular' },
  { name: 'Ember.js', icon: 'ember' },
  { name: 'Vue', icon: 'vue-js' },
  { name: 'Redux', icon: 'redux' },
  { name: 'HTML', icon: 'html' },
  { name: 'CSS', icon: 'css3' },
  { name: 'Git', icon: 'git' },
  { name: 'Kotlin', icon: 'kotlin' },
  { name: 'Python', icon: 'python' },
  { name: 'Claude', icon: 'claude' },
  { name: 'Contentful', icon: 'contentful' },
  { name: 'Retool', icon: 'retool' },
  { name: 'Temporal', icon: 'temporal' },
];
