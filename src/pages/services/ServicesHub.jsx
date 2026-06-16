import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Scale, FileText, Globe, ShieldCheck, Stamp, Building2, ChevronRight, ArrowRight } from 'lucide-react';
import SEOManager from '../../components/SEOManager';

// ข้อมูลหมวดหมู่บริการทั้งหมด ให้ตรงกับ Mega Menu และ App.jsx
const servicesList = [
  {
    id: 'corporate',
    title: 'นิติกรรม & จดทะเบียน',
    desc: 'จดทะเบียนนิติบุคคล เครื่องหมายการค้า และเปลี่ยนแปลงข้อมูลบริษัท',
    icon: Building2,
    color: 'from-blue-500/10 to-transparent',
    iconColor: 'text-blue-600',
    links: [
      { name: 'จดทะเบียนบริษัท / นิติบุคคล', path: '/services/corporate/corp-register' },
      { name: 'จดทะเบียนเครื่องหมายการค้า (โลโก้)', path: '/services/corporate/trademark' },
      { name: 'เปลี่ยนแปลงกรรมการ / ย้ายที่ตั้ง', path: '/services/corporate/corp-change' }
    ]
  },
  {
    id: 'litigation',
    title: 'คดีความและระงับข้อพิพาท',
    desc: 'บริการว่าความ คดีแพ่ง คดีอาญา คดีครอบครัว และจัดการมรดก',
    icon: Scale,
    color: 'from-amber-500/10 to-transparent',
    iconColor: 'text-amber-600',
    links: [
      { name: 'ตั้งผู้จัดการมรดก', path: '/services/litigation/probate' },
      { name: 'คดีครอบครัว / ฟ้องหย่า', path: '/services/litigation/family' },
      { name: 'คดีแพ่ง / ผิดสัญญา / ทวงหนี้', path: '/services/litigation/civil' },
      { name: 'คดีอาญา / ฉ้อโกง / หมิ่นประมาท', path: '/services/litigation/criminal' }
    ]
  },
  {
    id: 'contracts',
    title: 'สัญญาทุกประเภท',
    desc: 'ร่าง ตรวจสอบ และแปลสัญญาภาษาต่างประเทศเพื่อธุรกิจ',
    icon: FileText,
    color: 'from-emerald-500/10 to-transparent',
    iconColor: 'text-emerald-600',
    links: [
      { name: 'ร่างและตรวจสอบสัญญา', path: '/services/contracts/draft-contract' },
      { name: 'รับแปลเอกสารทางกฎหมาย', path: '/services/contracts/translate-contract' },
      { name: 'ทำสัญญา 2 ภาษา (Bilingual)', path: '/services/contracts/make-contract' }
    ]
  },
  {
    id: 'visa',
    title: 'VISA & Work Permit',
    desc: 'บริการด้านใบอนุญาตทำงานและวีซ่าสำหรับชาวต่างชาติ',
    icon: Globe,
    color: 'from-sky-500/10 to-transparent',
    iconColor: 'text-sky-600',
    links: [
      { name: 'ขอ Work Permit สำหรับต่างชาติ', path: '/services/visa/work-permit' },
      { name: 'ต่อวีซ่า / เปลี่ยนประเภทวีซ่า', path: '/services/visa/visa-service' }
    ]
  },
  {
    id: 'pdpa',
    title: 'PDPA & Data Protection',
    desc: 'ที่ปรึกษากฎหมายคุ้มครองข้อมูลส่วนบุคคลสำหรับองค์กร',
    icon: ShieldCheck,
    color: 'from-purple-500/10 to-transparent',
    iconColor: 'text-purple-600',
    links: [
      { name: 'ที่ปรึกษาจัดทำระบบ PDPA', path: '/services/pdpa/pdpa-consult' },
      { name: 'บริการ Outsource DPO', path: '/services/pdpa/dpo-outsource' }
    ]
  },
  {
    id: 'notary',
    title: 'Notary Public',
    desc: 'รับรองลายมือชื่อและเอกสารเพื่อนำไปใช้ในต่างประเทศ',
    icon: Stamp,
    color: 'from-rose-500/10 to-transparent',
    iconColor: 'text-rose-600',
    links: [
      { name: 'รับรองสำเนาเอกสาร / ลายมือชื่อ', path: '/services/notary/certify-doc' },
      { name: 'ทนายความโนตารีพับลิค', path: '/services/notary/notary-attorney' }
    ]
  }
];

export default function ServicesHub() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24 pt-32">
      <SEOManager 
        title="บริการของเราทั้งหมด | JK LAW Advisor" 
        description="ศูนย์รวมบริการด้านกฎหมายครบวงจร โดย JK LAW Advisor ทั้งจดบริษัท คดีความ วีซ่า PDPA และรับรองเอกสาร Notary Public" 
      />

      {/* --- Header Section --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          บริการของเรา <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">(Services Hub)</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          เลือกบริการที่ตรงกับความต้องการของคุณ เราพร้อมดูแลด้วยมาตรฐานวิชาชีพสูงสุด ครอบคลุมทุกมิติของกฎหมายธุรกิจและคดีความ
        </p>
      </div>

      {/* --- Services Grid --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {servicesList.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden relative group flex flex-col h-full">
                
                {/* Background Gradient Effect */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                
                <div className="p-8 flex-grow flex flex-col relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm">
                    <Icon className={`w-8 h-8 ${service.iconColor}`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed flex-grow">{service.desc}</p>
                  
                  <div className="w-full h-[1px] bg-slate-100 mb-6"></div>
                  
                  {/* Service Sub-links */}
                  <ul className="space-y-3">
                    {service.links.map((link, idx) => (
                      <li key={idx}>
                        <Link to={link.path} className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-jk-gold transition-colors group/link">
                          <ChevronRight className="w-4 h-4 text-slate-300 group-hover/link:text-jk-gold transition-colors" />
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}

        </div>

        {/* --- Call to Action --- */}
        <div className="mt-20 bg-slate-900 rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-extrabold text-white mb-4">ไม่แน่ใจว่าต้องใช้บริการหมวดไหน?</h3>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">
              ให้ทีมทนายความของเราช่วยวิเคราะห์ปัญหาและแนะนำบริการที่เหมาะสมที่สุดสำหรับคุณ ไม่มีค่าใช้จ่ายในการประเมินเบื้องต้น
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:0896636592" className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-slate-900 bg-jk-gold hover:bg-jk-gold-light transition-colors shadow-lg flex items-center justify-center gap-2">
                โทรปรึกษาทนายความ
              </a>
              <Link to="/contact" className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white border border-slate-700 hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                ส่งข้อความหาเรา <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}