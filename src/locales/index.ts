import { enUS } from './en-US.ts';
import { ptBR } from './pt-BR.ts';

export type Locale = Readonly<typeof ptBR>;

export const locales: readonly Locale[] = Object.freeze([ptBR, enUS].map((locale) => Object.freeze(locale)));
