import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { sprintFlow } from '@/lib/sprint-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';

// Engineering drawing sheet: a framed sheet with zone marks, the blueprint artifact as the main view with
// numbered callouts, a title block bottom-right, a section cut for the problem, a parts list whose item numbers
// match the callouts, and a revision block for readiness.

const zones = ['1', '2', '3', '4', '5', '6'];

function DrawingView() {
  return (
    <div className="bp-view-frame">
      <div className="artifact artifact-blueprint" aria-hidden="true">
        <span className="blueprint-axis blueprint-axis-x" /><span className="blueprint-axis blueprint-axis-y" />
        <span className="blueprint-node node-a" /><span className="blueprint-node node-b" /><span className="blueprint-node node-c" />
        <span className="blueprint-label label-a">ฐานเดิม</span><span className="blueprint-label label-b">ต้นแบบ</span><span className="blueprint-label label-c">ตรวจรับ</span>
        <strong>ONE WORKFLOW</strong><small>baseline → prototype → acceptance</small>
      </div>
      {/* Callout balloons: their numbers are the item numbers of the parts list in #offer. */}
      <ol className="bp-callouts" aria-hidden="true">
        {site.scope.map((item, index) => <li key={item} className={`bp-callout bp-callout-${index + 1}`}><span>{index + 1}</span></li>)}
      </ol>
    </div>
  );
}

export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const dwg = `SE-${String(site.number).padStart(2, '0')}`;

  return (
    <div className={`site-shell bp-shell archetype-${site.design.archetype}`} data-site={site.slug}>
      <header className="site-header bp-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">{String(site.number).padStart(2, '0')}</span>
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <span className="bp-dwg" aria-hidden="true">DWG {dwg} · SHEET 1 / 1</span>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="bp-sheet">
        <div className="bp-zones" aria-hidden="true">{zones.map((zone) => <span key={zone}>{zone}</span>)}</div>

        <section id="top" className="bp-drawing" aria-labelledby="bp-title">
          <div className="bp-copy">
            <p className="bp-tag" aria-hidden="true">GENERAL ARRANGEMENT</p>
            <h1 id="bp-title"><LangText text={site.promise} /></h1>
            <p className="bp-thesis"><LangText text={site.design.thesis} /></p>
            <div className="hero-actions">
              <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
              {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
            </div>
            {/* No portfolio link here: the revision block below holds the page's one link to it (pSEO plan). */}
            {locked ? <p className="locked-note">{site.fit}</p> : null}
            <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
          </div>

          <figure className="bp-view">
            <DrawingView />
            <figcaption><span className="bp-view-no" aria-hidden="true">VIEW 1</span><span lang="en">{site.design.artifactCaption}</span></figcaption>
          </figure>

          <dl className="bp-titleblock" aria-label="ขอบเขตของ vertical">
            <div className="bp-tb-name"><dt lang="en">Project</dt><dd>{site.name}</dd></div>
            <div><dt>สำหรับใคร</dt><dd>{site.buyer}</dd></div>
            <div><dt>เริ่มจาก</dt><dd>{site.offer}</dd></div>
            <div><dt>สถานะ</dt><dd>{readiness.label}</dd></div>
            <div className="bp-tb-meta" aria-hidden="true"><dt>DWG</dt><dd>{dwg}</dd></div>
            <div className="bp-tb-meta" aria-hidden="true"><dt>REV</dt><dd>A</dd></div>
          </dl>
        </section>

        <section className="bp-section-cut" aria-labelledby="bp-problem">
          <p className="bp-tag" aria-hidden="true">SECTION A–A</p>
          <h2 id="bp-problem">โจทย์ที่ต้องทำให้เห็นชัด</h2>
          <div className="bp-dimension" aria-hidden="true"><span className="bp-cut-mark">A</span><i /><span className="bp-cut-mark">A</span></div>
          <p className="bp-problem">{site.problem}</p>
        </section>

        <section id="offer" className="bp-offer" aria-labelledby="bp-offer-title">
          <div className="bp-offer-head">
            <p className="bp-tag" aria-hidden="true">DETAIL B</p>
            <h2 id="bp-offer-title">{site.offer}</h2>
            <p className="bp-lede">{site.offerDetail}</p>
          </div>
          <div className="bp-offer-body">
            <table className="bp-parts">
              <caption>ขอบเขตตั้งต้น</caption>
              <thead><tr><th scope="col" lang="en">Item</th><th scope="col">รายการ</th></tr></thead>
              <tbody>
                {site.scope.map((item, index) => <tr key={item}><td><span className="bp-balloon">{index + 1}</span></td><td><LangText text={item} /></td></tr>)}
              </tbody>
            </table>
            <ol className="bp-notes" aria-label="หมายเหตุทั่วไป">
              <li><h3>สิ่งที่ต้อง build</h3><p>{site.asset}</p></li>
              <li><h3>fit ตอนนี้</h3><p>{site.fit}</p></li>
            </ol>
          </div>
        </section>

        <section id="flow" className="bp-flow" aria-labelledby="flow-title">
          <p className="bp-tag" aria-hidden="true">DETAIL C</p>
          <h2 id="flow-title">Sprint เดินยังไง</h2>
          <FlowDiagram spec={sprintFlow} ariaLabel="Workflow sprint: เลือก workflow เดียว วัด baseline ออกแบบระบบ ส่ง prototype แล้วตรวจรับตาม acceptance criteria" />
        </section>

        <section id="readiness" className="bp-revision" aria-labelledby="bp-readiness">
          <div className="bp-revision-head">
            <p className="bp-tag" aria-hidden="true">REVISION BLOCK</p>
            <h2 id="bp-readiness">สถานะที่พูดได้ตรง ๆ</h2>
            <p className="bp-lede">หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
          </div>
          <div className="bp-rev-row">
            <span className="bp-rev-letter" aria-hidden="true">A</span>
            <div className="readiness-note bp-rev-note">
              <strong>{readiness.label}</strong>
              <p>{readiness.note}</p>
              {/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}
              <a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <footer className="site-footer bp-footer"><span>SE / {site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
      </main>
    </div>
  );
}
