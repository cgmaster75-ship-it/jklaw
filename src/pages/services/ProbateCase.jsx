import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, Scale, 
  FileText, CheckCircle2, AlertCircle, Gavel
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function ProbateCase() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="รับว่าความคำร้องขอตั้งผู้จัดการมรดก ดำเนินการด่วน โดยทนายความ" 
        description="บริการยื่นคำร้องขอตั้งผู้จัดการมรดกทั่วราชอาณาจักร ให้คำปรึกษาโดยทนายความมืออาชีพ เตรียมเอกสารครบถ้วน ดำเนินการรวดเร็ว" 
      />

      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex text-sm text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-jk-gold transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <Link to="/services" className="hover:text-jk-gold transition-colors">บริการของเรา</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <span className="text-jk-gold">คำร้องผู้จัดการมรดก</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <Gavel className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">Litigation & Probate</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            บริการยื่นคำร้อง <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">ขอตั้งผู้จัดการมรดก</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            ดำเนินการโดยทนายความผู้เชี่ยวชาญด้านคดีมรดก ช่วยจัดการทรัพย์สินให้ถูกต้องตามกฎหมาย ลดความขัดแย้งในครอบครัว และดำเนินการที่ศาลอย่างรวดเร็ว
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Scale className="w-7 h-7 text-jk-gold" /> ทำไมต้องมี "ผู้จัดการมรดก"?
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                เมื่อบุคคลใดตาย ทรัพย์สินของผู้ตายจะตกเป็น "กองมรดก" ซึ่งในทางปฏิบัติ การจะโอนทรัพย์สิน เช่น ที่ดิน รถยนต์ หรือเบิกถอนเงินในธนาคารของเจ้ามรดกนั้น 
                หน่วยงานต่างๆ จะเรียกหา <strong>"คำสั่งศาลตั้งผู้จัดการมรดก"</strong> เพื่อยืนยันว่าบุคคลนั้นมีอำนาจกระทำการแทนทายาททุกคนได้จริง
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-jk-gold shrink-0 mt-0.5" />
                  <span className="text-sm font-bold text-slate-700">จัดการโอนที่ดิน/อสังหาริมทรัพย์</span>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-jk-gold shrink-0 mt-0.5" />
                  <span className="text-sm font-bold text-slate-700">เบิกถอนเงินจากบัญชีธนาคารผู้ตาย</span>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-jk-gold shrink-0 mt-0.5" />
                  <span className="text-sm font-bold text-slate-700">โอนทะเบียนรถยนต์ หรืออาวุธปืน</span>
                </div>
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-jk-gold shrink-0 mt-0.5" />
                  <span className="text-sm font-bold text-slate-700">จัดการหุ้นในบริษัทหรือกองทุน</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <FileText className="w-7 h-7 text-jk-gold" /> เอกสารที่ทายาทต้องเตรียม
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {[
                  "ใบมรณบัตรของเจ้ามรดก",
                  "ทะเบียนบ้านเจ้ามรดก (ประทับตราตาย)",
                  "ทะเบียนบ้านและบัตรประชาชนของผู้ร้อง",
                  "ใบสำคัญการสมรส / ใบหย่า (ถ้ามี)",
                  "ใบมรณบัตรบิดามารดาเจ้ามรดก (ถ้าถึงแก่ความตายแล้ว)",
                  "บัญชีเครือญาติ (ทนายความจัดเตรียมให้)",
                  "หลักฐานเกี่ยวกับมรดก เช่น โฉนดที่ดิน, สมุดเงินฝาก",
                  "หนังสือยินยอมทายาท (ทนายความจัดเตรียมให้)"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 py-2 border-b border-slate-50 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-lg text-white">
              <h3 className="text-2xl font-bold mb-8">ขั้นตอนการทำงาน (ระยะเวลาประมาณ 2-3 เดือน)</h3>
              <div className="space-y-8 relative">
                <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-jk-gold/30"></div>
                
                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-jk-gold border-4 border-slate-900 flex items-center justify-center"></div>
                  <h4 className="font-bold text-lg text-jk-gold-light">1. ปรึกษาและรวบรวมเอกสาร</h4>
                  <p className="text-slate-400 text-sm mt-1">ทนายความประเมินสิทธิทายาทและหลักฐานทรัพย์สินทั้งหมด</p>
                </div>

                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-jk-gold border-4 border-slate-900 flex items-center justify-center"></div>
                  <h4 className="font-bold text-lg text-jk-gold-light">2. ยื่นคำร้องต่อศาล</h4>
                  <p className="text-slate-400 text-sm mt-1">ทนายความร่างและยื่นคำร้องต่อศาลที่มีเขตอำนาจ (ภูมิลำเนาเจ้ามรดก)</p>
                </div>

                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-jk-gold border-4 border-slate-900 flex items-center justify-center"></div>
                  <h4 className="font-bold text-lg text-jk-gold-light">3. ประกาศทางหนังสือพิมพ์/สื่ออิเล็กทรอนิกส์</h4>
                  <p className="text-slate-400 text-sm mt-1">ศาลจะสั่งให้นัดไต่สวนคำร้อง โดยต้องมีการประกาศให้ทายาทอื่นทราบล่วงหน้า</p>
                </div>

                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-jk-gold border-4 border-slate-900 flex items-center justify-center"></div>
                  <h4 className="font-bold text-lg text-jk-gold-light">4. วันไต่สวนที่ศาล</h4>
                  <p className="text-slate-400 text-sm mt-1">ทนายความพาลูกความไปแถลงศาล (ใช้เวลาเพียง 15-30 นาทีในวันนัด)</p>
                </div>

                <div className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-jk-gold border-4 border-slate-900 flex items-center justify-center"></div>
                  <h4 className="font-bold text-lg text-jk-gold-light">5. รับคำสั่งศาลและหนังสือรับรองคดีถึงที่สุด</h4>
                  <p className="text-slate-400 text-sm mt-1">นำเอกสารฉบับจริงไปโอนมรดก ณ ที่ดิน หรือธนาคารได้ทันที</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-jk-gold/5 rounded-bl-full"></div>
                <img src={profilePhoto} alt="กรกนก เจียรสวัสดิ์วัฒนา" className="w-16 h-16 rounded-full border-2 border-jk-gold object-cover mb-4 relative z-10 bg-slate-50" />
                <h3 className="text-xl font-bold text-slate-900 mb-1">Kornkanok J.</h3>
                <p className="text-jk-gold text-sm font-medium mb-6">Legal Consultant Expert</p>

                <div className="bg-slate-50 p-4 rounded-2xl mb-6">
                   <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">ค่าบริการเริ่มต้น</p>
                   <p className="text-3xl font-black text-slate-900 italic">฿8,500 <span className="text-sm font-normal text-slate-400"> (เหมาจ่าย)</span></p>
                   <p className="text-[10px] text-slate-400 mt-2">*ไม่รวมค่าธรรมเนียมศาลและค่าประกาศ (ประมาณ 1,500-2,000 บ.)</p>
                </div>
                
                <div className="space-y-3">
                  <a href="tel:0896636592" className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors">
                    <PhoneCall className="w-4 h-4" /> 089-663-6592
                  </a>
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-3 border-2 border-[#00B900] text-[#00B900] font-bold rounded-xl hover:bg-[#00B900] hover:text-white transition-all">
                    <MessageCircle className="w-4 h-4" /> LINE: peanut_j
                  </a>
                </div>
              </div>

              <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-900 leading-relaxed">
                  <strong>หมายเหตุ:</strong> กรณีทายาทขัดแย้งกัน หรือมีผู้คัดค้านคำร้อง ค่าธรรมเนียมอาจมีการปรับเปลี่ยนตามความยากง่ายของคดี โปรดปรึกษาทนายความเพื่อประเมินเบื้องต้น
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}