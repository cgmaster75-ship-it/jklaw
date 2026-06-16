import React, { useEffect } from 'react';
import { Award, GraduationCap, CheckCircle2, FileText, MessageCircle } from 'lucide-react';
import SEOManager from '../components/SEOManager';
import profilePhoto from '../assets/Peeanut.jpeg'; 
import { useLanguage } from '../context/LanguageContext';

export default function Profile() {
  const { t } = useLanguage();
  
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title={t({ th: 'โปรไฟล์ทนายความ กรกนก เจียรสวัสดิ์วัฒนา', en: 'Lawyer Profile | Kornkanok Jiarasawatwattana' })} 
        description={t({ th: 'ประวัติ ประสบการณ์ และคุณวุฒิของ กรกนก เจียรสวัสดิ์วัฒนา Legal Consultant Expert และ DPO ที่ปรึกษากฎหมายมืออาชีพ', en: 'Biography, experience, and credentials of Kornkanok Jiarasawatwattana, Legal Consultant Expert and DPO, professional legal advisor.' })} 
      />
      
      {/* 1. HERO / HEADER SECTION */}
      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl">
            {t({ th: 'ประวัติทนายความ', en: 'Lawyer Profile' })} <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">Kornkanok Jiarasawatwattana</span>
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl leading-relaxed">
            {t({
              th: 'Legal Consultant Expert และ ที่ปรึกษา PDPA (Outsource DPO) ด้วยประสบการณ์เฉพาะด้านกว่า 10 ปี พร้อมให้คำปรึกษาและดำเนินการทางกฎหมายอย่างแม่นยำและรัดกุม',
              en: 'Legal Consultant Expert and PDPA Consultant (Outsource DPO) with over 10 years of specialized experience. Ready to provide precise and rigorous legal counsel and services.'
            })}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 2. MAIN CONTENT COLUMN */}
          <div className="lg:col-span-2 space-y-8">
            
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
                <FileText className="w-7 h-7 text-jk-gold" /> {t({ th: 'เกี่ยวกับทนายความ', en: 'About the Lawyer' })}
              </h3>
              <div className="prose prose-lg prose-slate max-w-none text-slate-600 leading-relaxed space-y-4">
                <p>
                  {t({
                    th: 'กรกนก เจียรสวัสดิ์วัฒนา เป็นที่ปรึกษากฎหมายมืออาชีพที่มีความเชี่ยวชาญสูงในการให้คำแนะนำด้านกฎหมายธุรกิจครบวงจร ด้วยประสบการณ์การทำงานกว่า 10 ปี ท่านมีความเข้าใจลึกซึ้งในข้อกฎหมายและกระบวนการทำงานของหน่วยงานราชการต่างๆ ช่วยให้ผู้ประกอบการสามารถดำเนินธุรกิจได้อย่างมั่นใจ ลดความเสี่ยง และถูกต้องตามกฎหมาย 100%',
                    en: 'Kornkanok Jiarasawatwattana is a highly specialized professional legal advisor offering comprehensive business legal consulting. With over 10 years of professional experience, she possesses a deep understanding of corporate law and governmental operations, empowering entrepreneurs to conduct their businesses with confidence, minimized risks, and 100% legal compliance.'
                  })}
                </p>
                <p>
                  {t({
                    th: 'นอกจากความเชี่ยวชาญด้านกฎหมายทั่วไปแล้ว ท่านยังได้รับสิทธิ์เป็น Certified Public Company Limited และเป็นที่ปรึกษาด้านการคุ้มครองข้อมูลส่วนบุคคล (PDPA) ที่ได้รับการรับรองจากสภาดิจิทัลเพื่อเศรษฐกิจและสังคมแห่งประเทศไทย (DCT) พร้อมให้บริการในตำแหน่ง Outsource DPO เพื่อยกระดับความปลอดภัยให้ธุรกิจของคุณ',
                    en: 'In addition to general business law, she is a Certified Public Company Limited advisor and a certified Personal Data Protection Act (PDPA) consultant accredited by the Digital Council of Thailand (DCT), offering expert Outsource DPO services to secure and upgrade your business operations.'
                  })}
                </p>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">{t({ th: 'ความเชี่ยวชาญพิเศษ', en: 'Areas of Expertise' })}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { th: "ปรึกษากฎหมายธุรกิจครบวงจร", en: "Comprehensive Business Law Consulting" },
                  { th: "จดทะเบียนนิติบุคคล/บริษัท/ห้างหุ้นส่วน", en: "Company & Partnership Registrations" }, 
                  { th: "จดทะเบียนเครื่องหมายการค้า/ลิขสิทธิ์", en: "Trademark & Intellectual Property Rights" },
                  { th: "ร่างและจัดทำสัญญา (ไทย/English)", en: "Contract Drafting & Reviewing (TH/EN)" }, 
                  { th: "บริการ VISA & Work Permit สำหรับชาวต่างชาติ", en: "VISA & Work Permits for Expats" },
                  { th: "Notary Services Attorney (รับรองเอกสาร)", en: "Notarial Services & Document Authentication" }, 
                  { th: "ที่ปรึกษา PDPA (Outsource DPO)", en: "PDPA Compliance & Outsource DPO" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-jk-gold/50 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-jk-gold shrink-0 mt-0.5" />
                    <span className="font-bold text-slate-700">{t(item)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <GraduationCap className="w-7 h-7 text-jk-gold" /> {t({ th: 'ประวัติการศึกษาและคุณวุฒิ', en: 'Education & Qualifications' })}
              </h3>
              <ul className="space-y-4 pl-2">
                {[
                  "Bachelor's degree, Faculty of Law, Assumption University",
                  "Master's degree, the Faculty of Law, Ramkhamhaeng University",
                  "MINI MBA, NIDA University",
                  "Licensed Lawyer",
                  "Notary Services Attorney",
                  "Certified Public Company Limited Advisor",
                  "Certified DPO, Digital Council of Thailand (DCT)"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4 p-4 border border-slate-100 rounded-xl even:bg-slate-50">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className={`text-slate-700 font-medium ${item.includes('Licensed') || item.includes('Notary') || item.includes('Certified') ? 'font-bold' : ''}`}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* 3. SIDEBAR STICKY COLUMN */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              
              <div className="bg-white rounded-[2.5rem] shadow-lg border border-slate-100 overflow-hidden text-center group">
                <div className="p-8 pb-4">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-sm">
                    <img 
                      src={profilePhoto} 
                      alt="กรกนก เจียรสวัสดิ์วัฒนา" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                </div>
                <div className="p-8 pt-4 pb-10 space-y-4">
                  <h3 className="text-2xl font-extrabold text-slate-900">Kornkanok J.</h3>
                  <div className="inline-flex items-center gap-1 px-4 py-1.5 bg-jk-gold/10 text-jk-gold text-sm font-bold rounded-full">
                    <Award className="w-4 h-4" /> Legal Consultant Expert
                  </div>
                  <p className="text-sm text-slate-500">
                    {t({ th: 'พร้อมให้คำปรึกษาและดำเนินการทางกฎหมายเพื่อปกป้องผลประโยชน์ของคุณ', en: 'Ready to provide legal counsel and represent your business interests.' })}
                  </p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                <h4 className="font-bold text-slate-900 mb-4 text-lg">{t({ th: 'ใบอนุญาตหลัก', en: 'Primary Licenses' })}</h4>
                <div className="space-y-3 text-sm text-slate-600">
                  <p className="flex justify-between items-center border-b border-slate-50 pb-2">
                    <span>{t({ th: 'ใบอนุญาตทนายความ', en: 'Licensed Lawyer' })}</span> 
                    <CheckCircle2 className="w-4 h-4 text-jk-gold"/>
                  </p>
                  <p className="flex justify-between items-center border-b border-slate-50 pb-2">
                    <span>{t({ th: 'ทนายความโนตารีพับลิก', en: 'Notary Services Attorney' })}</span> 
                    <CheckCircle2 className="w-4 h-4 text-jk-gold"/>
                  </p>
                  <p className="flex justify-between items-center border-b border-slate-50 pb-2">
                    <span>{t({ th: 'เจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล', en: 'Outsource DPO' })}</span> 
                    <CheckCircle2 className="w-4 h-4 text-jk-gold"/>
                  </p>
                </div>
                
                {/* ปุ่ม Call to action ที่เพิ่มเข้ามาใหม่ */}
                <div className="pt-4">
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-4 bg-[#00B900] text-white font-bold rounded-2xl hover:bg-[#009900] transition-colors shadow-lg shadow-[#00B900]/20">
                    <MessageCircle className="w-5 h-5" /> {t({ th: 'นัดหมายปรึกษาทนายความ', en: 'Book Consultation (LINE)' })}
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}