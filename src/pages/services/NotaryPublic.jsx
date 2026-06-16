import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, ShieldCheck, 
  Stamp, FileSignature, Globe, Landmark, FileText, 
  CheckCircle2, BookOpen, UserCheck, Languages, ArrowRight
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function NotaryPublic() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="บริการ Notary Public รับรองเอกสารและลายมือชื่อ โดยทนายความ" 
        description="บริการรับรองลายมือชื่อ และรับรองเอกสาร โดยทนายความโนตารีพับบลิค (Notarial Services Attorney) ผู้มีใบอนุญาตถูกต้อง เพื่อใช้ในต่างประเทศและหน่วยงานราชการ" 
      />

      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex text-sm text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-jk-gold transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <Link to="/services" className="hover:text-jk-gold transition-colors">บริการของเรา</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <span className="text-jk-gold">Notary Public</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <Stamp className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">Notarial Services Attorney</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            บริการรับรองลายมือชื่อ <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">และรับรองเอกสาร (Notary Public)</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            ดำเนินการโดยทนายความผู้ทำคำรับรองลายมือชื่อและเอกสาร (Notarial Services Attorney) ผู้มีใบอนุญาตอย่างถูกต้องตามกฎหมาย จากสภาทนายความ
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <FileSignature className="w-7 h-7 text-jk-gold" /> บริการ Notary Public ของเรา
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "รับรองเอกสารเพื่อใช้ในต่างประเทศ", desc: "เพื่อบังคับใช้ หรือทำธุรกรรมในอีกประเทศหนึ่ง", icon: Globe },
                  { title: "รับรองใบสมัครเรียนต่อต่างประเทศ", desc: "Affidavit of support / Sponsor Notarization", icon: BookOpen },
                  { title: "รับรองสำเนาถูกต้อง", desc: "Certified true copy ของเอกสารสำคัญ", icon: FileText },
                  { title: "รับรองสถานะการเงิน", desc: "Statement Notarization", icon: Landmark },
                  { title: "รับรองคำแปลเอกสาร", desc: "Certified true translation", icon: Languages },
                  { title: "รับรองลายมือชื่อบุคคล/กรรมการ", desc: "Signature Notarization and Legalization", icon: UserCheck },
                  { title: "รับรองข้อเท็จจริง", desc: "Marine protest Notary Public", icon: ShieldCheck },
                  { title: "รับรองคำสาบาน / คำให้การ", desc: "Applicant Declaration & Declaration Notary Public", icon: Stamp }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/50 transition-colors group">
                    <item.icon className="w-6 h-6 text-jk-gold shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
                 <Landmark className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                 <p className="text-sm text-slate-700"><strong>รับรองลายมือชื่อกรรมการ:</strong> สำหรับบริษัทจำกัด และบริษัทมหาชนจำกัด เพื่อนำไปยื่นต่อกรมพัฒนาธุรกิจการค้า กระทรวงพาณิชย์</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-lg text-white">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <ShieldCheck className="w-7 h-7 text-jk-gold" /> ขอบเขตหน้าที่ของ Notarial Services Attorney
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                    <UserCheck className="w-5 h-5 text-jk-gold" />
                    <h4 className="font-bold text-lg text-white">การรับรองลายมือชื่อ</h4>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> รับรองลายมือชื่อบุคคลหรือผู้แทนนิติบุคคล ที่ได้ลงลายมือชื่อต่อหน้า</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> รับรองตัวบุคคล และรับรองฐานะนิติบุคคล</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> รับรองตำแหน่งและอำนาจของผู้ลงลายมือชื่อ</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                    <FileText className="w-5 h-5 text-jk-gold" />
                    <h4 className="font-bold text-lg text-white">การรับรองเอกสาร</h4>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> รับรองสำเนาเอกสารว่าถูกต้องตรงกันกับต้นฉบับ</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> รับรองความถูกต้องของการแปลเอกสาร</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> รับรองภูมิลำเนา ที่อยู่ หรือภาพถ่ายบุคคลว่าเป็นบุคคลเดียวกัน</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ลงนามเป็นพยานในเอกสารนั้นๆ</li>
                  </ul>
                </div>

                <div className="md:col-span-2 space-y-4 mt-2">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                    <Stamp className="w-5 h-5 text-jk-gold" />
                    <h4 className="font-bold text-lg text-white">การจัดทำและรับรองอื่นๆ</h4>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-300">
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> รับรองใบสำคัญ / การจัดทำเอกสารในนามของบริษัท</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ทำคำสาบานที่เกี่ยวข้องกับพยานวัตถุหรือเอกสาร</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ทำบันทึกคำให้การที่ต้องมีคำสาบาน</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ทำคำบันทึกหมายเหตุแนบท้าย และทำคำคัดค้านตราสาร</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-jk-gold/10 border border-jk-gold/20 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Languages className="w-6 h-6 text-jk-gold-dark" /> บริการรับแปลเอกสาร
                </h4>
                <p className="text-slate-600 text-sm">หากคุณต้องการแปลเอกสารทางกฎหมาย พร้อมให้ทนายความรับรองคำแปล (Certified true translation) เรามีบริการรับแปลเอกสารแบบครบวงจร</p>
              </div>
              <Link to="/services/contracts/translate-contract" className="shrink-0 px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-md">
                อ่านเพิ่มเติม <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-jk-gold/20 to-transparent rounded-bl-full -z-0"></div>
                <img src={profilePhoto} alt="กรกนก เจียรสวัสดิ์วัฒนา" className="w-16 h-16 rounded-full border-2 border-jk-gold object-cover mb-4 relative z-10 bg-white" />
                <h3 className="text-xl font-bold text-white mb-1 relative z-10">Kornkanok J.</h3>
                <p className="text-jk-gold text-sm font-medium mb-4 relative z-10">Legal Consultant Expert</p>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 text-white text-xs rounded-full mb-6 relative z-10">
                  <CheckCircle2 className="w-3 h-3 text-jk-gold" /> Notary Services Attorney
                </div>
                <p className="text-slate-400 text-sm mb-6 relative z-10">
                  ยินดีให้บริการรับรองเอกสารทุกประเภท ด้วยความเชี่ยวชาญมากกว่า 10 ปี โทรสอบถามได้เลยครับ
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
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}