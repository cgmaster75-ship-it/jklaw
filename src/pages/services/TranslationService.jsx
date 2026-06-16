import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, ShieldCheck, 
  Languages, FileText, Building2, FileSignature, Home, 
  Briefcase, CheckCircle2, AlertCircle, Stamp, ArrowRight
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function TranslationService() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="รับแปลเอกสารทางกฎหมายและธุรกิจ ครบวงจร" 
        description="บริการรับแปลเอกสารส่วนบุคคล นิติบุคคล สัญญา อสังหาริมทรัพย์ และเอกสารทางธุรกิจ แปลถูกต้องตามหลักไวยากรณ์และบริบททางกฎหมาย" 
      />

      {/* --- HERO SECTION --- */}
      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex text-sm text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-jk-gold transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <Link to="/services" className="hover:text-jk-gold transition-colors">บริการของเรา</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <span className="text-jk-gold">รับแปลเอกสาร</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <Languages className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">Translation Services</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            บริการรับแปลเอกสาร <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">ทางกฎหมาย ธุรกิจ และทั่วไป</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            "การแปลเอกสารเป็นทั้งศาสตร์และศิลป์" เราใส่ความรู้และความเชี่ยวชาญ เพื่อให้ผลงานแปลออกมาสวยงาม ถูกต้อง สมบูรณ์ ตรงตามบริบทที่ควรจะเป็น
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* --- CONTENT AREA --- */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* 1. ประเภทงานที่รับแปล (แยกเป็น Grid Cards) */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-3">
                <FileText className="w-7 h-7 text-jk-gold" /> ประเภทงานเอกสารที่รับแปล
              </h3>
              <p className="text-slate-500 mb-8">ครอบคลุมทุกความต้องการด้านเอกสาร เพื่อนำไปใช้งานกับหน่วยงานราชการหรือคู่ค้าต่างประเทศ</p>
              
              <div className="space-y-6">
                
                {/* หมวด 1: เอกสารส่วนบุคคล */}
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/30 transition-colors">
                  <div className="flex items-center gap-3 mb-4 border-b border-slate-200 pb-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <FileText className="w-5 h-5 text-jk-gold-dark" />
                    </div>
                    <h4 className="font-bold text-slate-800 text-lg">เอกสารพื้นฐานส่วนบุคคล</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    บัตรประจำตัวประชาชน, ทะเบียนบ้าน, ใบเกิด, ใบเปลี่ยนชื่อ-สกุล, ทะเบียนสมรส, บันทึกสมรส, ใบหย่า, บันทึกหย่า ฯลฯ
                  </p>
                </div>

                {/* หมวด 2: เอกสารนิติบุคคล */}
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/30 transition-colors">
                  <div className="flex items-center gap-3 mb-4 border-b border-slate-200 pb-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <Building2 className="w-5 h-5 text-jk-gold-dark" />
                    </div>
                    <h4 className="font-bold text-slate-800 text-lg">เอกสารการเป็นนิติบุคคล</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    หนังสือรับรองบริษัท, รายการวัตถุประสงค์ของบริษัท, หนังสือบริคณห์สนธิ, บัญชีรายชื่อผู้ถือหุ้น, รายงานการประชุม, แบบกรรมการเข้าใหม่, ข้อบังคับบริษัท, หนังสือรับรองห้างหุ้นส่วนจำกัด / ห้างหุ้นส่วนสามัญ เป็นต้น
                  </p>
                </div>

                {/* หมวด 3: นิติกรรมสัญญา */}
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/30 transition-colors relative overflow-hidden">
                  <div className="flex items-center gap-3 mb-4 border-b border-slate-200 pb-3 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <FileSignature className="w-5 h-5 text-jk-gold-dark" />
                    </div>
                    <h4 className="font-bold text-slate-800 text-lg">เอกสารนิติกรรมสัญญา</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed relative z-10 mb-3">
                    สัญญาเช่า, สัญญาจะซื้อจะขายห้องชุด, สัญญาจะซื้อจะขายที่ดินพร้อมสิ่งปลูกสร้างหรือวิลล่า, สัญญาผู้ถือหุ้น, พินัยกรรม เป็นต้น
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-lg relative z-10">
                    <AlertCircle className="w-3.5 h-3.5" /> บริการนี้รับแปลจากสัญญาเดิมที่มีอยู่ (ไม่ใช่การร่างสัญญาขึ้นใหม่)
                  </div>
                </div>

                {/* หมวด 4: อสังหาริมทรัพย์ */}
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/30 transition-colors">
                  <div className="flex items-center gap-3 mb-4 border-b border-slate-200 pb-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <Home className="w-5 h-5 text-jk-gold-dark" />
                    </div>
                    <h4 className="font-bold text-slate-800 text-lg">เอกสารเกี่ยวกับอสังหาริมทรัพย์</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    โฉนดที่ดิน, หนังสือรับรองกรรมสิทธิ์ห้องชุด, สัญญาขาย เช่า หรือจำนอง (ฉบับกรมที่ดิน), ใบอนุญาตปลูกสร้าง, หนังสือรับรองการได้รับอนุมัติ EIA เป็นต้น
                  </p>
                </div>

                {/* หมวด 5: ธุรกิจ */}
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/30 transition-colors">
                  <div className="flex items-center gap-3 mb-4 border-b border-slate-200 pb-3">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                      <Briefcase className="w-5 h-5 text-jk-gold-dark" />
                    </div>
                    <h4 className="font-bold text-slate-800 text-lg">เอกสารทางธุรกิจ</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    คู่มือและขั้นตอนการทำงาน ISO, พรีเซ็นเทชั่นทางธุรกิจ (Business Presentation), เนื้อหาเว็บไซต์บริษัท (Website Content) เป็นต้น
                  </p>
                </div>

              </div>
            </div>

            {/* 2. บริการเกี่ยวเนื่อง (Cross-sell to Notary) */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-white flex-1">
                <h4 className="text-2xl font-bold mb-3 flex items-center gap-3">
                  <Stamp className="w-7 h-7 text-jk-gold" /> รับรองคำแปล (Notary Public)
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  หากเอกสารแปลของคุณจำเป็นต้องนำไปบังคับใช้ในต่างประเทศ หรือยื่นต่อหน่วยงานราชการ เรามีทนายความ Notarial Services Attorney พร้อมให้บริการ <strong>รับรองคำแปลถูกต้อง (Certified true translation)</strong> แบบครบจบในที่เดียว
                </p>
              </div>
              <Link to="/services/notary/certify-doc" className="shrink-0 px-8 py-3.5 bg-jk-gold text-white font-bold rounded-xl hover:bg-jk-gold-light transition-colors flex items-center gap-2 shadow-lg shadow-jk-gold/20">
                ดูบริการ Notary <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

          </div>

          {/* --- SIDEBAR CTA --- */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              
              <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-jk-gold/20 to-transparent rounded-bl-full -z-0"></div>
                
                <img src={profilePhoto} alt="กรกนก เจียรสวัสดิ์วัฒนา" className="w-16 h-16 rounded-full border-2 border-jk-gold object-cover mb-4 relative z-10 bg-white" />
                
                <h3 className="text-xl font-bold text-white mb-1 relative z-10">Kornkanok J.</h3>
                <p className="text-jk-gold text-sm font-medium mb-4 relative z-10">Legal Consultant Expert</p>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 text-white text-xs rounded-full mb-6 relative z-10">
                  <CheckCircle2 className="w-3 h-3 text-jk-gold" /> รับประเมินราคาแปล ฟรี
                </div>

                <p className="text-slate-400 text-sm mb-6 relative z-10">
                  ส่งเอกสารต้นฉบับให้เราประเมินราคาและระยะเวลาในการแปลได้เลยครับ (ข้อมูลของท่านจะถูกเก็บเป็นความลับ)
                </p>
                
                <div className="space-y-4 relative z-10">
                  <a href="tel:0896636592" className="flex items-center justify-center gap-2 w-full py-3 bg-jk-gold text-white font-bold rounded-xl hover:bg-jk-gold-light transition-colors shadow-lg shadow-jk-gold/20">
                    <PhoneCall className="w-5 h-5" /> 089-663-6592
                  </a>
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-3 bg-[#00B900] text-white font-bold rounded-xl hover:bg-[#009900] transition-colors shadow-lg shadow-[#00B900]/20">
                    <MessageCircle className="w-5 h-5" /> LINE: peanut_j
                  </a>
                </div>
              </div>

              {/* บริการอื่นๆ */}
              <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm text-sm">
                <h4 className="font-bold text-slate-900 mb-3 text-base">บริการที่เกี่ยวข้อง</h4>
                <div className="space-y-2 text-slate-600">
                  <Link to="/services/contracts/draft-contract" className="flex justify-between items-center border-b border-slate-50 pb-2 hover:text-jk-gold transition-colors group">
                    <span>ร่างและจัดทำสัญญาใหม่</span> <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-jk-gold" />
                  </Link>
                  <Link to="/services/corporate/notary-public" className="flex justify-between items-center border-b border-slate-50 pb-2 hover:text-jk-gold transition-colors group">
                    <span>รับรองเอกสาร Notary</span> <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-jk-gold" />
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