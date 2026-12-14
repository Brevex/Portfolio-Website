import { logos } from './logos.ts';
import type { TimelineFacts } from './timeline.ts';

export const education = Object.freeze([
  {
    key: 'computerScience',
    logo: logos.ufrn,
    start: '2025/08',
    end: null,
    stack: [],
  },
  {
    key: 'informationTechnology',
    logo: logos.ufrn,
    start: '2022/03',
    end: '2025/09',
    stack: [],
  },
] as const satisfies readonly TimelineFacts[]);
