import { Scale, FileSignature, Globe, Building2, Lock, ShieldCheck } from 'lucide-react';

export const megaMenuItems = [
  { 
    id: 'litigation', 
    path: '/services/litigation', 
    title: { th: 'คดีความ', en: 'Litigation & Disputes' }, 
    icon: Scale, 
    desc: { th: 'บริการว่าความและจัดการข้อพิพาท', en: 'Litigation and dispute resolution' }, 
    items: [
      { name: { th: 'คำร้องผู้จัดการมรดก', en: 'Estate Probate & Executor' }, path: '/services/litigation/probate' }, 
      { name: { th: 'คดีเยาวชนและครอบครัว', en: 'Family & Juvenile Law' }, path: '/services/litigation/family' },
      { name: { th: 'คดีแพ่ง', en: 'Civil Litigation' }, path: '/services/litigation/civil' },
      { name: { th: 'คดีอาญา', en: 'Criminal Defense' }, path: '/services/litigation/criminal' }
    ] 
  },
  { 
    id: 'contracts', 
    path: '/services/contracts', 
    title: { th: 'สัญญาทุกประเภท', en: 'Contracts & Agreements' }, 
    icon: FileSignature, 
    desc: { th: 'ร่าง จัดทำ และแปลเอกสาร', en: 'Drafting, reviewing, and translation' }, 
    items: [
      { name: { th: 'ร่างสัญญา', en: 'Contract Drafting' }, path: '/services/contracts/draft-contract' },
      { name: { th: 'จัดทำสัญญา', en: 'Contract Reviewing' }, path: '/services/contracts/make-contract' },
      { name: { th: 'แปลเอกสาร', en: 'Document Translation' }, path: '/services/contracts/translate-contract' }
    ] 
  },
  { 
    id: 'visa', 
    path: '/services/visa', 
    title: { th: 'VISA & Work Permit', en: 'VISA & Work Permit' }, 
    icon: Globe, 
    desc: { th: 'บริการด้านใบอนุญาตทำงาน', en: 'Work permits and Thai visa services' }, 
    items: [
      { name: { th: 'Work Permit', en: 'Work Permit' }, path: '/services/visa/work-permit' },
      { name: { th: 'VISA ในไทย', en: 'Thai Visas' }, path: '/services/visa/visa-service' }
    ] 
  },
  { 
    id: 'notary', 
    path: '/services/notary', 
    title: { th: 'Notary Public', en: 'Notary Public' }, 
    icon: ShieldCheck, 
    desc: { th: 'รับรองเอกสารโดยทนาย', en: 'Notarial services and certifications' }, 
    items: [
      { name: { th: 'รับรองเอกสาร', en: 'Document Certification' }, path: '/services/notary/certify-doc' },
      { name: { th: 'Notary Attorney', en: 'Notary Attorney' }, path: '/services/notary/notary-attorney' }
    ] 
  },
  { 
    id: 'corporate', 
    path: '/services/corporate', 
    title: { th: 'นิติกรรม & จดทะเบียน', en: 'Corporate & Registration' }, 
    icon: Building2, 
    desc: { th: 'จดทะเบียนนิติบุคคลและทรัพย์สินทางปัญญา', en: 'Business registration and IP protection' }, 
    items: [
      { name: { th: 'จดทะเบียนจัดตั้งบริษัท/นิติบุคคล', en: 'Company Registration' }, path: '/services/corporate/corp-register' },
      { name: { th: 'จดทะเบียนเครื่องหมายการค้า (โลโก้)', en: 'Trademark Registration' }, path: '/services/corporate/trademark' },
      { name: { th: 'เปลี่ยนแปลงข้อมูลบริษัท', en: 'Corporate Changes' }, path: '/services/corporate/corp-change' }
    ] 
  },
  { 
    id: 'pdpa', 
    path: '/services/pdpa', 
    title: { th: 'PDPA', en: 'PDPA Services' }, 
    icon: Lock, 
    desc: { th: 'คุ้มครองข้อมูลส่วนบุคคล', en: 'Personal Data Protection Act compliance' }, 
    items: [
      { name: { th: 'ที่ปรึกษา PDPA', en: 'PDPA Consultancy' }, path: '/services/pdpa/pdpa-consult' },
      { name: { th: 'Outsource DPO', en: 'Outsource DPO' }, path: '/services/pdpa/dpo-outsource' }
    ] 
  }
];