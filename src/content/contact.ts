import { profile } from './profile.ts';

interface Contact {
  readonly label: string;
  readonly address: string;
  readonly href: string;
}

const WWW_PREFIX = 'www.';

function readableAddress(href: string): string {
  const { hostname, pathname } = new URL(href);
  return [hostname.replace(WWW_PREFIX, ''), ...pathname.split('/').filter(Boolean)].join('/');
}

function toContact(label: string, href: string): Contact {
  return { label, address: readableAddress(href), href };
}

export const contact = Object.freeze([
  toContact('LinkedIn', profile.links.linkedin),
  toContact('GitHub', profile.links.github),
]);
