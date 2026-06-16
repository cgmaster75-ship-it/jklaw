import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, ShieldCheck, 
  FileBadge, CheckCircle2, PlaneLanding, AlertTriangle, 
  Landmark, Users, Briefcase, FileText
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
// 👇 นำเข้ารูปโปรไฟล์
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function VisaService() {
  const [openSection, setOpenSection] = useState('non-b'); 

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="รับทำวีซ่าในไทย ต่อวีซ่า เปลี่ยนประเภทวีซ่า (Non-B, Non-O, Non-OA)" 
        description="บริการรับทำวีซ่าทุกประเภท วีซ่าทำงาน (Non-B), วีซ่าแต่งงาน ครอบครัว (Non-O), วีซ่าเกษียณอายุ พร้อมบริการเปลี่ยนประเภทวีซ่า ต่อวีซ่า โดยทีมงานทนายความมืออาชีพ" 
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
            <span className="text-jk-gold">VISA ในไทย</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <PlaneLanding className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">VISA & Immigration Services</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            บริการรับทำวีซ่า <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">และเปลี่ยนประเภทวีซ่าในประเทศไทย</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            หากท่านกำลังมองหาบริการรับทำวีซ่า (Visa) เรามีทีมงานมืออาชีพที่มีความเชี่ยวชาญโดยตรง รับทำ ต่ออายุ และเปลี่ยนประเภทวีซ่าให้ถูกต้องตามกฎหมาย 100%
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* --- CONTENT AREA --- */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <FileBadge className="w-7 h-7 text-jk-gold" /> ข้อมูลประเภทวีซ่าที่ให้บริการ
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <Briefcase className="w-6 h-6 text-jk-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">วีซ่าทำงาน (Non-B)</h4>
                    <p className="text-sm text-slate-600 mt-1">ใช้สำหรับประกอบธุรกิจ, การทำงาน, ครู/อาจารย์ ผู้เชี่ยวชาญในสถานศึกษา</p>
                  </div>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <Users className="w-6 h-6 text-jk-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">วีซ่าแต่งงาน/ครอบครัว (Non-O)</h4>
                    <p className="text-sm text-slate-600 mt-1">ติดตามภรรยาหรือสามีคนไทย (Thai Spouse), บุตร, บิดา มารดา</p>
                  </div>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <Landmark className="w-6 h-6 text-jk-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">วีซ่าเกษียณอายุ (Non-OA/OX)</h4>
                    <p className="text-sm text-slate-600 mt-1">บั้นปลายชีวิต (ไม่สามารถทำงานได้) และ วีซ่านักศึกษา (Non-ED)</p>
                  </div>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-jk-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">วีซ่าอื่นๆ</h4>
                    <p className="text-sm text-slate-600 mt-1">วีซ่าการลงทุน (Non-IB), สมาร์ทวีซ่า (Smart Visa) ทักษะสูง</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">หลักเกณฑ์และขั้นตอนการขอวีซ่า</h3>
              <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-100 pb-4">
                <button onClick={() => setOpenSection('non-b')} className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-colors ${openSection === 'non-b' ? 'bg-jk-gold text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>วีซ่าทำงาน (Non-B)</button>
                <button onClick={() => setOpenSection('non-o')} className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-colors ${openSection === 'non-o' ? 'bg-jk-gold text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>วีซ่าครอบครัว/แต่งงาน (Non-O)</button>
                <button onClick={() => setOpenSection('non-oa')} className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-colors ${openSection === 'non-oa' ? 'bg-jk-gold text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>วีซ่าเกษียณอายุ (Non-OA/OX)</button>
              </div>

              {openSection === 'non-b' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <h4 className="font-bold text-xl text-slate-800">ขั้นตอนการขอวีซ่าทำงาน (Non-B)</h4>
                  <ul className="space-y-4 text-slate-600">
                    <li className="flex gap-3"><span className="text-jk-gold font-bold">1.</span> <strong>วิธีการยื่น:</strong> ยื่นที่สถานทูตไทยในต่างประเทศ หรือ ยื่นขอเปลี่ยนประเภทวีซ่าในไทย (เปลี่ยนจากวีซ่าท่องเที่ยว ต้องทำก่อนหมดอายุอย่างน้อย 15 วัน)</li>
                    <li className="flex gap-3"><span className="text-jk-gold font-bold">2.</span> <strong>การรับวีซ่า:</strong> เมื่อได้รับวีซ่า Non-B ตม.จะให้อยู่ได้ 90 วัน เพื่อให้นำไปยื่นขอ Work Permit</li>
                    <li className="flex gap-3"><span className="text-jk-gold font-bold">3.</span> <strong>การต่ออายุ 1 ปี:</strong> เมื่อได้ Work Permit แล้ว ต้องนำมายื่นต่อวีซ่า 1 ปีที่ ตม.</li>
                    <li className="flex gap-3"><span className="text-jk-gold font-bold">4.</span> <strong>กรณีอยู่ต่างประเทศ:</strong> นายจ้างสามารถยื่นขอ Work Permit แทนก่อนได้ แต่คนต่างชาติต้องเข้ามาแสดงตัวรับสมุดภายใน 30 วัน</li>
                  </ul>
                  <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100 mt-6">
                    <h5 className="font-bold text-amber-800 flex items-center gap-2 mb-2"><AlertTriangle className="w-5 h-5"/> ข้อควรระวัง (Re-Entry Permit)</h5>
                    <p className="text-sm text-amber-900 leading-relaxed">
                      แม้วีซ่าจะมีอายุ 1 ปี แต่วีซ่าจะถูกยกเลิกอัตโนมัติหากเดินทางออกนอกประเทศ เพื่อป้องกันวีซ่าขาด ผู้ถือวีซ่าต้อง <strong>ยื่นขอเดินทางกลับเข้ามาในราชอาณาจักร (Re-Entry Permit)</strong> ที่ ตม. หรือสนามบินก่อนเดินทางออกนอกประเทศทุกครั้ง
                    </p>
                  </div>
                </div>
              )}

              {openSection === 'non-o' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <h4 className="font-bold text-xl text-slate-800">หลักเกณฑ์วีซ่าครอบครัว / แต่งงาน (Non-O)</h4>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4 text-slate-700">
                    <p className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /> <strong>สมรสกับหญิงไทย:</strong> สามีต่างชาติต้องมีรายได้ไม่น้อยกว่า 40,000 บาท/เดือน หรือ มีเงินฝากในไทยย้อนหลัง 2 เดือน ไม่น้อยกว่า 400,000 บาท</p>
                    <p className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /> <strong>บิดา/มารดา:</strong> ต้องมีรายได้ไม่น้อยกว่า 40,000 บาท/เดือน หรือ เงินฝากไม่น้อยกว่า 400,000 บาท</p>
                    <p className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /> <strong>บุตร/บุตรบุญธรรม:</strong> ต้องยังไม่สมรส และอายุไม่เกิน 20 ปีบริบูรณ์</p>
                    <p className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /> <strong>คู่สมรส:</strong> ต้องแสดงความสัมพันธ์ทั้งทางนิตินัยและพฤตินัย (ต้องไปแสดงตัวให้ปากคำทั้งคู่)</p>
                  </div>
                </div>
              )}

              {openSection === 'non-oa' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <h4 className="font-bold text-xl text-slate-800">หลักเกณฑ์วีซ่าเกษียณอายุ (Non-OA และ Non-OX)</h4>
                  <p className="text-slate-600">สำหรับชาวต่างชาติอายุ 50 ปีขึ้นไป มีวีซ่า Non-O 90 วัน และพำนักในไทยมาแล้ว 60 วันขึ้นไป (ไม่อนุญาตให้ทำงาน)</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="p-5 border border-slate-200 rounded-2xl">
                      <h5 className="font-bold text-slate-900 mb-3 text-lg">กรณี Non-OA</h5>
                      <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-jk-gold rounded-full"></div> รายได้ 65,000 บ./เดือน</li>
                        <li className="text-center font-bold text-slate-400">หรือ</li>
                        <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-jk-gold rounded-full"></div> เงินฝาก 800,000 บ./ปี</li>
                      </ul>
                    </div>
                    <div className="p-5 border border-slate-200 rounded-2xl bg-slate-50">
                      <h5 className="font-bold text-slate-900 mb-3 text-lg">กรณี Non-OX</h5>
                      <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-jk-gold rounded-full"></div> รายได้ 100,000 บ./เดือน</li>
                        <li className="text-center font-bold text-slate-400">หรือ</li>
                        <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-jk-gold rounded-full"></div> เงินฝาก 3,000,000 บ./ปี</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <FileText className="w-7 h-7 text-jk-gold" /> บริการด้านตรวจคนเข้าเมือง (Immigration Services)
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <li className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <h4 className="font-bold text-slate-800 text-sm mb-1">บริการย้ายตราประทับ (Transfer Stamp)</h4>
                  <p className="text-xs text-slate-500">ย้ายตราประทับวีซ่าเข้าหนังสือเดินทางเล่มใหม่</p>
                </li>
                <li className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <h4 className="font-bold text-slate-800 text-sm mb-1">แจ้งอยู่เกิน 90 วัน (Report 90 days)</h4>
                  <p className="text-xs text-slate-500">รายงานตัวที่พักอาศัยทุกๆ 90 วัน เพื่อเลี่ยงค่าปรับ</p>
                </li>
                <li className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <h4 className="font-bold text-slate-800 text-sm mb-1">ทำ Re-Entry Permit</h4>
                  <p className="text-xs text-slate-500">ทั้งแบบ Single และ Multiple</p>
                </li>
                <li className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <h4 className="font-bold text-slate-800 text-sm mb-1">เปลี่ยนประเภทวีซ่า (Visa Changing)</h4>
                  <p className="text-xs text-slate-500">เปลี่ยนจาก ผ.30, ผผ.30, ผผ.90, Transit เป็น Non-B หรือ Non-O</p>
                </li>
              </ul>
            </div>
          </div>

          {/* --- SIDEBAR CTA --- */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-jk-gold/20 to-transparent rounded-bl-full -z-0"></div>
                
                {/* 👇 ใช้รูปโปรไฟล์ที่ Import มา 👇 */}
                <img src={profilePhoto} alt="กรกนก เจียรสวัสดิ์วัฒนา" className="w-16 h-16 rounded-full border-2 border-jk-gold object-cover mb-4 relative z-10 bg-white" />
                
                <h3 className="text-xl font-bold text-white mb-1 relative z-10">Kornkanok J.</h3>
                <p className="text-jk-gold text-sm font-medium mb-4 relative z-10">Legal Consultant Expert</p>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 text-white text-xs rounded-full mb-6 relative z-10">
                  <ShieldCheck className="w-3 h-3 text-jk-gold" /> รับ outsource ตำแหน่ง DPO
                </div>

                <p className="text-slate-400 text-sm mb-6 relative z-10">
                  ต้องการทำวีซ่า หรือเปลี่ยนประเภทวีซ่าด่วน? (ก่อนวีซ่าหมดอายุ 15 วัน) ปรึกษาเราได้ทันที
                </p>
                
                <div className="space-y-4 relative z-10">
                  <a href="tel:0896636592" className="flex items-center justify-center gap-2 w-full py-3 bg-jk-gold text-white font-bold rounded-xl hover:bg-jk-gold-light transition-colors">
                    <PhoneCall className="w-5 h-5" /> 089-663-6592
                  </a>
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-3 bg-[#00B900] text-white font-bold rounded-xl hover:bg-[#009900] transition-colors">
                    <MessageCircle className="w-5 h-5" /> LINE: peanut_j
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