interface ProjectFacts {
  readonly key: string;
  readonly name: string;
  readonly href: string;
  readonly visual: string;
}

export const projects = Object.freeze([
  {
    key: 'argos',
    name: 'Argos',
    href: 'https://github.com/Brevex/Argos',
    visual: 'disk-scan',
  },
] as const satisfies readonly ProjectFacts[]);
