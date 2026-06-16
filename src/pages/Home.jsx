import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Scale, FileSignature, Globe, Building2, Lock, ShieldCheck, 
  Tag, PhoneCall, MessageCircle, ArrowRight, Award, Star
} from 'lucide-react';
import SEOManager from '../components/SEOManager';
import profilePhoto from '../assets/Peeanut.jpeg';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen">
      <SEOManager 
        title={t({ th: 'JK LAW Advisor - ที่ปรึกษากฎหมายมืออาชีพ ครบวงจร', en: 'JK LAW Advisor - Professional Legal Consultants' })} 
        description={t({ th: 'ปรึกษากฎหมายกับทีมทนายความมืออาชีพ JK LAW Advisor ให้คำปรึกษาด้านธุรกิจ คดีความ วีซ่า PDPA และจดทะเบียนนิติบุคคลอย่างครบวงจร', en: 'Consult with professional lawyers at JK LAW Advisor. Comprehensive services for corporate law, litigation, visas, PDPA, and business registration.' })} 
      />

      {/* --- 1. HERO SECTION (SaaS Style) --- */}
      <div className="bg-slate-900 pt-32 pb-32 border-b-8 border-jk-gold relative overflow-hidden">
        {/* แสงวงกลมตกแต่งพื้นหลัง */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-jk-gold/10 rounded-full blur-[100px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            
            {/* ฝั่งซ้าย: ข้อความ */}
            <div className="lg:col-span-3 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                <Star className="w-4 h-4 text-jk-gold fill-jk-gold" />
                <span className="text-slate-300 text-sm font-medium">JK LAW Advisor & Legal Consultant</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                {t({ th: 'ที่ปรึกษากฎหมาย', en: 'Professional' })} <br className="hidden md:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">
                  {t({ th: 'มืออาชีพ ครบวงจร', en: 'Legal Consultants' })}
                </span>
              </h1>
              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                {t({
                  th: 'ให้คำปรึกษา ดำเนินการทางกฎหมาย และปกป้องผลประโยชน์ของคุณอย่างสูงสุด ดูแลใกล้ชิดโดยทีมทนายความและ Legal Consultant ที่เข้าใจธุรกิจคุณ',
                  en: 'We provide legal counsel, carry out legal proceedings, and protect your interests. Handled closely by experienced lawyers and legal consultants who understand your business.'
                })}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="tel:0896636592" className="flex items-center justify-center gap-2 px-8 py-3.5 bg-jk-gold text-white font-bold rounded-full hover:bg-jk-gold-light transition-colors text-lg shadow-lg shadow-jk-gold/20 hover:-translate-y-1">
                  <PhoneCall className="w-5 h-5" /> {t({ th: 'ปรึกษาทนายความ 089-663-6592', en: 'Consult a Lawyer 089-663-6592' })}
                </a>
                <Link to="/services" className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 border border-white/20 transition-all text-lg backdrop-blur-sm hover:-translate-y-1">
                  {t({ th: 'ดูบริการทั้งหมด', en: 'View All Services' })} <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* ฝั่งขวา: รูปภาพสไตล์ SaaS (Floating Widgets) */}
            <div className="lg:col-span-2 relative w-full max-w-md mx-auto mt-16 lg:mt-0 px-4 md:px-0">
              
              <div className="relative group">
                
                {/* รูปภาพหลัก */}
                <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 z-10">
                  <img 
                    src={profilePhoto} 
                    alt="Kornkanok J." 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900 to-transparent"></div>
                </div>

                {/* Floating Badge: ประสบการณ์ (ซ้ายบน) */}
                <div className="absolute top-12 -left-4 md:-left-12 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-2xl flex items-center gap-4 z-20 animate-[bounce_4s_ease-in-out_infinite] hover:animate-none hover:-translate-y-2 transition-transform duration-300 cursor-default">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-jk-gold to-jk-gold-dark flex items-center justify-center shrink-0 shadow-lg border border-jk-gold-light/50">
                    <span className="text-white font-black text-xl">10+</span>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">{t({ th: 'ปีประสบการณ์', en: 'Years Experience' })}</p>
                    <p className="text-jk-gold-light text-xs font-medium">{t({ th: 'ด้านกฎหมายธุรกิจ', en: 'in Business Law' })}</p>
                  </div>
                </div>

                {/* Floating Badge: DPO Certified (ขวาล่าง) */}
                <div className="absolute bottom-24 -right-4 md:-right-10 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-2xl flex items-center gap-3 z-20 hover:-translate-y-2 transition-transform duration-300 cursor-default">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">Outsource DPO</p>
                    <p className="text-slate-300 text-xs">Certified Expert</p>
                  </div>
                </div>

                {/* ป้ายชื่อ */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[85%] bg-white/75 backdrop-blur-md rounded-2xl p-4 md:p-5 shadow-2xl border border-white/50 flex items-center justify-between z-30 group-hover:-translate-y-2 transition-transform duration-500">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base md:text-lg">Kornkanok J.</h4>
                    <p className="text-slate-700 text-xs font-medium">Legal Consultant Expert</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center border border-white/50 shrink-0 shadow-sm">
                    <Award className="w-5 h-5 text-jk-gold" />
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* --- 2. SERVICES SECTION --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {[
            { 
              title: { th: "จดทะเบียนนิติบุคคล", en: "Company Registration" }, 
              desc: { th: "เริ่มต้นธุรกิจอย่างมั่นคงและถูกต้องตามกฎหมาย 100% ดูแลทุกขั้นตอน", en: "Start your business securely and 100% legally. We handle every step." }, 
              icon: Building2, 
              path: "/services/corporate/corp-register", 
              price: { th: "฿2,000", en: "฿2,000" } 
            },
            { 
              title: { th: "VISA & Work Permit", en: "VISA & Work Permit" }, 
              desc: { th: "ขอใบอนุญาตทำงานและวีซ่าในไทย ด้วยประสบการณ์มากกว่า 10 ปี", en: "Apply for work permits and Thai visas, backed by over 10 years of experience." }, 
              icon: Globe, 
              path: "/services/visa/work-permit", 
              price: { th: "รับประกันผล", en: "Guaranteed Results" } 
            },
            { 
              title: { th: "เครื่องหมายการค้า & ลิขสิทธิ์", en: "Trademarks & Copyright" }, 
              desc: { th: "ปกป้องแบรนด์และทรัพย์สินทางปัญญา ป้องกันคู่แข่งลอกเลียนแบบ", en: "Protect your brand name and intellectual property. Stop competitors copying." }, 
              icon: Scale, 
              path: "/services/corporate/trademark", 
              price: { th: "฿3,900", en: "฿3,900" } 
            },
            { 
              title: { th: "ร่างและจัดทำสัญญา", en: "Contracts & Agreements" }, 
              desc: { th: "ร่างสัญญา (ไทย/Eng) และแปลเอกสาร อย่างรัดกุมและถูกต้อง", en: "Draft contracts (Thai/Eng) and translate documents with precision and accuracy." }, 
              icon: FileSignature, 
              path: "/services/contracts/draft-contract", 
              price: { th: "฿2,500", en: "฿2,500" } 
            },
            { 
              title: { th: "คดีความและระงับข้อพิพาท", en: "Litigation & Disputes" }, 
              desc: { th: "ว่าความและจัดการข้อพิพาททางกฎหมายทุกประเภท ด้วยทีมทนาย", en: "Litigate and manage all types of legal disputes with our dedicated legal team." }, 
              icon: Scale, 
              path: "/services/litigation/probate", 
              price: { th: "ฟรีประเมิน", en: "Free Assessment" } 
            },
            { 
              title: { th: "ที่ปรึกษา PDPA (DPO)", en: "PDPA Advisor (DPO)" }, 
              desc: { th: "รับ outsource ตำแหน่ง DPO ดูแลการคุ้มครองข้อมูลส่วนบุคคล", en: "Outsource your DPO role to ensure complete compliance with Personal Data Protection Act." }, 
              icon: Lock, 
              path: "/services/pdpa/pdpa-consult", 
              price: { th: "ถูกต้อง 100%", en: "100% Compliant" } 
            }
          ].map((service, idx) => (
            <Link key={idx} to={service.path} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-jk-gold/30 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between mt-8 md:mt-0">
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 group-hover:bg-jk-gold/10 transition-colors">
                  <service.icon className="w-6 h-6 text-slate-700 group-hover:text-jk-gold" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{t(service.title)}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{t(service.desc)}</p>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="text-jk-gold-dark font-bold text-sm flex items-center gap-1.5">
                  <Tag className="w-4 h-4"/> {t(service.price)}
                </span>
                <span className="text-slate-500 font-medium text-sm flex items-center gap-1.5 group-hover:text-jk-gold transition-colors">
                  {t({ th: 'ดูรายละเอียด', en: 'View Details' })} <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
          
        </div>
      </div>

    </div>
  );
}