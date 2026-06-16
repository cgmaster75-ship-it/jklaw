import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, FileText, 
  Edit3, Search, CheckCircle2, AlertCircle, PenTool,
  Handshake
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function ContractService() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="รับร่างสัญญา ตรวจสัญญาภาษาไทยและอังกฤษ โดยทนายความ | JK LAW" 
        description="บริการร่างสัญญาธุรกิจ สัญญาว่าจ้าง สัญญาซื้อขาย และตรวจแก้สัญญาเพื่อปิดความเสี่ยงทางกฎหมาย ดำเนินการโดยทนายความมืออาชีพ" 
      />

      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex text-sm text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-jk-gold transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <Link to="/services" className="hover:text-jk-gold transition-colors">บริการของเรา</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <span className="text-jk-gold">ร่างและตรวจสัญญา</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <PenTool className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">Legal Contracts & Agreements</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            ร่างและตรวจสัญญา <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">แม่นยำ รัดกุม ปิดทุกความเสี่ยง</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            สัญญาที่ดีคือเกราะป้องกันธุรกิจที่ถูกที่สุด เราช่วยคุณร่างและตรวจสอบข้อตกลงทุกรูปแบบ ทั้งภาษาไทยและภาษาอังกฤษ เพื่อให้คุณมั่นใจในทุกการลงนาม
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Handshake className="w-7 h-7 text-jk-gold" /> บริการด้านสัญญาครบวงจร
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "สัญญาซื้อขาย / เช่าทรัพย์สิน",
                  "สัญญาจ้างทำของ / จ้างแรงงาน",
                  "สัญญาหุ้นส่วน / ผู้ถือหุ้น (Shareholders Agreement)",
                  "สัญญารักษาความลับ (NDA)",
                  "สัญญาตัวแทน / นายหน้า",
                  "บันทึกข้อตกลงความร่วมมือ (MOU)",
                  "สัญญาเงินกู้ / ค้ำประกัน",
                  "ข้อตกลงการใช้งานเว็บไซต์/แอป (Terms & Conditions)"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-jk-gold transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-jk-gold" />
                    <span className="text-sm font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                        <Edit3 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-4">รับร่างสัญญาใหม่</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        เขียนขึ้นใหม่ตามความต้องการเฉพาะของคุณ ปิดช่องว่างทางกฎหมาย และรักษาผลประโยชน์ของคุณให้มากที่สุดตั้งแต่เริ่มแรก
                    </p>
                </div>
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                        <Search className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-4">รับตรวจแก้สัญญา</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        ตรวจสอบสัญญาที่คู่สัญญาอีกฝ่ายส่งมาให้ ค้นหาจุดที่เสียเปรียบ พร้อมแนะนำการแก้ไขให้เกิดความเป็นธรรมต่อคุณ
                    </p>
                </div>
            </div>

            <div className="bg-slate-900 p-8 md:p-12 rounded-[2.5rem] text-white">
              <h3 className="text-2xl font-bold mb-8">ทำไมสัญญาจาก Internet ถึง "อันตราย"?</h3>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                   <div className="w-6 h-6 rounded bg-red-500/20 text-red-500 flex items-center justify-center shrink-0 mt-1">
                      <AlertCircle className="w-4 h-4" />
                   </div>
                   <p className="text-slate-300 text-sm italic">"สัญญาจากเน็ตมักกว้างเกินไป ไม่ครอบคลุมลักษณะธุรกิจที่แท้จริงของคุณ"</p>
                </div>
                <div className="flex gap-4 items-start">
                   <div className="w-6 h-6 rounded bg-red-500/20 text-red-500 flex items-center justify-center shrink-0 mt-1">
                      <AlertCircle className="w-4 h-4" />
                   </div>
                   <p className="text-slate-300 text-sm italic">"อาจมีข้อความที่เป็นโมฆะตามกฎหมายไทย (Unfair Contract Terms)"</p>
                </div>
                <div className="flex gap-4 items-start">
                   <div className="w-6 h-6 rounded bg-red-500/20 text-red-500 flex items-center justify-center shrink-0 mt-1">
                      <AlertCircle className="w-4 h-4" />
                   </div>
                   <p className="text-slate-300 text-sm italic">"ไม่สามารถใช้บังคับได้จริงเมื่อเกิดข้อพิพาทขึ้นศาล"</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden text-center">
                <div className="mb-6 inline-block p-4 bg-jk-gold/10 rounded-full">
                    <FileText className="w-10 h-10 text-jk-gold" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">เริ่มร่างสัญญาของคุณ</h3>
                <p className="text-sm text-slate-500 mb-8">ส่งรายละเอียดหรือร่างเบื้องต้นมาให้เราประเมินค่าบริการได้ทันที</p>
                <div className="space-y-3">
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all">
                    <MessageCircle className="w-5 h-5" /> ส่งรายละเอียดทาง LINE
                  </a>
                  <a href="tel:0896636592" className="flex items-center justify-center gap-2 w-full py-4 border-2 border-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-50 transition-all">
                    <PhoneCall className="w-4 h-4" /> 089-663-6592
                  </a>
                </div>
              </div>

              <div className="bg-jk-gold/5 p-8 rounded-[2.5rem] border border-jk-gold/20">
                <h4 className="font-bold text-slate-900 mb-4">บริการเสริม</h4>
                <ul className="space-y-3 text-xs text-slate-600">
                  <li className="flex gap-2">🔹 แปลสัญญา (ไทย-อังกฤษ-จีน)</li>
                  <li className="flex gap-2">🔹 เป็นพยานในการลงนามสัญญา</li>
                  <li className="flex gap-2">🔹 บริการโนตารี (Notary Public)</li>
                </ul>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}