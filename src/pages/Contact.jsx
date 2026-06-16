import React, { useEffect } from 'react';
import { PhoneCall, MessageCircle, Clock, ShieldCheck, ArrowRight, Mail, MapPin } from 'lucide-react';
import SEOManager from '../components/SEOManager';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pt-32 pb-24">
      <SEOManager 
        title={t({ th: 'ติดต่อเรา | นัดหมายปรึกษาทนายความ JK LAW', en: 'Contact Us | Book Consultation JK LAW' })} 
        description={t({ th: 'ติดต่อ JK LAW Advisor สำนักงานทนายความ เพื่อปรึกษาข้อกฎหมาย นัดหมายทนายความ โทร 089-663-6592 หรือแอด Line', en: 'Contact JK LAW Advisor law firm to consult on legal issues, book a lawyer. Call 089-663-6592 or add Line.' })} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- หัวข้อหน้า --- */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-jk-gold/10 border border-jk-gold/20 text-jk-gold font-bold text-sm mx-auto mb-6">
            <ShieldCheck className="w-4 h-4" /> {t({ th: 'ปรึกษาทนายความฟรี', en: 'Free Consultation' })}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            {t({ th: 'ติดต่อ', en: 'Contact' })} <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold to-yellow-600">JK LAW</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t({
              th: 'พร้อมให้คำปรึกษาทุกปัญหาด้านกฎหมายธุรกิจโดยทีมงานมืออาชีพ เลือกช่องทางที่คุณสะดวก เพื่อรับคำแนะนำเบื้องต้นได้ทันที',
              en: 'Ready to counsel on all business law issues by our professional team. Select the channel convenient for you to get initial consultation.'
            })}
          </p>
        </div>

        {/* --- กล่องช่องทางติดต่อ 3 ช่องทาง (โทร, LINE, Email) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* 1. โทรศัพท์ */}
          <a href="tel:0896636592" className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-jk-gold/30 transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-jk-gold/10 to-transparent rounded-bl-full -z-0"></div>
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-jk-gold transition-colors duration-300 relative z-10 shadow-sm border border-slate-100 group-hover:border-transparent">
              <PhoneCall className="w-8 h-8 text-slate-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 relative z-10">{t({ th: 'สายด่วนทนายความ', en: 'Lawyer Hotline' })}</h3>
            <p className="text-2xl font-extrabold text-jk-gold mb-6 relative z-10">089-663-6592</p>
            <div className="inline-flex items-center gap-2 font-bold text-slate-500 group-hover:text-jk-gold transition-colors relative z-10 text-sm">
              {t({ th: 'กดเพื่อโทรออก', en: 'Click to Call' })} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          {/* 2. LINE */}
          <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-[#00B900]/30 transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00B900]/10 to-transparent rounded-bl-full -z-0"></div>
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-[#00B900] transition-colors duration-300 relative z-10 shadow-sm border border-slate-100 group-hover:border-transparent">
              <MessageCircle className="w-8 h-8 text-slate-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 relative z-10">{t({ th: 'ปรึกษาผ่าน LINE', en: 'Consult via LINE' })}</h3>
            <p className="text-2xl font-extrabold text-[#00B900] mb-6 relative z-10">ID: peanut_j</p>
            <div className="inline-flex items-center gap-2 font-bold text-slate-500 group-hover:text-[#00B900] transition-colors relative z-10 text-sm">
              {t({ th: 'กดเพื่อเพิ่มเพื่อน', en: 'Click to Add Friend' })} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          {/* 3. Email */}
          <a href="mailto:peanut.law@hotmail.com" className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-blue-500/30 transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full -z-0"></div>
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors duration-300 relative z-10 shadow-sm border border-slate-100 group-hover:border-transparent">
              <Mail className="w-8 h-8 text-slate-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 relative z-10">{t({ th: 'ส่งเอกสาร / อีเมล', en: 'Email / Send Documents' })}</h3>
            <p className="text-lg font-bold text-blue-600 mb-6 relative z-10">peanut.law@hotmail.com</p>
            <div className="inline-flex items-center gap-2 font-bold text-slate-500 group-hover:text-blue-500 transition-colors relative z-10 text-sm">
              {t({ th: 'กดเพื่อส่งอีเมล', en: 'Click to Send Email' })} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

        </div>

        {/* --- ส่วนที่อยู่และแผนที่ --- */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* ข้อมูลที่อยู่ */}
            <div className="p-10 md:p-16 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-bold text-sm mb-6 w-fit">
                <MapPin className="w-4 h-4" /> {t({ th: 'ที่ตั้งสำนักงาน', en: 'Office Location' })}
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-6">JK LAW Advisor</h2>
              
              <div className="space-y-6 text-slate-600 leading-relaxed mb-8">
                <p>
                  <strong>{t({ th: 'สำนักงานกฎหมาย เจ.เค.ลอว์', en: 'JK LAW Office' })}</strong><br/>
                  {t({ th: 'เลขที่ 300/321 หมู่บ้าน ภัสสร ร่มเกล้า-รามคำแหง', en: '300/321 Passorn Village Romklao-Ramkhamhaeng' })}<br/>
                  {t({ th: 'ซอย ร่มเกล้า 6/1 แขวงมีนบุรี เขตมีนบุรี', en: 'Soi Romklao 6/1, Min Buri Sub-district, Min Buri District' })}<br/>
                  {t({ th: 'กรุงเทพมหานคร 10510', en: 'Bangkok 10510' })}
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex items-center gap-4 text-slate-700">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <Clock className="w-6 h-6 text-jk-gold" />
                  </div>
                  <div>
                    <p className="font-bold text-lg text-slate-900">{t({ th: 'เวลาทำการ', en: 'Office Hours' })}</p>
                    <p className="text-slate-500 text-sm">{t({ th: 'จันทร์ - ศุกร์ : 09:00 - 18:00 น.', en: 'Monday - Friday : 09:00 AM - 06:00 PM' })}</p>
                    <p className="text-slate-400 text-xs mt-1">{t({ th: '*กรณีฉุกเฉินนอกเวลาทำการ สามารถฝากข้อความทาง LINE ได้ครับ', en: '*For after-hours emergencies, you can leave a message on LINE.' })}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* แผนที่ Google Maps */}
            <div className="bg-slate-200 min-h-[400px] relative">
              <iframe 
                src="https://maps.google.com/maps?q=13.788814656005687,100.727049109726&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '100%', position: 'absolute', top: 0, left: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps JK Law"
              ></iframe>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}