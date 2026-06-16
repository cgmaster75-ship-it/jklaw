import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, ShieldCheck, 
  Lock, FileCheck, Users, Briefcase, 
  AlertTriangle, Database
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function PdpaService() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="ที่ปรึกษา PDPA และ Outsource DPO สำหรับบริษัท | JK LAW" 
        description="บริการที่ปรึกษากฎหมาย PDPA ครบวงจร วางระบบคุ้มครองข้อมูลส่วนบุคคล ร่างนโยบาย Privacy Policy และบริการ Outsource DPO" 
      />

      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex text-sm text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-jk-gold transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <Link to="/services" className="hover:text-jk-gold transition-colors">บริการของเรา</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <span className="text-jk-gold">PDPA & Data Protection</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">Privacy & Compliance</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            ยกระดับความเชื่อมั่นองค์กร <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">ด้วยมาตรฐาน PDPA</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            ปกป้องธุรกิจของคุณจากความเสี่ยงทางกฎหมายและค่าปรับมหาศาล ด้วยบริการวางระบบคุ้มครองข้อมูลส่วนบุคคล (PDPA) แบบครบวงจร โดยผู้เชี่ยวชาญที่เข้าใจทั้งกฎหมายและระบบ IT
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Database className="w-7 h-7 text-jk-gold" /> PDPA Solutions for Business
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm text-jk-gold">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">PDPA Implementation</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">จัดทำเอกสาร Privacy Policy, Cookie Policy, และหนังสือให้ความยินยอม (Consent Form) ที่ถูกต้อง</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm text-jk-gold">
                    <Users className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">Outsource DPO</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">บริการเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคลจากภายนอก ประหยัดต้นทุนและมีความเชี่ยวชาญเฉพาะทาง</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm text-jk-gold">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">Data Mapping & ROPA</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">สำรวจการไหลเวียนของข้อมูลในองค์กรและจัดทำบันทึกรายการกิจกรรมประมวลผลข้อมูล</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm text-jk-gold">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">PDPA Training</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">อบรมพนักงานในองค์กรให้มีความรู้ความเข้าใจ และปฏิบัติตามกฎหมายได้อย่างถูกต้อง</p>
                </div>
              </div>
            </div>

            <div className="bg-red-50 p-8 md:p-12 rounded-[2.5rem] border border-red-100">
              <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center gap-3">
                <AlertTriangle className="w-7 h-7 text-red-600" /> ทำไมธุรกิจต้องทำ PDPA ทันที?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-red-100">
                  <p className="text-red-600 font-bold text-sm mb-1">โทษทางอาญา</p>
                  <p className="text-slate-600 text-xs">จำคุกสูงสุด 1 ปี</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-red-100">
                  <p className="text-red-600 font-bold text-sm mb-1">โทษทางแพ่ง</p>
                  <p className="text-slate-600 text-xs">จ่ายค่าสินไหมทดแทน 2 เท่า</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-red-100">
                  <p className="text-red-600 font-bold text-sm mb-1">โทษทางปกครอง</p>
                  <p className="text-slate-600 text-xs">ปรับสูงสุด 5 ล้านบาท</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-10">4 สเตปสู่ความปลอดภัยทางข้อมูล</h3>
              <div className="relative">
                 <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -translate-y-1/2"></div>
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                    {[
                      { step: "01", title: "Audit", desc: "ตรวจสอบสถานะปัจจุบัน" },
                      { step: "02", title: "Design", desc: "วางระบบและร่างเอกสาร" },
                      { step: "03", title: "Implement", desc: "ประกาศใช้และอบรม" },
                      { step: "04", title: "Monitor", desc: "ติดตามและปรับปรุง" }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-white text-center group">
                        <div className="w-12 h-12 rounded-full bg-slate-900 text-jk-gold flex items-center justify-center font-bold mx-auto mb-4 border-4 border-[#faf9f8] relative z-10 group-hover:scale-110 transition-transform">
                          {item.step}
                        </div>
                        <h5 className="font-bold text-slate-900 mb-1">{item.title}</h5>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest">{item.desc}</p>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <ShieldCheck className="w-20 h-20 text-jk-gold" />
                </div>
                <h3 className="text-xl font-bold mb-4 relative z-10">ปรึกษาผู้เชี่ยวชาญ PDPA</h3>
                <p className="text-slate-400 text-sm mb-6 relative z-10 leading-relaxed">
                  เราช่วยคุณลดความเสี่ยงทางกฎหมาย และสร้างความน่าเชื่อถือให้กับคู่ค้าและลูกค้าของคุณ
                </p>
                <div className="space-y-4 relative z-10">
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 w-full py-4 bg-jk-gold text-slate-900 font-black rounded-2xl hover:bg-jk-gold-light transition-all shadow-lg shadow-jk-gold/20">
                    <MessageCircle className="w-5 h-5" /> นัดปรึกษาฟรี
                  </a>
                  <p className="text-[10px] text-center text-slate-500 uppercase font-bold tracking-[0.2em]">Available 24/7 for support</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex items-center gap-4">
                 <img src={profilePhoto} alt="ทนายความ" className="w-12 h-12 rounded-full object-cover grayscale" />
                 <div>
                    <p className="text-xs text-slate-400 font-bold uppercase">Certified DPO</p>
                    <p className="text-sm font-bold text-slate-900 italic">By JK LAW Team</p>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}