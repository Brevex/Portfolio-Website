import { locales, type Locale } from '../locales/index.ts';
import { contact } from './contact.ts';
import { education } from './education.ts';
import { experience } from './experience.ts';
import { profile } from './profile.ts';
import { projects } from './projects.ts';
import { technologies } from './technologies.ts';

type SectionId = keyof Locale['sections'];

interface Section {
  readonly id: SectionId;
  readonly title: string;
  readonly entries: readonly object[];
}

interface LanguageLink extends Pick<Locale, 'lang' | 'name'> {
  readonly href: string;
}

interface SiteContent extends Readonly<Record<SectionId, Section>> {
  readonly lang: string;
  readonly ogLocale: string;
  readonly ui: Locale['ui'];
  readonly profile: typeof profile & Locale['profile'];
  readonly technologies: typeof technologies;
  readonly navigation: readonly Section[];
  readonly languages: readonly LanguageLink[];
}

function withTexts<Key extends string>(
  facts: readonly { readonly key: Key }[],
  texts: Readonly<Record<Key, object>>,
): readonly object[] {
  return facts.map((entry) => ({ ...entry, ...texts[entry.key] }));
}

function languageLinks(current: Locale): readonly LanguageLink[] {
  const root = current.path ? '../' : './';
  return locales
    .filter((locale) => locale !== current)
    .map(({ lang, name, path }) => ({ lang, name, href: `${root}${path}` }));
}

function siteContent(locale: Locale): SiteContent {
  const section = (id: SectionId, entries: readonly object[]): Section => ({
    id,
    title: locale.sections[id],
    entries,
  });

  const sections = {
    experience: section('experience', withTexts(experience, locale.experience)),
    projects: section('projects', withTexts(projects, locale.projects)),
    education: section('education', withTexts(education, locale.education)),
    contact: section('contact', contact),
  } satisfies Record<SectionId, Section>;

  return {
    ...sections,
    lang: locale.lang,
    ogLocale: locale.lang.replace('-', '_'),
    ui: locale.ui,
    profile: { ...profile, ...locale.profile },
    technologies,
    navigation: Object.values(sections),
    languages: languageLinks(locale),
  };
}

export const pages: Readonly<Record<string, SiteContent>> = Object.freeze(
  Object.fromEntries(locales.map((locale) => [locale.path, siteContent(locale)])),
);
