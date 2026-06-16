import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronRight, CheckCircle2, PhoneCall, MessageCircle, 
  Scale, ShieldCheck, FileText, ChevronDown, ListOrdered, FileBadge
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';

// ตัวช่วยแปลง URL เป็นชื่อสำหรับแสดงผลบน Breadcrumb
const slugToThai = {
  'litigation': 'คดีความและระงับข้อพิพาท',
  'contracts': 'ร่างและจัดทำสัญญาทุกประเภท',
  'visa': 'บริการ VISA & Work Permit',
  'notary': 'Notary Public (รับรองเอกสาร)',
  'corporate': 'จดทะเบียนนิติบุคคลและนิติกรรม',
  'pdpa': 'ที่ปรึกษากฎหมาย PDPA',
  'probate': 'ร้องขอจัดการมรดก',
  'family': 'คดีเยาวชนและครอบครัว',
  'civil': 'คดีแพ่ง',
  'criminal': 'คดีอาญา',
  'draft-contract': 'ร่างสัญญา (ไทย/Eng)',
  'make-contract': 'จัดทำสัญญา (ไทย/Eng)',
  'work-permit': 'ขอใบอนุญาตทำงาน (Work Permit)',
  'corp-register': 'จดทะเบียนจัดตั้งบริษัท',
  'trademark': 'จดทะเบียนเครื่องหมายการค้า (โลโก้)',
  'corp-change': 'เปลี่ยนแปลงข้อมูลบริษัท'
};

// --- DATABASE เก็บเนื้อหา SEO ของแต่ละหน้า ---
const serviceContentDB = {
  
  // 🟢 1. เนื้อหาหน้า: Work Permit
  'visa/work-permit': {
    title: 'ขอใบอนุญาตทำงาน (Work Permit) และ Visa',
    parentTitle: 'บริการ VISA & Work Permit',
    subtitle: 'บริการรับทำวีซ่าและ Work Permit ทุกประเภท ด้วยประสบการณ์ทำงานมากกว่า 10 ปี รับประกันผลงาน',
    description: 'บริการรับจดทะเบียนขอใบอนุญาตทำงาน (Work Permit) สำหรับชาวต่างชาติที่ต้องการเข้ามาทำงานหรือทำธุรกิจในประเทศไทย พร้อมบริการต่อวีซ่า เปลี่ยนประเภทวีซ่า อย่างถูกต้องตามกฎหมาย ดำเนินการโดยทีมทนายความผู้เชี่ยวชาญ',
    features: [
      'รับขอ Work Permit ใหม่ และต่ออายุ (Renew)',
      'รับทำ Visa ทุกประเภท (Non-B, Non-O, Retirement ฯลฯ)',
      'เปลี่ยนประเภทวีซ่า และ ย้ายตราประทับวีซ่า',
      'ประสบการณ์กว่า 10 ปี ดำเนินการรวดเร็ว รับประกันผลงานผ่าน 100%'
    ],
    steps: [
      { step: "01", title: "ให้คำปรึกษาและประเมินเอกสาร ฟรี", desc: "ทนายความตรวจสอบเงื่อนไขของบริษัทนายจ้างและชาวต่างชาติ ว่าตรงตามหลักเกณฑ์หรือไม่" },
      { step: "02", title: "เตรียมและรวบรวมเอกสาร", desc: "ทีมงานจัดเตรียมแบบฟอร์ม ช่วยแปลเอกสาร (ถ้ามี) และนำส่งให้ลูกความเซ็นชื่อ" },
      { step: "03", title: "ยื่นเรื่องต่อหน่วยงานราชการ", desc: "ดำเนินการยื่นเรื่องที่กรมการจัดหางาน และสำนักงานตรวจคนเข้าเมืองแทนลูกความทั้งหมด" },
      { step: "04", title: "รับสมุด Work Permit", desc: "ชาวต่างชาติเดินทางไปถ่ายรูป รับสมุดใบอนุญาตทำงาน และรับตราประทับวีซ่าเข้าทำงานได้ทันที" }
    ],
    faqs: [
      { q: "ชาวต่างชาติที่เข้ามาด้วยวีซ่าท่องเที่ยว (Tourist Visa) สามารถขอ Work Permit ได้หรือไม่?", a: "ตามกฎหมายไม่สามารถขอ Work Permit ได้โดยตรงครับ จะต้องทำการเปลี่ยนประเภทวีซ่าเป็น Non-Immigrant (เช่น Non-B) ภายในประเทศก่อน ซึ่งทาง JK LAW มีบริการเปลี่ยนประเภทวีซ่าให้ครบวงจรครับ" },
      { q: "บริษัทต้องมีทุนจดทะเบียนเท่าไหร่ ถึงจะจ้างชาวต่างชาติได้?", a: "โดยทั่วไปต้องมีทุนจดทะเบียนชำระแล้ว 2 ล้านบาท ต่อพนักงานต่างชาติ 1 คน และมีอัตราส่วนพนักงานไทย 4 คน ต่อต่างชาติ 1 คน (ยกเว้นกรณี BOI)" }
    ]
  },

  // 🟢 2. เนื้อหาหน้า: จดทะเบียนบริษัท
  'corporate/corp-register': {
    title: 'บริการจดทะเบียนจัดตั้งบริษัท / นิติบุคคล',
    parentTitle: 'จดทะเบียนนิติบุคคลและนิติกรรม',
    subtitle: 'เริ่มต้นธุรกิจอย่างมั่นคง ดำเนินการถูกต้องตามกฎหมาย 100% พร้อมให้คำปรึกษาเรื่องทุนจดทะเบียนและภาษี',
    description: 'การเริ่มต้นธุรกิจที่มั่นคงต้องอาศัยโครงสร้างทางกฎหมายที่ถูกต้อง JK LAW ให้บริการจดทะเบียนจัดตั้งนิติบุคคล (บริษัทจำกัด / ห้างหุ้นส่วนจำกัด) แบบครบวงจร ดำเนินการแทนท่านทุกขั้นตอนตั้งแต่การตั้งชื่อ ร่างวัตถุประสงค์ จนถึงการจดทะเบียนภาษีมูลค่าเพิ่ม (VAT) เพื่อให้ธุรกิจของคุณพร้อมเดินหน้าได้ทันที',
    features: [
      'จองชื่อนิติบุคคล และร่างวัตถุประสงค์ให้ครอบคลุมการประกอบธุรกิจ',
      'จัดเตรียมเอกสารและดำเนินการจดทะเบียนกับกรมพัฒนาธุรกิจการค้า (DBD)',
      'บริการขอเลขประจำตัวผู้เสียภาษี และจดทะเบียนภาษีมูลค่าเพิ่ม (VAT)',
      'ให้คำปรึกษาด้านโครงสร้างผู้ถือหุ้นและทุนจดทะเบียนโดยทนายความ'
    ],
    steps: [
      { step: "01", title: "ให้คำปรึกษาและจองชื่อบริษัท", desc: "พูดคุยรายละเอียดธุรกิจ แนะนำโครงสร้างผู้ถือหุ้น และดำเนินการจองชื่อนิติบุคคล" },
      { step: "02", title: "จัดเตรียมเอกสารและลงนาม", desc: "ทนายความจัดเตรียมเอกสารจัดตั้งบริษัท ร่างข้อบังคับ และนัดหมายผู้ถือหุ้นเพื่อลงนาม" },
      { step: "03", title: "ยื่นจดทะเบียนต่อ DBD", desc: "ทีมงานดำเนินการยื่นจดทะเบียนจัดตั้งนิติบุคคล ณ กรมพัฒนาธุรกิจการค้า" },
      { step: "04", title: "ส่งมอบเอกสารและตราประทับ", desc: "ส่งมอบหนังสือรับรองบริษัท (Affidavit) พร้อมตราประทับบริษัท ให้ลูกค้าพร้อมใช้งาน" }
    ],
    faqs: [
      { q: "จดทะเบียนบริษัท ต้องมีผู้ก่อตั้งและผู้ถือหุ้นขั้นต่ำกี่คน?", a: "ตามกฎหมายปัจจุบัน (แก้ไขใหม่) การจดทะเบียนบริษัทจำกัด ต้องมีผู้เริ่มก่อการและผู้ถือหุ้นขั้นต่ำเพียง 2 คนขึ้นไปครับ" },
      { q: "ทุนจดทะเบียนควรเริ่มต้นที่เท่าไหร่?", a: "กฎหมายไม่ได้กำหนดทุนจดทะเบียนขั้นต่ำไว้ (เริ่มต้น 10 บาทก็จดได้) แต่เพื่อให้บริษัทมีความน่าเชื่อถือและทำธุรกรรมกับธนาคารได้ง่าย นิยมจดทะเบียนเริ่มต้นที่ 1,000,000 บาทครับ" },
      { q: "ใช้เวลาจดทะเบียนบริษัทกี่วัน?", a: "เมื่อเอกสารและลายเซ็นผู้ถือหุ้นครบถ้วน ทีมงานสามารถดำเนินการยื่นจดทะเบียนให้เสร็จสิ้นได้ภายใน 1-3 วันทำการครับ" }
    ]
  },

  // 🟢 3. เนื้อหาหน้า: จดทะเบียนโลโก้ / เครื่องหมายการค้า
  'corporate/trademark': {
    title: 'รับจดทะเบียนเครื่องหมายการค้า (โลโก้)',
    parentTitle: 'จดทะเบียนนิติบุคคลและนิติกรรม',
    subtitle: 'ปกป้องแบรนด์และทรัพย์สินทางปัญญาของคุณ ป้องกันคู่แข่งลอกเลียนแบบ ด้วยบริการจดเครื่องหมายการค้า',
    description: 'โลโก้และชื่อแบรนด์คือ "สินทรัพย์" ที่มีค่าที่สุดของธุรกิจ การจดทะเบียนเครื่องหมายการค้า (Trademark) จะมอบสิทธิคุ้มครองตามกฎหมาย ป้องกันไม่ให้ผู้อื่นนำโลโก้หรือชื่อแบรนด์ของคุณไปใช้แอบอ้างทำกำไร ทีมทนายความของเราพร้อมดูแลตั้งแต่การตรวจความเหมือนคล้าย ไปจนถึงรับหนังสือสำคัญ',
    features: [
      'บริการตรวจสอบความเหมือน/คล้ายของเครื่องหมายการค้า (ฟรีประเมินเบื้องต้น)',
      'วิเคราะห์และจัดหมวดหมู่สินค้า/บริการ (จำพวก) ให้ครอบคลุมธุรกิจของคุณ',
      'ยื่นคำขอจดทะเบียนต่อกรมทรัพย์สินทางปัญญา (DIP) อย่างถูกต้อง',
      'ติดตามสถานะคำขออย่างใกล้ชิด แก้ไขคำสั่งนายทะเบียน จนกว่าจะได้รับอนุมัติ'
    ],
    steps: [
      { step: "01", title: "ตรวจสอบความเหมือนคล้าย", desc: "ทนายความสืบค้นฐานข้อมูลกรมทรัพย์สินทางปัญญา เพื่อเช็คว่าโลโก้ของคุณซ้ำกับคนอื่นหรือไม่ เพื่อลดความเสี่ยงถูกปฏิเสธ" },
      { step: "02", title: "เตรียมเอกสารและยื่นคำขอ", desc: "จัดเตรียมแบบฟอร์ม ระบุจำพวกสินค้า/บริการ และยื่นคำขอจดทะเบียนอย่างเป็นทางการ" },
      { step: "03", title: "ตรวจสอบและประกาศโฆษณา", desc: "นายทะเบียนตรวจสอบคำขอ (ใช้เวลาตามคิวราชการ) หากผ่านจะเข้าสู่ขั้นตอนการประกาศโฆษณา 60 วัน" },
      { step: "04", title: "รับหนังสือสำคัญการจดทะเบียน", desc: "เมื่อไม่มีผู้คัดค้าน ชำระค่าธรรมเนียมรับจดทะเบียน และรับหนังสือสำคัญคุ้มครอง 10 ปีเต็ม" }
    ],
    faqs: [
      { q: "เครื่องหมายการค้า คุ้มครองกี่ปี?", a: "เมื่อได้รับจดทะเบียนแล้ว จะมีอายุความคุ้มครอง 10 ปี นับตั้งแต่วันที่ยื่นคำขอ และสามารถต่ออายุได้คราวละ 10 ปีไปได้เรื่อยๆ ครับ" },
      { q: "ใช้ระยะเวลาจดทะเบียนนานเท่าไหร่?", a: "กระบวนการทั้งหมดของกรมทรัพย์สินทางปัญญา (ตั้งแต่ยื่นจนถึงรับหนังสือสำคัญ) ปัจจุบันใช้เวลาเฉลี่ยประมาณ 12 - 18 เดือนครับ (แต่คุณจะได้รับสิทธิคุ้มครองย้อนหลังตั้งแต่วันที่ยื่นคำขอเลยครับ)" },
      { q: "ถ้ายังไม่ได้หนังสือสำคัญ สามารถนำโลโก้ไปใช้งานก่อนได้ไหม?", a: "สามารถนำไปใช้งานและทำการตลาดได้ตามปกติเลยครับ และสามารถใส่สัญลักษณ์ ™ (Trademark) ไว้มุมโลโก้เพื่อแสดงว่าเราเป็นเจ้าของได้ และเมื่อจดทะเบียนผ่านแล้วค่อยเปลี่ยนเป็น ® (Registered) ครับ" }
    ]
  },

  // 🟢 Default: สำหรับหน้าที่ยังไม่ได้ใส่ข้อมูล
  'default': {
    title: 'ข้อมูลบริการ (รออัปเดต)',
    parentTitle: 'บริการของเรา',
    subtitle: 'ให้คำปรึกษา ดำเนินการทางกฎหมาย และปกป้องผลประโยชน์ของคุณอย่างสูงสุด',
    description: 'กำลังปรับปรุงเนื้อหาสำหรับหน้านี้ เพื่อให้ข้อมูลที่ถูกต้องและเป็นประโยชน์สูงสุดแก่คุณ...',
    features: ['เชี่ยวชาญเฉพาะทาง', 'รวดเร็วและแม่นยำ', 'รักษาความลับของลูกความ'],
    steps: [
      { step: "01", title: "รับฟังปัญหา", desc: "ปรึกษาและประเมินรูปคดีเบื้องต้น" },
      { step: "02", title: "เสนอแนวทาง", desc: "สรุปแนวทางและเสนอค่าบริการ" }
    ],
    faqs: [{ q: "ค่าบริการเริ่มต้นเท่าไหร่?", a: "ยินดีประเมินราคาให้ทราบฟรีเบื้องต้นก่อนตัดสินใจครับ" }]
  }
};

export default function ServiceDetail() {
  const { category, subpage } = useParams();
  const [openFaq, setOpenFaq] = useState(0);
  
  const currentPath = subpage ? `${category}/${subpage}` : category;
  const content = serviceContentDB[currentPath] || serviceContentDB['default'];
  
  if (content === serviceContentDB['default']) {
     content.title = subpage ? subpage.replace('-', ' ').toUpperCase() : category.toUpperCase();
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category, subpage]);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager title={`${content.title}`} description={`${content.subtitle} โดยทีมทนายความ JK LAW`} />

      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex text-sm text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-jk-gold transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <Link to="/services" className="hover:text-jk-gold transition-colors">บริการของเรา</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <span className="text-jk-gold">{content.title}</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <Scale className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">{content.parentTitle}</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl">
            บริการ<span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">{content.title}</span>
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
            {content.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <FileText className="w-7 h-7 text-jk-gold" /> ข้อมูลบริการ
              </h3>
              <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                {content.description}
              </p>
              
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h4 className="text-lg font-bold text-slate-800 mb-4">จุดเด่นบริการของเรา</h4>
                <ul className="space-y-3">
                  {content.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-jk-gold shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <ListOrdered className="w-7 h-7 text-jk-gold" /> ขั้นตอนการให้บริการ
              </h3>
              
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-jk-gold before:via-jk-gold/50 before:to-transparent">
                {content.steps.map((item, idx) => (
                  <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-jk-gold text-white font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md z-10">
                      {item.step}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-slate-900 text-lg mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <FileBadge className="w-7 h-7 text-jk-gold" /> คำถามที่พบบ่อย (FAQ)
              </h3>
              
              <div className="space-y-4">
                {content.faqs.map((faq, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300">
                    <button 
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full px-6 py-5 text-left flex justify-between items-center bg-white hover:bg-slate-50 focus:outline-none"
                    >
                      <span className="font-bold text-slate-800 pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-jk-gold transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`px-6 overflow-hidden transition-all duration-300 bg-slate-50 ${openFaq === idx ? 'max-h-48 py-5 border-t border-slate-200' : 'max-h-0'}`}>
                      <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              
              <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-jk-gold/20 to-transparent rounded-bl-full -z-0"></div>
                
                <ShieldCheck className="w-10 h-10 text-jk-gold mb-6 relative z-10" />
                <h3 className="text-xl font-bold text-white mb-2 relative z-10">ปรึกษาทนายความ ฟรี</h3>
                <p className="text-slate-400 text-sm mb-8 relative z-10">
                  ต้องการ {content.title} โทรสอบถามเราได้ทันที ประเมินเอกสารฟรี
                </p>
                
                <div className="space-y-4 relative z-10">
                  <a href="tel:0896636592" className="flex items-center justify-center gap-2 w-full py-3.5 bg-jk-gold text-white font-bold rounded-xl hover:bg-jk-gold-light transition-colors shadow-lg shadow-jk-gold/20">
                    <PhoneCall className="w-5 h-5" /> 089-663-6592
                  </a>
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#00B900] text-white font-bold rounded-xl hover:bg-[#009900] transition-colors shadow-lg shadow-[#00B900]/20">
                    <MessageCircle className="w-5 h-5" /> LINE: peanut_j
                  </a>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <h4 className="text-lg font-bold text-slate-900 mb-4">บริการอื่นๆ ที่เกี่ยวข้อง</h4>
                <div className="space-y-3">
                  <Link to="/services" className="flex items-center gap-2 text-slate-600 hover:text-jk-gold transition-colors text-sm font-medium py-2 border-b border-slate-50">
                    <ChevronRight className="w-4 h-4 text-jk-gold" /> ดูบริการทั้งหมด
                  </Link>
                  <Link to="/contact" className="flex items-center gap-2 text-slate-600 hover:text-jk-gold transition-colors text-sm font-medium py-2 border-b border-slate-50">
                    <ChevronRight className="w-4 h-4 text-jk-gold" /> ติดต่อเรา
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}