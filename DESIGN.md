# Technology — Systems blueprint

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Technology และใช้ visual world เฉพาะของ vertical นี้: blueprint paper / cobalt / pencil line

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง


## Identity (round 2, 2026-12-11)

Own mark, header, nav, button, heading style and hero drawing, so the site no longer shares the agency number box, nav, button and the repeated heading style.

- **Mark**: a title block in miniature (frame, datum target, blue revision delta), `components/site-mark.tsx` (home page header and footer; the service pages keep the shared number box for now).
- **Header**: mono brand, boxed DWG label, nav as a sheet index (joined cells `DET B / REV / SHT 2` over the Thai label). **Button**: blue plate with registration corner marks outside it.
- **Headings**: the problem heading is led by a section bubble (A over 1); detail headings carry a blue edge bar.
- **Hero artifact**: `components/module-drawing.tsx`, a two-view drawing of one workflow module — front view with core, pins, traces and connector, side view, centre and hidden lines, dimension lines without figures, a revision cloud with delta A, leader notes ฐานเดิม / ต้นแบบ / ตรวจรับ. The numbered callouts stay over it.
- **Footer**: a title-block strip (name cell, notice cell, links row).

## Signature artifact

One process, drawn from friction to measurable handoff.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Page structure

หน้าแรกเป็นแผ่นแบบวิศวกรรม (engineering drawing sheet): กรอบแผ่นแบบสองเส้นบนกระดาษ blueprint มีแถบเลขโซน 1–6 ด้านบน (`app/page.tsx`, CSS `.bp-*` ใน `app/globals.css`)

- GENERAL ARRANGEMENT (`#top`): promise (h1), thesis, CTA, ลิงก์ service page; artifact เป็น VIEW 1 ในกรอบเส้นประ มี balloon เลข 1–5 ชี้เข้าแบบ
- Title block มุมขวาล่าง: Project, buyer, offer, สถานะ, DWG และ REV แทนแถว signal 3 ช่อง
- SECTION A–A: problem อยู่ใต้เส้นบอกขนาดระหว่างเครื่องหมายตัด A–A
- DETAIL B (`#offer`): offer, offerDetail; scope เป็นตาราง parts list ที่เลข item ตรงกับ balloon ในแบบ; asset และ fit เป็น NOTE 1–2
- DETAIL C (`#flow`): FlowDiagram
- REVISION BLOCK (`#readiness`): readiness อยู่ในแถว revision "A" มีลิงก์ portfolio หนึ่งลิงก์
- footer เป็นแถบล่างของแผ่นแบบ; จอแคบ: title block เรียงเป็นแถว, โซนเหลือ 3 ช่อง

## Boundaries

สถานะ commercial คือ target / P1; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#dfeef5` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#c9e0eb` | panel (`--panel`) |
| `--color-fg` | `#0b2635` | ตัวอักษรหลัก (`--ink`) 13.17:1 บนพื้นหลัง |
| `--color-fg-muted` | `#446373` | ตัวอักษรรอง (`--muted`) 5.4:1 บนพื้นหลัง, 4.68:1 บน panel |
| `--color-accent` | `#1759c8` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#edf8fb` | ตัวอักษรบนพื้นสีเน้น 5.89:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#9dbdce` | เส้น (`--line`) |
| `--color-focus` | `#0b2635` | focus ring ใช้ `--ink` ตาม ux-floor.css, 13.17:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี
