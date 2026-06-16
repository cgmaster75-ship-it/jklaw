import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, Globe, ShieldCheck, 
  FileText, CheckCircle2, Users, Building, AlertCircle
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
// 👇 นำเข้ารูปโปรไฟล์
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function WorkPermit() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="รับทำ Work Permit และ Visa ทุกประเภท" 
        description="บริการขอใบอนุญาตทำงาน (Work Permit) และวีซ่าสำหรับชาวต่างชาติ ประสบการณ์กว่า 10 ปี รับประกันผลงานผ่าน 100% ดำเนินการโดยทนายความ" 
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
            <span className="text-jk-gold">Work Permit & Visa</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <Globe className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">VISA & Work Permit</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            บริการขอใบอนุญาตทำงาน <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">(Work Permit) และ Visa ทุกประเภท</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            ด้วยประสบการณ์ทำงานมากกว่า 10 ปี รับประกันผลงานผ่าน 100% ดำเนินการรวดเร็ว ถูกต้องตามกฎหมายของกรมการจัดหางานและสำนักงานตรวจคนเข้าเมือง
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <ShieldCheck className="w-7 h-7 text-jk-gold" /> บริการของเราครอบคลุม
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3 hover:border-jk-gold/30 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-jk-gold shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">ขอ Work Permit ใหม่</h4>
                    <p className="text-sm text-slate-500 mt-1">สำหรับชาวต่างชาติที่เพิ่งเข้ามาทำงานในไทยครั้งแรก</p>
                  </div>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3 hover:border-jk-gold/30 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-jk-gold shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">ต่ออายุ (Renew)</h4>
                    <p className="text-sm text-slate-500 mt-1">ต่ออายุใบอนุญาตทำงานและวีซ่าแบบรายปี</p>
                  </div>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3 hover:border-jk-gold/30 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-jk-gold shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">เปลี่ยนประเภท Visa</h4>
                    <p className="text-sm text-slate-500 mt-1">เช่น เปลี่ยนจากวีซ่าท่องเที่ยว เป็นวีซ่าทำงาน (Non-B)</p>
                  </div>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3 hover:border-jk-gold/30 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-jk-gold shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">ยกเลิก Work Permit</h4>
                    <p className="text-sm text-slate-500 mt-1">แจ้งออกและยกเลิกวีซ่ากรณีพนักงานลาออก</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <FileText className="w-7 h-7 text-jk-gold" /> เอกสารเบื้องต้นที่ต้องใช้
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                <div>
                  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                    <Building className="w-5 h-5 text-slate-700" />
                    <h4 className="font-bold text-slate-800 text-lg">ฝั่งบริษัทนายจ้าง</h4>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> หนังสือรับรองบริษัท (อายุไม่เกิน 6 เดือน)</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> บัญชีรายชื่อผู้ถือหุ้น (บอจ.5)</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ภ.พ.20 และ ภ.พ.30 ย้อนหลัง 3 เดือน</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> งบการเงินปีล่าสุด</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ภ.ง.ด.1 ย้อนหลัง 3 เดือน (แสดงพนักงานไทย 4 คน)</li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                    <Users className="w-5 h-5 text-slate-700" />
                    <h4 className="font-bold text-slate-800 text-lg">ฝั่งชาวต่างชาติ</h4>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> หนังสือเดินทาง (Passport) ทุกหน้า</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> วุฒิการศึกษา หรือ หนังสือรับรองการทำงาน</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> รูปถ่ายขนาด 1.5 นิ้ว (ถ่ายไม่เกิน 6 เดือน)</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ใบรับรองแพทย์ (ตามแบบฟอร์มที่กำหนด)</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 p-4 bg-amber-50 rounded-xl flex items-start gap-3 border border-amber-100">
                <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-800">
                  <strong>ข้อควรระวัง:</strong> บริษัทนายจ้างต้องมีทุนจดทะเบียนชำระแล้วขั้นต่ำ 2 ล้านบาท ต่อการจ้างชาวต่างชาติ 1 คน (ยกเว้นกรณีสมรสกับคนไทย ทุนจดทะเบียนลดเหลือ 1 ล้านบาท)
                </p>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">ขั้นตอนและระยะเวลา</h3>
              <div className="relative border-l-2 border-slate-200 ml-4 space-y-8 pb-4">
                <div className="relative pl-8">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-jk-gold border-4 border-white"></div>
                  <h4 className="font-bold text-slate-900">1. ประเมินและเตรียมความพร้อม</h4>
                  <p className="text-sm text-slate-600 mt-1">ทีมงานตรวจสอบคุณสมบัติของบริษัทและชาวต่างชาติฟรี หากผ่านเกณฑ์ จะจัดเตรียมแบบฟอร์มให้ลงนาม</p>
                </div>
                <div className="relative pl-8">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-jk-gold border-4 border-white"></div>
                  <h4 className="font-bold text-slate-900">2. ยื่นขอหนังสือรับรอง (ตท.3)</h4>
                  <p className="text-sm text-slate-600 mt-1">ยื่นเรื่องที่กรมการจัดหางาน (ใช้เวลาประมาณ 3-5 วันทำการ)</p>
                </div>
                <div className="relative pl-8">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-jk-gold border-4 border-white"></div>
                  <h4 className="font-bold text-slate-900">3. ขอวีซ่าและรับสมุด Work Permit</h4>
                  <p className="text-sm text-slate-600 mt-1">นำหนังสือรับรองไปขอวีซ่า (Non-B) และพพาชาวต่างชาติไปถ่ายรูปรับสมุดใบอนุญาตทำงาน เป็นอันเสร็จสิ้น</p>
                </div>
              </div>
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
                  ต้องการทำ Work Permit โทรสอบถามเราได้ทันที ประเมินเอกสารฟรี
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