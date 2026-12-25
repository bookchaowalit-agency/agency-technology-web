import { BadgeCheck, FlaskConical, Gauge, PencilRuler, Workflow } from '@lucide/icons';
import type { FlowSpec } from '@bookchaowalit/ui-flow-diagram';

// The workflow sprint as a moving diagram; wording follows site.offerDetail and site.promise.
export const sprintFlow: FlowSpec = {
  nodes: [
    { id: 'workflow', name: 'งานเดียว', col: 0, row: 0, icon: Workflow },
    { id: 'baseline', name: 'วัดก่อนทำ', col: 1, row: 0, icon: Gauge },
    { id: 'design', name: 'ออกแบบระบบ', col: 2, row: 0, icon: PencilRuler },
    { id: 'prototype', name: 'ต้นแบบ', col: 3, row: 0, icon: FlaskConical },
    { id: 'acceptance', name: 'ตรวจรับ', col: 4, row: 0, icon: BadgeCheck },
  ],
  steps: [
    { edges: [['workflow', 'baseline']], text: 'เลือกงานเดียวที่ติดขัด แล้ววัดตัวเลขก่อนเริ่ม' },
    { edges: [['baseline', 'design']], text: 'ออกแบบระบบ AI, data หรือ automation สำหรับงานนั้น' },
    { edges: [['design', 'prototype']], text: 'ส่งต้นแบบที่มีเกณฑ์ตรวจรับ' },
    { edges: [['prototype', 'acceptance']], text: 'ตรวจรับตามเกณฑ์ที่ตกลงไว้' },
    { edges: [], nodes: ['baseline', 'acceptance'], text: 'ผลที่ได้วัดเทียบกับตัวเลขก่อนทำได้' },
  ],
};
