import { globSync, readFileSync } from 'node:fs';
import { extname, parse, resolve } from 'node:path';

import Handlebars from 'handlebars';
import { normalizePath, type Plugin } from 'vite';

interface HtmlTemplatesOptions {
  readonly partials: readonly string[];
  readonly pages: Readonly<Record<string, object>>;
}

const PAGE_FILE = 'index.html';
const ROOT_PATH = '';
const PARTIAL_EXTENSIONS: readonly string[] = ['.html', '.svg'];
const PARTIAL_GLOB = `**/*{${PARTIAL_EXTENSIONS.join(',')}}`;

class DuplicatePartialError extends Error {
  override readonly name = 'DuplicatePartialError';

  constructor(partial: string, files: readonly string[]) {
    super(`Partial "${partial}" duplicado: ${files.join(' e ')}`);
  }
}

function readPartials(directories: readonly string[]): Readonly<Record<string, string>> {
  const files = directories.flatMap((directory) =>
    globSync(PARTIAL_GLOB, { cwd: directory }).map((path) => resolve(directory, path)),
  );

  return Object.fromEntries(
    files.map((file) => {
      const { name } = parse(file);
      const owners = files.filter((other) => parse(other).name === name);
      if (owners.length > 1) throw new DuplicatePartialError(name, owners);
      return [name, readFileSync(file, 'utf8').trim()];
    }),
  );
}

export function htmlTemplates({ partials, pages }: HtmlTemplatesOptions): Plugin {
  const template = resolve(PAGE_FILE);
  const directories = partials.map((directory) => normalizePath(resolve(directory)));
  const outputs = Object.keys(pages).map((path) => normalizePath(resolve(path, PAGE_FILE)));

  const isPartial = (file: string): boolean =>
    PARTIAL_EXTENSIONS.includes(extname(file)) && directories.some((directory) => file.startsWith(`${directory}/`));

  const pageAt = (url: string): object | undefined => {
    const folder = Object.keys(pages).find((path) => path && url.startsWith(`/${path}`));
    return pages[folder ?? ROOT_PATH];
  };

  const render = (html: string, page: object | undefined): string => {
    const handlebars = Handlebars.create();
    handlebars.registerPartial(readPartials(directories));
    return handlebars.compile(html, { strict: true })(page);
  };

  return {
    name: 'html-templates',

    config: () => ({ build: { rolldownOptions: { input: outputs } } }),
    resolveId: (id) => (outputs.includes(id) ? id : undefined),
    load: (id) => (outputs.includes(id) ? readFileSync(template, 'utf8') : undefined),

    transformIndexHtml: {
      order: 'pre',
      handler: (html, { path, originalUrl = path }) => render(html, pageAt(originalUrl)),
    },

    hotUpdate({ file }) {
      if (!isPartial(file)) return;
      this.environment.hot.send({ type: 'full-reload' });
      return [];
    },
  };
}
