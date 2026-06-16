import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, Building2, 
  FileText, Users, RefreshCcw, Landmark, 
  CheckCircle2, AlertCircle, MapPin, BadgeCheck
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function CorpChange() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="รับจดทะเบียนเปลี่ยนแปลงข้อมูลบริษัท นิติบุคคล | JK LAW" 
        description="บริการรับจดทะเบียนเปลี่ยนแปลงกรรมการ ย้ายที่ตั้ง เปลี่ยนชื่อบริษัท แก้ไขวัตถุประสงค์ เพิ่มทุน/ลดทุน และอัปเดตบัญชีรายชื่อผู้ถือหุ้น (บอจ.5)" 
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
            <span className="text-jk-gold">เปลี่ยนแปลงข้อมูลบริษัท</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <RefreshCcw className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">Corporate Amendments</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            บริการจดทะเบียน <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">เปลี่ยนแปลงข้อมูลนิติบุคคล</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            จัดการทุกเรื่องเอกสารที่วุ่นวายให้เป็นเรื่องง่าย เราดูแลการจดทะเบียนเปลี่ยนแปลงข้อมูลบริษัททุกประเภทให้ถูกต้องตามระเบียบกรมพัฒนาธุรกิจการค้า (DBD)
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            
            {/* 1. บริการรับจดเปลี่ยนแปลง (Grid) */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Building2 className="w-7 h-7 text-jk-gold" /> รายการที่รับจดทะเบียนเปลี่ยนแปลง
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/50 transition-colors group">
                  <Users className="w-6 h-6 text-jk-gold mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-slate-900 mb-2">เปลี่ยนแปลงกรรมการ / อำนาจ</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">จดทะเบียนกรรมการเข้าใหม่ ลาออก หรือแก้ไขข้อความอำนาจกรรมการในการลงนามผูกพันบริษัท</p>
                </div>
                
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/50 transition-colors group">
                  <MapPin className="w-6 h-6 text-jk-gold mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-slate-900 mb-2">ย้ายที่ตั้งสำนักงานใหญ่ / สาขา</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">จดทะเบียนย้ายที่อยู่บริษัท ทั้งกรณีการย้ายภายในจังหวัดเดียวกัน หรือย้ายข้ามจังหวัด พร้อมจัดการเรื่องภาษี (สรรพากร)</p>
                </div>

                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/50 transition-colors group">
                  <FileText className="w-6 h-6 text-jk-gold mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-slate-900 mb-2">คัด / อัปเดต บอจ.5 (ผู้ถือหุ้น)</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">จดทะเบียนเปลี่ยนแปลงบัญชีรายชื่อผู้ถือหุ้น กรณีมีการโอนหุ้น ขายหุ้น หรือรับผู้ถือหุ้นใหม่เข้ามาในบริษัท</p>
                </div>

                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/50 transition-colors group">
                  <BadgeCheck className="w-6 h-6 text-jk-gold mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-slate-900 mb-2">เปลี่ยนชื่อบริษัท / ตราประทับ</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">จองชื่อบริษัทใหม่ ตรวจสอบความซ้ำซ้อน และจดทะเบียนเปลี่ยนแปลงชื่อพร้อมตราประทับดวงใหม่</p>
                </div>

                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/50 transition-colors group">
                  <Landmark className="w-6 h-6 text-jk-gold mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-slate-900 mb-2">เพิ่มทุน / ลดทุนจดทะเบียน</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">ดำเนินการจัดประชุมผู้ถือหุ้น ลงประกาศหนังสือพิมพ์ และจดทะเบียนมติพิเศษเพื่อเพิ่มหรือลดทุนบริษัท</p>
                </div>

                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-jk-gold/50 transition-colors group">
                  <CheckCircle2 className="w-6 h-6 text-jk-gold mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-slate-900 mb-2">แก้ไขเพิ่มเติมวัตถุประสงค์</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">เพิ่มข้อความวัตถุประสงค์การประกอบกิจการ เพื่อให้ครอบคลุมธุรกิจใหม่ๆ ที่บริษัทต้องการขยายกิจการ</p>
                </div>
              </div>
            </div>

            {/* 2. ทำไมต้องใช้บริการของเรา */}
            <div className="bg-slate-900 p-8 md:p-12 rounded-[2.5rem] text-white">
              <h3 className="text-2xl font-bold mb-8">ข้อดีของการให้เราดูแลเอกสารให้</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="w-8 h-8 rounded-full bg-jk-gold/20 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-jk-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-jk-gold-light mb-1">ร่างรายงานการประชุมให้ทั้งหมด</h4>
                    <p className="text-sm text-slate-400">การเปลี่ยนแปลงเกือบทุกประเภท ต้องมีการจัดทำรายงานการประชุมที่ถูกต้องตามกฎหมายแพ่งและพาณิชย์ เราจัดการร่างให้ครบถ้วน</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="w-8 h-8 rounded-full bg-jk-gold/20 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-jk-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-jk-gold-light mb-1">ลงประกาศหนังสือพิมพ์ท้องถิ่น</h4>
                    <p className="text-sm text-slate-400">บริการเป็นธุระลงประกาศหนังสือพิมพ์ท้องถิ่น และส่งหนังสือนัดประชุมทางไปรษณีย์ตอบรับ (ตามที่กฎหมายบังคับ)</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="w-8 h-8 rounded-full bg-jk-gold/20 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-jk-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-jk-gold-light mb-1">ประหยัดเวลา ไม่ต้องไปต่อคิวเอง</h4>
                    <p className="text-sm text-slate-400">ทนายความ/ทีมงานของเรา จะเป็นผู้รับมอบอำนาจไปดำเนินการยื่นเรื่องที่กรมพัฒนาธุรกิจการค้าให้ท่านเอง</p>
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
                <p className="text-jk-gold text-sm font-medium mb-6">Corporate Legal Advisor</p>

                <div className="bg-slate-50 p-4 rounded-2xl mb-6 border border-slate-100">
                   <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">ระยะเวลาดำเนินการ</p>
                   <p className="text-lg font-bold text-slate-900">1 - 3 วันทำการ*</p>
                   <p className="text-[10px] text-slate-400 mt-1">*ขึ้นอยู่กับประเภทของการเปลี่ยนแปลง และความพร้อมของเอกสาร</p>
                </div>
                
                <div className="space-y-3">
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-4 bg-[#00B900] text-white font-bold rounded-2xl hover:bg-[#009900] transition-colors shadow-md shadow-[#00B900]/20">
                    <MessageCircle className="w-5 h-5" /> ทัก LINE แจ้งเรื่องที่ต้องการแก้
                  </a>
                  <a href="tel:0896636592" className="flex items-center justify-center gap-2 w-full py-4 border-2 border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-all">
                    <PhoneCall className="w-5 h-5" /> 089-663-6592
                  </a>
                </div>
              </div>

              <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-900 leading-relaxed">
                  <strong>ข้อควรระวัง:</strong> การโอนหุ้นโดยไม่รายงานกรมพัฒนาธุรกิจการค้า หรือไม่จัดทำเอกสารประกอบการโอนหุ้นให้ถูกต้อง อาจนำไปสู่ข้อพิพาทในอนาคตได้ ควรปรึกษาผู้เชี่ยวชาญทุกครั้ง
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}