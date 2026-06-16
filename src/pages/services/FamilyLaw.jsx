import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, Heart, 
  CheckCircle2, AlertCircle, Gavel, Flower2, ShieldCheck
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
import profilePhoto from '../../assets/Peeanut.jpeg';

export default function FamilyLaw() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="ทนายคดีครอบครัว ฟ้องหย่า รับรองบุตร อำนาจปกครองบุตร | JK LAW" 
        description="บริการว่าความคดีครอบครัว ฟ้องหย่า แบ่งสินสมรส รับรองบุตร และอำนาจปกครองบุตร ดำเนินการโดยทนายความที่มีความเข้าใจและเชี่ยวชาญ" 
      />

      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex text-sm text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-jk-gold transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <Link to="/services" className="hover:text-jk-gold transition-colors">บริการของเรา</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <span className="text-jk-gold">คดีเยาวชนและครอบครัว</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <Heart className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">Family Law & Juvenile</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            ที่ปรึกษากฎหมาย <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">คดีเยาวชนและครอบครัว</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            เพราะเรื่องครอบครัวละเอียดอ่อนกว่าคดีทั่วไป เราจึงมุ่งเน้นการเจรจาเพื่อรักษาความสัมพันธ์ควบคู่ไปกับการรักษาผลประโยชน์ตามกฎหมายให้แก่ลูกความอย่างดีที่สุด
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Flower2 className="w-7 h-7 text-jk-gold" /> ขอบเขตบริการด้านกฎหมายครอบครัว
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: "ฟ้องหย่า / จดทะเบียนหย่า", desc: "กรณีคู่สมรสไม่ยินยอม หรือมีเหตุฟ้องหย่าตามกฎหมาย" },
                  { title: "แบ่งสินสมรส", desc: "การจัดการทรัพย์สินที่หามาได้ร่วมกันระหว่างสมรส" },
                  { title: "อำนาจปกครองบุตร", desc: "เรียกร้องสิทธิในการดูแลบุตรแต่เพียงผู้เดียวหรือร่วมกัน" },
                  { title: "ค่าอุปการะเลี้ยงดู", desc: "ฟ้องเรียกค่าเลี้ยงดูบุตร หรือค่าเลี้ยงชีพจากอดีตคู่สมรส" },
                  { title: "รับรองบุตร", desc: "ยื่นคำร้องต่อศาลให้บิดาเป็นบิดาโดยชอบด้วยกฎหมาย" },
                  { title: "คดีเยาวชน", desc: "การกระทำผิดของเด็กหรือเยาวชน และการคุ้มครองสวัสดิภาพ" }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-slate-100 group">
                    <h4 className="font-bold text-slate-900 group-hover:text-jk-gold mb-2">{item.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Gavel className="w-7 h-7 text-jk-gold" /> ขั้นตอนการดำเนินคดีครอบครัว
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-jk-gold text-white flex items-center justify-center shrink-0 font-bold">1</div>
                  <div>
                    <h4 className="font-bold text-slate-900">การไกล่เกลี่ยเบื้องต้น</h4>
                    <p className="text-sm text-slate-600">ศาลครอบครัวมีระบบ "ผู้ประนีประนอม" เพื่อพยายามให้คู่ความตกลงกันได้ก่อนเพื่อลดความขัดแย้ง</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-jk-gold text-white flex items-center justify-center shrink-0 font-bold">2</div>
                  <div>
                    <h4 className="font-bold text-slate-900">สถานพินิจ</h4>
                    <p className="text-sm text-slate-600">กรณีมีบุตรผู้เยาว์ เจ้าพนักงานสถานพินิจจะเข้ามาสอบสวนความเป็นอยู่เพื่อทำรายงานเสนอต่อศาล</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-jk-gold text-white flex items-center justify-center shrink-0 font-bold">3</div>
                  <div>
                    <h4 className="font-bold text-slate-900">การสืบพยานและคำพิพากษา</h4>
                    <p className="text-sm text-slate-600">หากตกลงกันไม่ได้ จะเข้าสู่กระบวนการนำสืบพยานหลักฐานเพื่อให้ศาลตัดสินตามข้อเท็จจริง</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-8 md:p-12 rounded-[2.5rem] text-white">
              <h3 className="text-2xl font-bold mb-6">ข้อควรรู้เบื้องต้น</h3>
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-jk-gold-light font-bold mb-1">ถาม: ถ้าฝ่ายชายไม่จดทะเบียนรับรองบุตร ต้องทำอย่างไร?</p>
                  <p className="text-sm text-slate-400">ตอบ: มารดาสามารถใช้สิทธิทางศาลฟ้องให้บิดาจดทะเบียนรับรองบุตรและเรียกค่าอุปการะเลี้ยงดูได้ครับ</p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-jk-gold-light font-bold mb-1">ถาม: เหตุฟ้องหย่ามีอะไรบ้าง?</p>
                  <p className="text-sm text-slate-400">ตอบ: เช่น การอุปการะเลี้ยงดูผู้อื่นฉันสามีภริยา (ชู้), ทำร้ายร่างกาย, แยกกันอยู่เกิน 3 ปี หรือสมัครใจแยกกันอยู่เกิน 3 ปี เป็นต้น</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
                <img src={profilePhoto} alt="กรกนก เจียรสวัสดิ์วัฒนา" className="w-16 h-16 rounded-full border-2 border-jk-gold object-cover mb-4 relative z-10 bg-slate-50" />
                <h3 className="text-xl font-bold text-slate-900 mb-1">Kornkanok J.</h3>
                <p className="text-jk-gold text-sm font-medium mb-6">Family Law Consultant</p>

                <div className="bg-emerald-50 p-4 rounded-2xl mb-6 flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
                  <p className="text-xs text-emerald-900 font-medium">รักษาความลับสูงสุดและให้คำปรึกษาด้วยความเข้าใจ</p>
                </div>
                
                <div className="space-y-3">
                  <a href="tel:0896636592" className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors">
                    <PhoneCall className="w-4 h-4" /> 089-663-6592
                  </a>
                  <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-3 border-2 border-[#00B900] text-[#00B900] font-bold rounded-xl hover:bg-[#00B900] hover:text-white transition-all">
                    <MessageCircle className="w-4 h-4" /> ปรึกษาเบื้องต้น (ฟรี)
                  </a>
                </div>
              </div>

              <div className="bg-slate-800 p-8 rounded-[2.5rem] text-white">
                <h4 className="font-bold mb-4 flex items-center gap-2"><AlertCircle className="w-5 h-5 text-jk-gold" /> เตรียมเอกสารเบื้องต้น</h4>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>• ทะเบียนสมรส / สูติบัตรบุตร</li>
                  <li>• หลักฐานการเป็นชู้ (กรณีฟ้องหย่า)</li>
                  <li>• บัญชีทรัพย์สินและหนี้สิน</li>
                  <li>• หลักฐานรายได้/ค่าใช้จ่ายบุตร</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}