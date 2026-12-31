// Hero artifact: a two-view technical drawing of one workflow module — front view with the core, traces and a
// connector, a side view, centre lines, hidden lines, dimension lines without figures, leader notes
// (ฐานเดิม / ต้นแบบ / ตรวจรับ) and a revision cloud. No product or measurement is claimed.
import type { ReactNode } from 'react';

function cloud(x: number, y: number, w: number, h: number, r = 7) {
  const parts: string[] = [`M${x} ${y}`];
  for (let i = x; i < x + w; i += r * 2) parts.push(`a${r} ${r} 0 0 1 ${r * 2} 0`);
  for (let j = y; j < y + h; j += r * 2) parts.push(`a${r} ${r} 0 0 1 0 ${r * 2}`);
  for (let i = x + w; i > x; i -= r * 2) parts.push(`a${r} ${r} 0 0 1 ${-r * 2} 0`);
  for (let j = y + h; j > y; j -= r * 2) parts.push(`a${r} ${r} 0 0 1 0 ${-r * 2}`);
  return parts.join(' ');
}

// Callout leaders in viewBox units: balloon centre (bx, by) → the feature it marks (tx, ty). The HTML balloons
// are placed at the same points (see .bp-callout-N in globals.css), so leaders stay on the module at any width.
export const CALLOUTS = [
  { bx: 24, by: 24, tx: 76, ty: 86, part: 'จุดยึดมุมของโมดูล' },
  { bx: 320, by: 24, tx: 298, ty: 108, part: 'ขั้วต่อด้านขวา' },
  { bx: 460, by: 130, tx: 420, ty: 140, part: 'ภาพด้านข้าง' },
  { bx: 460, by: 24, tx: 418, ty: 72, part: 'ด้านบนของภาพด้านข้าง' },
  { bx: 24, by: 300, tx: 60, ty: 250, part: 'ฐานของกล่อง' },
];

// Text equivalent of the drawing for screen readers: which feature each numbered callout points to, with the
// parts-list item that carries the same number.
export function drawingLabel(items: readonly string[]): string {
  const keyed = items.slice(0, CALLOUTS.length).map((item, i) => `${i + 1} ${item}: ชี้ที่${CALLOUTS[i].part}`);
  return `แบบวาดโมดูลหนึ่งชิ้น ภาพด้านหน้าและด้านข้าง หมายเลขบนภาพตรงกับตารางขอบเขตตั้งต้น: ${keyed.join('; ')}`;
}

// With a label the drawing is one image for screen readers (its parts are hidden); without one it is decorative.
export function ModuleDrawing({ callouts = 0, label, children }: { callouts?: number; label?: string; children?: ReactNode }) {
  const pins = [0, 1, 2, 3, 4];
  return (
    <div className="artifact artifact-blueprint md-art" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <svg viewBox="0 0 480 330" focusable="false" aria-hidden="true">
        {CALLOUTS.slice(0, callouts).map(({ bx, by, tx, ty }) => <g key={`${bx}${by}`} className="md-callout"><line x1={bx} y1={by} x2={tx} y2={ty} /><circle cx={tx} cy={ty} r="2.5" /></g>)}
        {/* dimension lines */}
        <line x1="60" y1="64" x2="60" y2="36" className="md-ext" /><line x1="300" y1="64" x2="300" y2="36" className="md-ext" />
        <line x1="66" y1="44" x2="294" y2="44" className="md-dim" /><path d="M60 44 l9 -4 v8 z M300 44 l-9 -4 v8 z" className="md-arrow" />
        <text x="180" y="38" textAnchor="middle" className="md-small">W</text>
        <line x1="52" y1="70" x2="26" y2="70" className="md-ext" /><line x1="52" y1="250" x2="26" y2="250" className="md-ext" />
        <line x1="34" y1="76" x2="34" y2="244" className="md-dim" /><path d="M34 70 l-4 9 h8 z M34 250 l-4 -9 h8 z" className="md-arrow" />
        <text x="22" y="164" textAnchor="middle" className="md-small">H</text>

        {/* front view enclosure + hidden cavity */}
        <rect x="60" y="70" width="240" height="180" rx="8" className="md-obj" />
        <rect x="78" y="88" width="204" height="144" rx="4" className="md-hidden" />
        {[[76, 86], [284, 86], [76, 234], [284, 234]].map(([cx, cy]) => <g key={`${cx}${cy}`}><circle cx={cx} cy={cy} r="5" className="md-obj-thin" /><line x1={cx - 9} y1={cy} x2={cx + 9} y2={cy} className="md-center" /><line x1={cx} y1={cy - 9} x2={cx} y2={cy + 9} className="md-center" /></g>)}

        {/* core with pins */}
        <rect x="140" y="122" width="76" height="76" rx="3" className="md-core" />
        {pins.map((i) => <g key={i}><line x1={150 + i * 14} y1="122" x2={150 + i * 14} y2="112" className="md-pin" /><line x1={150 + i * 14} y1="198" x2={150 + i * 14} y2="208" className="md-pin" /><line x1="140" y1={132 + i * 14} x2="130" y2={132 + i * 14} className="md-pin" /><line x1="216" y1={132 + i * 14} x2="226" y2={132 + i * 14} className="md-pin" /></g>)}
        <line x1="120" y1="160" x2="236" y2="160" className="md-center" /><line x1="178" y1="102" x2="178" y2="218" className="md-center" />

        {/* traces to connector */}
        <polyline points="226,132 250,132 250,120 288,120" className="md-trace" />
        <polyline points="226,160 288,160" className="md-trace" />
        <polyline points="226,188 250,188 250,200 288,200" className="md-trace" />
        <rect x="288" y="108" width="20" height="104" className="md-obj md-fill" />
        {[118, 134, 150, 166, 182, 198].map((y) => <line key={y} x1="292" y1={y} x2="304" y2={y} className="md-pin" />)}

        {/* revision cloud + delta */}
        <path d={cloud(126, 106, 112, 112)} className="md-cloud" />
        <path d="M246 92 l9 -15 l9 15 z" className="md-delta" /><text x="255" y="90" textAnchor="middle" className="md-delta-t">A</text>

        {/* side view */}
        <text x="395" y="58" textAnchor="middle" className="md-small md-side">SIDE</text>
        <rect x="370" y="70" width="50" height="180" rx="6" className="md-obj" />
        <line x1="384" y1="78" x2="384" y2="242" className="md-hidden" /><line x1="406" y1="78" x2="406" y2="242" className="md-hidden" />
        <line x1="395" y1="62" x2="395" y2="258" className="md-center" />
        <line x1="300" y1="160" x2="370" y2="160" className="md-proj" />

        {/* leader notes */}
        <g className="md-leader"><circle cx="96" cy="230" r="3" /><polyline points="96,230 100,286 110,286" /></g>
        <text x="114" y="290" className="md-note">ฐานเดิม</text>
        <g className="md-leader"><circle cx="196" cy="186" r="3" /><polyline points="196,186 226,286 236,286" /></g>
        <text x="240" y="290" className="md-note">ต้นแบบ</text>
        <g className="md-leader"><circle cx="304" cy="210" r="3" /><polyline points="304,210 350,286 360,286" /></g>
        <text x="364" y="290" className="md-note">ตรวจรับ</text>

        <text x="180" y="16" textAnchor="middle" className="md-title">ONE WORKFLOW</text>
        <text x="470" y="318" textAnchor="end" className="md-small md-seq">baseline → prototype → acceptance</text>
      </svg>
      {children}
    </div>
  );
}
