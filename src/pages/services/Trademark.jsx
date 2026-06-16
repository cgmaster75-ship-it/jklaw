import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, ShieldCheck, 
  CheckCircle2, FileBadge, Copyright, AlertTriangle, 
  Lightbulb, Tag, FileText, Scale, ChevronDown, ListOrdered, PenTool
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function Trademark() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="รับจดเครื่องหมายการค้า โลโก้ ลิขสิทธิ์ สิทธิบัตร เริ่มต้น 3,900.-" 
        description="ส่งเสริมธุรกิจ SME ด้วยบริการรับจดเครื่องหมายการค้า (จดโลโก้ แบรนด์) ลิขสิทธิ์ สิทธิบัตร ตรวจสอบความเหมือนคล้ายฟรี" 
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
            <span className="text-jk-gold">จดทะเบียนเครื่องหมายการค้า & ลิขสิทธิ์</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <Copyright className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">ทรัพย์สินทางปัญญา (Intellectual Property)</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            บริการรับจดทะเบียน <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">โลโก้ แบรนด์ ลิขสิทธิ์ และสิทธิบัตร</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            เราส่งเสริมธุรกิจ SME ให้เติบโตพร้อมแข่งขันในโลกธุรกิจ ด้วยบริการคุ้มครองสิทธิทางกฎหมาย ดูแลโดย Legal Consultant Expert และที่ปรึกษา DPO โดยตรง
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* --- CONTENT AREA --- */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* กล่องราคา */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center hover:border-jk-gold/50 transition-colors">
                <Tag className="w-8 h-8 text-jk-gold mx-auto mb-3" />
                <h4 className="font-bold text-slate-800 mb-1">จดเครื่องหมายการค้า</h4>
                <p className="text-xs text-slate-500 mb-3">(โลโก้, แบรนด์, ยี่ห้อ)</p>
                <p className="text-2xl font-extrabold text-jk-gold">4,900 <span className="text-sm font-medium text-slate-500">บาท</span></p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center hover:border-jk-gold/50 transition-colors">
                <FileText className="w-8 h-8 text-jk-gold mx-auto mb-3" />
                <h4 className="font-bold text-slate-800 mb-1">จดแจ้งลิขสิทธิ์</h4>
                <p className="text-xs text-slate-500 mb-3">(ภาพลวดลาย, ซอร์สโค้ด, งานเขียน)</p>
                <p className="text-2xl font-extrabold text-jk-gold">3,900 <span className="text-sm font-medium text-slate-500">บาท</span></p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center hover:border-jk-gold/50 transition-colors">
                <Scale className="w-8 h-8 text-jk-gold mx-auto mb-3" />
                <h4 className="font-bold text-slate-800 mb-1">จดสิทธิบัตร</h4>
                <p className="text-xs text-slate-500 mb-3">(สิทธิบัตร, อนุสิทธิบัตร)</p>
                <p className="text-2xl font-extrabold text-jk-gold">6,900 <span className="text-sm font-medium text-slate-500">บาท</span></p>
              </div>
            </div>

            {/* ขั้นตอนการทำงาน */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <ShieldCheck className="w-7 h-7 text-jk-gold" /> ขั้นตอนและเอกสารการจดโลโก้
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-slate-800 mb-4 bg-slate-50 py-2 px-4 rounded-lg">📌 ขั้นตอนการทำงาน</h4>
                  <ul className="space-y-4 text-sm text-slate-600">
                    <li className="flex gap-3"><span className="font-bold text-jk-gold">1.</span> ตรวจสอบความเหมือนคล้าย (สำคัญมาก)</li>
                    <li className="flex gap-3"><span className="font-bold text-jk-gold">2.</span> จัดทำเอกสารและยื่นจดทะเบียน</li>
                    <li className="flex gap-3"><span className="font-bold text-jk-gold">3.</span> ทางราชการตรวจสอบและออกหนังสือสำคัญ (ใช้เวลาประมาณ 6-15 เดือน)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-4 bg-slate-50 py-2 px-4 rounded-lg">📁 เอกสารที่ต้องใช้</h4>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> ข้อมูลผู้ขอจด, ภาพโลโก้, รายการสินค้า</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> หนังสือมอบอำนาจ (ทางเราจัดทำให้)</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> สำเนาบัตรประชาชน (กรณีบุคคลธรรมดา)</li>
                    <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> หนังสือรับรองบริษัท (กรณีบริษัท) <br/><span className="text-xs text-slate-400">*ไม่ต้องใช้บัตรกรรมการ</span></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* เครื่องหมายต้องห้าม */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <AlertTriangle className="w-7 h-7 text-rose-500" /> เครื่องหมายต้องห้าม (จดทะเบียนไม่ได้)
              </h3>
              <div className="space-y-6 text-slate-600 text-sm md:text-base leading-relaxed">
                <div className="p-5 bg-rose-50/50 rounded-2xl border border-rose-100">
                  <h4 className="font-bold text-rose-700 mb-2">1. ไม่มีลักษณะบ่งเฉพาะ (สื่อถึงสินค้าโดยตรง)</h4>
                  <p>เช่น ใช้คำว่า <strong>Apple</strong> กับสินค้าผลไม้แอปเปิ้ล หรือคำว่า <strong>ละอองเย็น (laong yen)</strong> กับสเปรย์ฉีดตัว จะจดไม่ผ่านเพราะเป็นการผูกขาดคำทั่วไป เว้นแต่จะนำคำเหล่านี้ไปใช้กับสินค้าที่ไม่เกี่ยวข้องกันเลย (เช่น โทรศัพท์ Apple) หรือนำภาพโลโก้ที่มีเอกลักษณ์มาประกอบและขอสละสิทธิคำนั้น</p>
                </div>
                <div className="p-5 bg-rose-50/50 rounded-2xl border border-rose-100">
                  <h4 className="font-bold text-rose-700 mb-2">2. เครื่องหมายที่เหมือนหรือคล้ายผู้อื่น (พ้องรูป / พ้องเสียง)</h4>
                  <p>หากมีชื่อที่พ้องเสียง เช่น <strong>Manee, Marni, Marnie</strong> และใช้กับสินค้าจำพวกเดียวกัน (เช่น เสื้อผ้า) จะถือว่าเหมือนคล้ายและจดไม่ผ่าน แต่หากใช้กับสินค้าคนละจำพวก (เช่น ปุ๋ยเคมี) ที่ไม่กระทบธุรกิจกัน สามารถจดได้</p>
                </div>
              </div>
            </div>

            {/* เคล็ดลับตั้งชื่อ */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-lg text-white">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Lightbulb className="w-7 h-7 text-jk-gold" /> 5 เคล็ดลับตั้งชื่อแบรนด์ให้ปัง! จดยังไงก็ผ่าน
              </h3>
              <ul className="space-y-4 text-slate-300 text-sm md:text-base">
                <li className="flex items-start gap-3"><span className="text-jk-gold font-bold">1.</span> อย่าตั้งชื่อสื่อถึงสรรพคุณตรงๆ (เช่น SKINKARE สื่อถึงดูแลผิว จะจดไม่ผ่าน)</li>
                <li className="flex items-start gap-3"><span className="text-jk-gold font-bold">2.</span> ใช้การผสมคำให้เกิดความหมายใหม่ เช่น SKIN+OXY = SKINOXY หรือ FAST+MARKET = FASTKET</li>
                <li className="flex items-start gap-3"><span className="text-jk-gold font-bold">3.</span> ตั้งชื่อให้ดูแพงและมีสตอรี่ เพื่อสร้างมูลค่าให้แบรนด์ระยะยาว</li>
                <li className="flex items-start gap-3"><span className="text-jk-gold font-bold">4.</span> เลี่ยงการเลียนแบบโครงสร้างชื่อผู้อื่น (เช่น มีแบรนด์ RUDEDOG อย่าไปตั้ง RUDECAT เพราะจะถูกมองแง่ลบ)</li>
                <li className="flex items-start gap-3"><span className="text-jk-gold font-bold">5.</span> เลือกสีโลโก้ให้เหมาะกับลักษณะสินค้า</li>
              </ul>
            </div>

            {/* FAQ */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <FileBadge className="w-7 h-7 text-jk-gold" /> คำถามที่พบบ่อย (FAQ)
              </h3>
              
              <div className="space-y-4">
                {[
                  { q: "ยื่นจดทะเบียนแล้ว ต้องรออนุมัติก่อนถึงจะใช้โลโก้ได้ใช่หรือไม่?", a: "ไม่ใช่ครับ เมื่อทำการยื่นจดทะเบียนและได้รับเลขคำขอแล้ว สามารถนำโลโก้ไปใช้งานและทำการตลาดได้เลยทันที (สามารถติดสัญลักษณ์ ™ ไว้ก่อนได้)" },
                  { q: "จดทะเบียนในนามบุคคล หรือ บริษัท แบบไหนดีกว่ากัน?", a: "ถ้าจดจัดตั้งบริษัทแล้ว แนะนำให้ยื่นในนามบริษัทเลยครับ เว้นแต่มีเหตุผลพิเศษ เช่น มีหุ้นส่วนหลายคน ไม่อยากให้มาเกี่ยวข้องกับความเป็นเจ้าของสิทธิ" },
                  { q: "จดเครื่องหมายการค้า ต้องเสียภาษีหรือไม่?", a: "การจดทะเบียนไม่เกี่ยวกับการเสียภาษีครับ ภาษีจะขึ้นอยู่กับ 'รายได้' ของธุรกิจ หากมีรายได้ก็ต้องยื่นภาษีตามปกติ" },
                  { q: "จดเป็นเจ้าของร่วมกันหลายคนได้ไหม?", a: "ได้ครับ สามารถจดในนาม คน+คน, คน+บริษัท, หรือ บริษัท+บริษัท ร่วมกันได้" },
                  { q: "ทำไมระยะเวลาจดทะเบียนถึงใช้เวลานาน 6-15 เดือน?", a: "เนื่องจากกรมทรัพย์สินทางปัญญามีคำขอจำนวนมาก (เช่น วันละ 100 คำขอ) แต่เจ้าหน้าที่ผู้ตรวจสอบมีจำกัด จึงต้องใช้เวลาตามคิวครับ" },
                  { q: "อายุความคุ้มครองกี่ปี?", a: "เครื่องหมายการค้า คุ้มครอง 10 ปี (ต่ออายุได้เรื่อยๆ) / ลิขสิทธิ์บุคคลธรรมดา คุ้มครองตลอดชีพ+50 ปี / ลิขสิทธิ์นิติบุคคล คุ้มครอง 50 ปี" },
                ].map((faq, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full px-6 py-5 text-left flex justify-between items-center bg-white hover:bg-slate-50 focus:outline-none">
                      <span className="font-bold text-slate-800 pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-jk-gold transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`px-6 overflow-hidden transition-all duration-300 bg-slate-50 ${openFaq === idx ? 'max-h-48 py-5 border-t border-slate-200' : 'max-h-0'}`}>
                      <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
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
                  <ShieldCheck className="w-3 h-3 text-jk-gold" /> รับ outsource ตำแหน่ง DPO
                </div>

                <p className="text-slate-400 text-sm mb-6 relative z-10">
                  ส่งรูปโลโก้หรือชื่อแบรนด์ของคุณ ให้ทนายความตรวจสอบความเหมือนคล้ายเบื้องต้น ฟรี!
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

              <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm text-sm">
                <h4 className="font-bold text-slate-900 mb-3 text-base">บริการในหมวดนี้</h4>
                <div className="space-y-2 text-slate-600">
                  <p className="flex justify-between border-b border-slate-50 pb-2"><span>เครื่องหมายการค้า</span> <span className="font-bold text-jk-gold">฿4,900</span></p>
                  <p className="flex justify-between border-b border-slate-50 pb-2"><span>จดแจ้งลิขสิทธิ์</span> <span className="font-bold text-jk-gold">฿3,900</span></p>
                  <p className="flex justify-between border-b border-slate-50 pb-2"><span>สิทธิบัตร</span> <span className="font-bold text-jk-gold">฿6,900</span></p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}