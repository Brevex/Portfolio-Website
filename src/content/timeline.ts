import type { logos } from './logos.ts';

type YearMonth = `${number}/${number}`;

export interface TimelineFacts {
  readonly key: string;
  readonly logo: (typeof logos)[keyof typeof logos];
  readonly start: YearMonth;
  readonly end: YearMonth | null;
  readonly stack: readonly string[];
}
