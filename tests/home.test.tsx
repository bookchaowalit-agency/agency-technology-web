import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/page';
import { sprintFlow } from '@/lib/sprint-flow';
import NotFound from '@/app/not-found';
import ServicesPage from '@/app/services/page';
import { PseoLandingPage } from '@/components/pseo-page';
import { pseoService } from '@/lib/pseo';
import { readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { CALLOUTS, drawingLabel } from '@/components/module-drawing';

// renderToString escapes text, so data copy such as "R&D" appears as "R&amp;D".
const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

describe('home page', () => {
  it('renders the promise, scope, readiness and the no-intake notice', () => {
    const html = renderToString(<HomePage />);
    expect(html.replace(/<[^>]*>/g, "")).toContain(esc(site.promise));
    for (const item of site.scope) expect(html.replace(/<[^>]*>/g, "")).toContain(esc(item));
    expect(html).toContain(esc(readinessCopy(site.status).label));
    expect(html).toContain('เว็บนี้ไม่มีแบบฟอร์มและไม่เก็บข้อมูลลูกค้า');
    expect(html).toContain('ไม่มีชื่อหรือผลงานลูกค้า');
    // Internal stage codes, palette names and status tags stay off the public page.
    for (const note of ['no client claims', 'content-safe', 'message testing', `${site.stage} / ${site.status}`, site.design.material]) expect(html).not.toContain(esc(note));
  });

  it('gives the callout drawing a text equivalent: each number, its parts-list item and the feature it marks', () => {
    const html = renderToString(<HomePage />);
    const label = drawingLabel(site.scope);
    expect(html).toContain(`role="img" aria-label="${esc(label)}"`);
    site.scope.forEach((item, i) => expect(label).toContain(`${i + 1} ${item}: ชี้ที่${CALLOUTS[i].part}`));
  });

  it('renders the sprint flow diagram with its first step and controls', () => {
    const html = renderToString(<HomePage />);
    expect(html).toContain('id="flow"');
    expect(html).toContain('เริ่มอย่างไร');
    expect(html).toContain(esc(sprintFlow.steps[0].text));
    // React marks text boundaries with <!-- --> comments; compare the text only.
    expect(html.replace(/<!-- -->/g, '')).toContain('1 / ' + sprintFlow.steps.length);
  });

  it('links twice to the pre-rendered service page and has no form', () => {
    const html = renderToString(<HomePage />);
    // next/link adds the trailing slash (trailingSlash: true) only inside a Next build.
    expect(html.match(new RegExp(`href="/services/${pseoService.slug}/?"`, 'g'))).toHaveLength(2);
    expect(html).not.toMatch(/<form/);
  });
});

describe('intake link', () => {
  it('leads out to the approved form once, from the home page only', () => {
    const html = renderToString(<HomePage />);
    expect(html.split('href="https://crm.bookchaowalit.com/inquiry/technology"')).toHaveLength(2);
    expect(html.slice(html.lastIndexOf('<footer'))).not.toContain('https://crm.bookchaowalit.com/inquiry/technology');
    for (const page of [<PseoLandingPage key="service" />, <ServicesPage key="index" />, <NotFound key="missing" />]) expect(renderToString(page)).not.toMatch(/crm\.bookchaowalit\.com|baanklang/);
  });
});

describe('service pages', () => {
  it('renders the workflow, deliverables, evidence boundary and readiness gate', () => {
    const html = renderToString(<PseoLandingPage />);
    expect(html).toContain(esc(pseoService.title));
    for (const item of [...pseoService.workflow, ...pseoService.deliverables, ...pseoService.evidence]) expect(html).toContain(esc(item));
    expect(html).toContain(esc(pseoService.readiness));
    expect(html).toContain('หน้านี้ไม่มีแบบฟอร์มและไม่เก็บข้อมูล');
    expect(html).not.toMatch(/<form/);
  });

  it('escapes < in the JSON-LD so copy cannot close the script tag', () => {
    const html = renderToString(<PseoLandingPage service={{ ...pseoService, title: '</script><b>x' }} />);
    const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1] ?? '';
    expect(json).toContain('\\u003c/script>');
    expect(JSON.parse(json)[0].name).toBe('</script><b>x');
  });

  it('renders the service index and the not-found page', () => {
    expect(renderToString(<ServicesPage />)).toContain(esc(pseoService.title));
    expect(renderToString(<NotFound />)).toContain('ไม่พบหน้านี้');
    expect(renderToString(<NotFound />)).toContain('href="/"');
  });
});
