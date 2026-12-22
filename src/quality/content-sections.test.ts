import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
import { describe, expect, it } from 'vitest';
import { defaultLocale, locales } from '../i18n/config';
import { routePath, type RouteId } from '../i18n/routes';

const distRoot = path.resolve('dist');
const hasBuild = fs.existsSync(distRoot);
// Każda podstrona renderuje sekcje z JSON-a własnym komponentem: karta techniczna (SpecRows) albo karta zlecenia (JobCards).
const baseCases: { route: RouteId; dataFile: string; kind: 'spec' | 'job' }[] = [
  { route: 'about', dataFile: 'about.json', kind: 'spec' },
  { route: 'contact', dataFile: 'contact.json', kind: 'spec' },
  { route: 'service-two', dataFile: 'services-service-two.json', kind: 'spec' },
  { route: 'service-three', dataFile: 'services-service-three.json', kind: 'spec' },
  { route: 'service-one', dataFile: 'services-service-one.json', kind: 'spec' },
  { route: 'work', dataFile: 'work.json', kind: 'job' },
];
const pageCases = locales.flatMap((locale) => baseCases.map((item) => ({ ...item, locale, path: routePath(item.route, locale) })));

function getRenderedRoute(routePathname: string): string {
  return path.join(distRoot, ...routePathname.split('/').filter(Boolean), 'index.html');
}

// Składnik typografii zamienia spację po krótkim słowie na twardą spację (U+00A0). `\s` w JS obejmuje ją, więc wystarczy zwykła normalizacja.
const squeeze = (value: string) => value.replace(/\s+/g, ' ').trim();

// Karta zlecenia dzieli treść na pola (dt/dd) i usuwa końcową kropkę wartości, więc porównujemy bez spacji, dwukropków i kropek.
const compact = (value: string) => value.replace(/\s+/g, '').replace(/[.:]/g, '');

describe.skipIf(!hasBuild)('shared content sections rendered output', () => {
  it.each(pageCases)('$path renders every section in order with its heading and body', ({ path: routePathname, locale, dataFile, kind }) => {
    const outputPath = getRenderedRoute(routePathname);
    // Tłumaczenie może jeszcze nie istnieć, wtedy strona renderuje się z języka domyślnego.
    const localePath = path.resolve('src/data', locale, 'pages', dataFile);
    const dataPath = fs.existsSync(localePath) ? localePath : path.resolve('src/data', defaultLocale, 'pages', dataFile);
    const pageData = JSON.parse(fs.readFileSync(dataPath, 'utf8')) as {
      sections: Array<{ heading: string; body: string }>;
    };
    const $ = load(fs.readFileSync(outputPath, 'utf8'));

    expect(fs.existsSync(outputPath)).toBe(true);

    if (kind === 'spec') {
      const rows = $('.tq-spec__row');
      expect(rows).toHaveLength(pageData.sections.length);
      pageData.sections.forEach((section, index) => {
        const row = rows.eq(index);
        expect(squeeze(row.find('.tq-spec__heading').text())).toBe(squeeze(section.heading));
        expect(squeeze(row.find('.tq-spec__body').text())).toBe(squeeze(section.body));
      });
      return;
    }

    const jobs = $('.tq-job');
    expect(jobs).toHaveLength(pageData.sections.length);
    pageData.sections.forEach((section, index) => {
      const job = jobs.eq(index);
      expect(squeeze(job.find('.tq-job__title').text())).toBe(squeeze(section.heading));
      const fields = job.find('dl.tq-job__fields');
      // Treść bez etykiet zostaje akapitem, z etykietami rozpisuje się na pola. Oba warianty muszą oddać całą treść.
      const rendered = fields.length ? fields.find('dt, dd').map((_, node) => $(node).text()).get().join('') : job.find('.tq-job__body').text();
      expect(compact(rendered)).toBe(compact(section.body));
    });
  });
});

const legalCases = locales.flatMap((locale) =>
  (['cookies', 'privacy-policy', 'terms'] as const).map((route) => ({ locale, route, path: routePath(route, locale) })),
);

describe.skipIf(!hasBuild)('legal documents rendered output', () => {
  it.each(legalCases)('$path renders every section with company data filled in', ({ path: routePathname, locale, route }) => {
    const pageData = JSON.parse(fs.readFileSync(path.resolve('src/data', locale, 'pages', `${route}.json`), 'utf8')) as { body: string };
    const html = fs.readFileSync(getRenderedRoute(routePathname), 'utf8');
    const $ = load(html);
    const headings = pageData.body.split('\n').filter((line) => line.startsWith('## '));

    expect($('.legal-doc__body h2')).toHaveLength(headings.length);
    expect(html).not.toMatch(/\{\{[A-Z_]+\}\}/);
    expect($('.legal-doc__nav [aria-current="page"]')).toHaveLength(1);
  });
});
