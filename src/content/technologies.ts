interface Technology {
  readonly name: string;
  readonly icon: string;
}

export const technologies = Object.freeze([
  { name: 'Python', icon: 'python' },
  { name: 'Rust', icon: 'rust' },
  { name: 'PyTorch', icon: 'pytorch' },
  { name: 'OpenCV', icon: 'opencv' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'Postgres', icon: 'postgresql' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Linux', icon: 'linux' },
] as const satisfies readonly Technology[]);
