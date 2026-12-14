import { logos } from './logos.ts';
import type { TimelineFacts } from './timeline.ts';

export const experience = Object.freeze([
  {
    key: 'assistant',
    logo: logos.imd,
    start: '2026/02',
    end: null,
    stack: ['Python', 'FastAPI', 'PyTorch', 'GPT', 'MLOps', 'Postgres', 'Docker'],
  },
  {
    key: 'inspection',
    logo: logos.imd,
    start: '2025/01',
    end: '2025/12',
    stack: ['Python', 'PyTorch', 'YOLO', 'CNN', 'OpenCV', 'CUDA', 'Pandas', 'FastAPI', 'Postgres', 'Docker', 'Linux'],
  },
  {
    key: 'research',
    logo: logos.institutoDoCerebro,
    start: '2024/07',
    end: '2025/01',
    stack: ['Python', 'PyTorch', 'TensorFlow', 'OpenCV', 'YOLO', 'CNN', 'HMM', 'LLM', 'Pandas', 'Docker', 'Linux'],
  },
] as const satisfies readonly TimelineFacts[]);
