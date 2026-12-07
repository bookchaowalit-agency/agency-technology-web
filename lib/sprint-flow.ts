import { BadgeCheck, FlaskConical, Gauge, PencilRuler, Workflow } from '@lucide/icons';
import type { FlowSpec } from '@bookchaowalit/ui-flow-diagram';

// The workflow sprint as a moving diagram; wording follows site.offerDetail and site.promise.
export const sprintFlow: FlowSpec = {
  nodes: [
    { id: 'workflow', name: 'Workflow เดียว', col: 0, row: 0, icon: Workflow },
    { id: 'baseline', name: 'Baseline', col: 1, row: 0, icon: Gauge },
    { id: 'design', name: 'ออกแบบระบบ', col: 2, row: 0, icon: PencilRuler },
    { id: 'prototype', name: 'Prototype', col: 3, row: 0, icon: FlaskConical },
    { id: 'acceptance', name: 'Acceptance', col: 4, row: 0, icon: BadgeCheck },
  ],
  steps: [
    { edges: [['workflow', 'baseline']], text: 'เลือก process เดียวที่ติดขัด แล้ววัด baseline ก่อนเริ่ม' },
    { edges: [['baseline', 'design']], text: 'ออกแบบระบบ AI, data หรือ automation สำหรับ process นั้น' },
    { edges: [['design', 'prototype']], text: 'ส่ง prototype ที่มี acceptance criteria' },
    { edges: [['prototype', 'acceptance']], text: 'ตรวจรับตาม acceptance criteria ที่ตกลงไว้' },
    { edges: [], nodes: ['baseline', 'acceptance'], text: 'ผลที่ได้วัดเทียบกับ baseline เดิมได้' },
  ],
};
