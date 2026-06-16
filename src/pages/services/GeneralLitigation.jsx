import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, ShieldCheck, 
  Scale, FileText, CheckCircle2, AlertCircle, Gavel,
  Briefcase, Swords, ArrowRight
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function GeneralLitigation() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="บริการว่าความ คดีแพ่งและคดีอาญา ทั่วราชอาณาจักร | JK LAW" 
        description="บริการที่ปรึกษากฎหมาย รับว่าความคดีแพ่ง (ผิดสัญญา หนี้สิน ที่ดิน) และคดีอาญา (ฉ้อโกง ยักยอก หมิ่นประมาท) โดยทีมทนายความมากประสบการณ์" 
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
            <span className="text-jk-gold">คดีแพ่งและคดีอาญา</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <Scale className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">Civil & Criminal Litigation</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            บริการว่าความและ <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">ระงับข้อพิพาททุกรูปแบบ</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            ปกป้องสิทธิและผลประโยชน์ของคุณอย่างถึงที่สุด ด้วยทีมทนายความที่พร้อมลุยทุกสถานการณ์ ไม่ว่าจะเป็นการเจรจาไกล่เกลี่ย หรือการต่อสู้ในชั้นศาล
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            
            {/* 1. คดีแพ่ง */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <Briefcase className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">คดีแพ่ง (Civil Cases)</h3>
                  <p className="text-sm text-slate-500">ข้อพิพาทเกี่ยวกับทรัพย์สิน สิทธิ หน้าที่ และสัญญา</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "ฟ้องผิดสัญญา / เรียกค่าเสียหาย",
                  "คดีกู้ยืมเงิน / ค้ำประกัน / จำนอง",
                  "ฟ้องขับไล่ / ข้อพิพาทเรื่องที่ดิน",
                  "คดีละเมิด / เรียกค่าสินไหมทดแทน",
                  "คดีผู้บริโภค / คดีบัตรเครดิต",
                  "คดีแรงงาน / เลิกจ้างไม่เป็นธรรม"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 group">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                    <span className="text-sm font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. คดีอาญา */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center">
                  <Swords className="w-7 h-7 text-red-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">คดีอาญา (Criminal Cases)</h3>
                  <p className="text-sm text-slate-500">ความผิดที่มีบทลงโทษจำคุก หรือปรับทางอาญา</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "คดีฉ้อโกง / ฉ้อโกงประชาชน",
                  "คดียักยอกทรัพย์ / ลักทรัพย์",
                  "คดีหมิ่นประมาท (รวมถึง พ.ร.บ.คอมพิวเตอร์)",
                  "คดีเช็ค (พ.ร.บ.เช็ค)",
                  "คดีทำร้ายร่างกาย / บุกรุก",
                  "ขอปล่อยชั่วคราว (ประกันตัวผู้ต้องหา/จำเลย)"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 group">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <span className="text-sm font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. กระบวนการทำงาน */}
            <div className="bg-slate-900 p-8 md:p-12 rounded-[2.5rem] text-white">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Gavel className="w-7 h-7 text-jk-gold" /> กระบวนการทำงานของเรา
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-jk-gold text-slate-900 flex items-center justify-center shrink-0 font-bold">1</div>
                  <div>
                    <h4 className="font-bold text-jk-gold-light text-lg">ประเมินรูปคดี (Case Assessment)</h4>
                    <p className="text-sm text-slate-400 mt-1">วิเคราะห์ข้อเท็จจริง พยานหลักฐาน และโอกาสชนะคดี พร้อมชี้แจงค่าใช้จ่ายอย่างโปร่งใสก่อนเริ่มงาน</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-jk-gold text-slate-900 flex items-center justify-center shrink-0 font-bold">2</div>
                  <div>
                    <h4 className="font-bold text-jk-gold-light text-lg">เจรจาและส่งหนังสือทวงถาม (Notice)</h4>
                    <p className="text-sm text-slate-400 mt-1">พยายามหาข้อยุติก่อนขึ้นศาล เพื่อประหยัดเวลาและค่าใช้จ่ายของลูกความ</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-jk-gold text-slate-900 flex items-center justify-center shrink-0 font-bold">3</div>
                  <div>
                    <h4 className="font-bold text-jk-gold-light text-lg">ดำเนินกระบวนพิจารณาในศาล (Litigation)</h4>
                    <p className="text-sm text-slate-400 mt-1">ร่างคำฟ้อง/คำให้การ สืบพยาน และต่อสู้คดีในชั้นศาลอย่างเต็มกำลังความสามารถ</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-jk-gold text-slate-900 flex items-center justify-center shrink-0 font-bold">4</div>
                  <div>
                    <h4 className="font-bold text-jk-gold-light text-lg">การบังคับคดี (Execution)</h4>
                    <p className="text-sm text-slate-400 mt-1">หลังศาลมีคำพิพากษา เราดูแลต่อเนื่องถึงขั้นตอนสืบทรัพย์ ยึดทรัพย์ และอายัดทรัพย์สิน</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* --- SIDEBAR CTA --- */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
                <img src={profilePhoto} alt="กรกนก เจียรสวัสดิ์วัฒนา" className="w-16 h-16 rounded-full border-2 border-jk-gold object-cover mb-4 relative z-10 bg-slate-50" />
                
                <h3 className="text-xl font-bold text-slate-900 mb-1">Kornkanok J.</h3>
                <p className="text-jk-gold text-sm font-medium mb-6">Litigation Lawyer</p>

                <div className="bg-red-50 p-4 rounded-2xl mb-6 flex items-start gap-3 border border-red-100">
                  <ShieldCheck className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-red-900 mb-1">คดีเร่งด่วน!</p>
                    <p className="text-xs text-red-700">มีหมายเรียก หมายจับ หรือถูกฟ้องเป็นจำเลย โปรดติดต่อทันทีเพื่อเตรียมแนวทางต่อสู้</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <a href="tel:0896636592" className="flex items-center justify-center gap-2 w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-colors shadow-md">
                    <PhoneCall className="w-5 h-5" /> 089-663-6592
                  </a>
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-4 border-2 border-[#00B900] text-[#00B900] font-bold rounded-2xl hover:bg-[#00B900] hover:text-white transition-all">
                    <MessageCircle className="w-5 h-5" /> ปรึกษาและประเมินคดี ฟรี
                  </a>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-3 text-sm flex items-center gap-2"><FileText className="w-4 h-4 text-jk-gold" /> เอกสารเบื้องต้นที่ต้องใช้ประเมิน</h4>
                <ul className="text-xs text-slate-600 space-y-2 pl-6 list-disc marker:text-jk-gold">
                  <li>สัญญา หรือ บันทึกข้อตกลงที่เกี่ยวข้อง</li>
                  <li>หลักฐานการโอนเงิน / สลิป</li>
                  <li>แชทสนทนา (Line, Messenger)</li>
                  <li>หมายศาล หรือ หมายเรียกตำรวจ (ถ้ามี)</li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}