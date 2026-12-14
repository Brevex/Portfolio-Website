import type { Locale } from './index.ts';

export const enUS: Locale = {
  lang: 'en-US',
  name: 'English',
  path: 'en/',

  profile: {
    role: 'AI and computer vision developer',
    summary:
      'Development of artificial intelligence systems, covering model training, image processing and back end. Experience in industrial automation, corporate IT processes and scientific research.',
    expertise: ['AI', 'COMPUTER VISION', 'BACK END'],
  },

  sections: {
    experience: 'experience',
    projects: 'projects',
    education: 'education',
    contact: 'contact',
  },

  experience: {
    assistant: {
      title: 'AI and back-end developer',
      organization: 'Instituto Metrópole Digital',
      summary: 'Conversational assistant based on AI agents for internal IT processes.',
      description:
        'Development of a conversational assistant, based on AI agents, to simplify internal IT processes at a multinational company. The solution interprets requests in natural language, identifies the corresponding procedure in a catalog, collects and validates the information with the user and forwards the request for execution, which can be automated.',
      highlights: [
        'Fine-tuning of LLMs for a corporate environment with its own rules and procedures.',
        'Back-end development in Python, with FastAPI and Postgres.',
        'Reduced bureaucracy and improved efficiency in a large-scale infrastructure.',
      ],
    },
    inspection: {
      title: 'AI developer',
      organization: 'Instituto Metrópole Digital',
      summary: 'Computer vision system for real-time detection and classification of fabric defects.',
      description:
        'Development of an industrial automation system for fabric defect detection, applied to large-scale production at a textile manufacturer. The system processes images in real time and classifies each defect by type, severity and location.',
      highlights: [
        'Computer vision model developed from scratch for the application.',
        'Real-time image processing, optimized for NVIDIA GPUs with CUDA.',
        'Integration of the system with edge devices.',
      ],
    },
    research: {
      title: 'AI research assistant',
      organization: 'Brain Institute, UFRN',
      summary: 'Behavioral analysis of primates with artificial intelligence and computer vision.',
      description:
        'Undergraduate research on the behavioral analysis of primates in complex environments. Application of artificial intelligence and computer vision models to analyze and catalog individual behavior, with a focus on identifying vocalization patterns under different circumstances and studying how the animals communicate.',
      highlights: [
        'Integration of the models into a web system that serves different research laboratories.',
        'Work in a multidisciplinary team, as the interface between researchers and developers.',
      ],
    },
  },

  education: {
    computerScience: {
      title: 'Bachelor’s degree in Computer Science',
      organization: 'Federal University of Rio Grande do Norte',
      summary: 'Second stage: theory of computation, compilers, AI and computer vision.',
      description:
        'Second stage of a two-stage undergraduate program, one of the options offered by UFRN after the bachelor’s degree in Information Technology. Covers formal languages, compilers, computer organization, algebraic structures, artificial intelligence and computer vision.',
      highlights: [],
    },
    informationTechnology: {
      title: 'Bachelor’s degree in Information Technology',
      organization: 'Federal University of Rio Grande do Norte',
      summary: 'First stage: programming, data structures, networks and operating systems.',
      description:
        'First stage of the undergraduate program, covering the fundamentals of programming, data structures, databases, networks and operating systems. Electives in machine learning, data science, concurrent programming, web development and the Internet of Things.',
      highlights: [],
    },
  },

  projects: {
    argos: {
      summary: 'Recovery of deleted photos from hard drives and SSDs, even when fragmented.',
      description:
        'Tool that recovers images by reading the disk directly. The content of a deleted photo remains on the disk until it is overwritten, sometimes split into fragments. Argos scans the disk in read-only mode, identifies these fragments and reconstructs the image. Data that has already been overwritten cannot be recovered.',
      facts: [
        {
          label: 'Safety',
          value:
            'Read-only access to the disk. Each recovered photo includes its original position and a SHA-256 hash.',
        },
        {
          label: 'Accuracy',
          value:
            'In automated tests, it reconstructs at least 85% of the photos split into 2 or 3 fragments, with no false positives.',
        },
        {
          label: 'Compatibility',
          value: 'NTFS, ext2/3/4, FAT32, exFAT, APFS and btrfs, on Linux, Windows and macOS.',
        },
        {
          label: 'Technologies',
          value: 'Rust for the engine; Tauri, Svelte and TypeScript for the interface.',
        },
      ],
    },
  },

  ui: {
    skipToContent: 'Skip to content',
    backToStart: 'back to start',
    backToTop: 'back to top',
    mainMenu: 'Main',
    introduction: 'Introduction',
    talkOnLinkedin: 'chat on LinkedIn',
    view: 'view',
    monitor: 'Old monitor that inspects fabric and frames the defects',
    technologies: 'Technologies',
    highlights: 'Highlights',
    present: 'present',
    showDetails: 'show details',
    hideDetails: 'hide details',
    viewCode: 'view code on GitHub',
    diskScan:
      'A scan runs across the map of a disk, finds scattered pieces of a photo and puts the image back together.',
    diskScanCaption: 'Demo with a simulated disk.',
    footerNote: 'Made with pixels.',
  },
};
