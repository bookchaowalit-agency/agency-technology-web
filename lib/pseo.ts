export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "ai-automation-workflow-sprint",
  "name": "ทดลองใช้ AI และ automation กับงานเดียว",
  "title": "ทำงานซ้ำหนึ่งงานให้อัตโนมัติ และวัดผลได้",
  "description": "เริ่มจากงานเดียว วัดตัวเลขก่อนทำ กำหนดจุดที่คนต้องตรวจ แล้วส่งต้นแบบที่ทีมตรวจรับได้",
  "intent": "ต้องการเริ่มใช้ AI หรือ automation กับงานจริง โดยยังคุมขอบเขต ความเสี่ยง และการวัดผลได้",
  "buyer": "CTO, CIO และผู้บริหารฝ่ายปฏิบัติการ",
  "context": "ทดลองกับขั้นตอนงานเดียว ไม่ใช่โครงการย้ายระบบทั้งองค์กร",
  "workflow": [
    "เลือกงานเดียว และระบุคนรับผิดชอบผลลัพธ์",
    "เก็บตัวเลขก่อนทำ ข้อมูลเข้า กรณียกเว้น และเกณฑ์ตรวจรับ",
    "ออกแบบระบบอัตโนมัติ พร้อมจุดให้คนตรวจ ขอบเขตข้อมูล และวิธีถอยกลับ",
    "ส่งต้นแบบและหลักฐานผลทดลอง ให้ทีมตัดสินใจรอบต่อไป"
  ],
  "deliverables": [
    "แผนผังขั้นตอนงานและตัวเลขก่อนทำที่ตรวจย้อนได้",
    "แบบของระบบ พร้อมจุดอนุมัติและกรณีที่ต้องให้คนตรวจ",
    "ต้นแบบหรือการเชื่อมระบบบางส่วนตามขอบเขตที่ตกลง",
    "รายการตรวจรับและคำแนะนำสำหรับการทดลองรอบถัดไป"
  ],
  "evidence": [
    "แนวทางนี้มาจากระบบ automation ที่ใช้ภายในและหลักตรวจความพร้อมด้าน AI ยังไม่ใช่ผลงานลูกค้า",
    "ผลลัพธ์ของลูกค้าต้องเก็บและขออนุมัติแยกก่อนนำมาอ้างเป็นกรณีศึกษา",
    "ไม่อ้างว่าจะเพิ่มผลผลิต ไม่มีข้อตกลงระดับบริการ (SLA) หรือใบรับรองความปลอดภัย"
  ],
  "readiness": "ยังเป็นช่วงนำร่อง ก่อนเริ่มงานต้องยืนยันหัวหน้าด้านเทคโนโลยี เจ้าของงาน ตัวเลขก่อนทำ การตรวจเรื่องข้อมูลส่วนบุคคลและความปลอดภัย และวิธีส่งมอบ",
  "agencySlug": "technology",
  "agencyName": "Technology",
  "agencyThaiName": "เทคโนโลยีและระบบ",
  "agencyStatus": "target",
  "agencyStage": "P1"
};
