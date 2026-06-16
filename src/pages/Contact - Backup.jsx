import React from 'react';
import { Phone, MessageCircle, Send, ShieldCheck, ShieldAlert } from 'lucide-react';
import SEOManager from '../components/SEOManager';

export default function Contact() {
  const btnGold = "px-7 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-jk-gold-light via-jk-gold to-jk-gold-dark hover:shadow-lg hover:shadow-jk-gold/30 hover:-translate-y-0.5 transition-all duration-300";

  return (
    <div className="bg-[#faf9f8] min-h-screen py-20">
      <SEOManager 
        title="ติดต่อเรา" 
        description="ติดต่อ JK LAW Advisor สำนักงานทนายความ เพื่อปรึกษาข้อกฎหมาย นัดหมายทนายความ โทร 089-663-6592 หรือแอด Line" 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">ติดต่อเรา</h1>
          <p className="text-lg text-slate-600">
            พร้อมให้คำปรึกษาทุกปัญหาด้านกฎหมายธุรกิจ ด้วยทีมทนายความมืออาชีพ <br className="hidden md:block"/>
            โทรหาเรา แอดไลน์ หรือฝากข้อความไว้เพื่อให้ทนายความติดต่อกลับ
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* คอลัมน์ซ้าย: การ์ดช่องทางติดต่อ */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* กล่องโทรศัพท์ */}
            <a href="tel:0896636592" className="bg-gradient-to-br from-white to-jk-gold/5 p-8 md:p-10 rounded-[2.5rem] border border-jk-gold/20 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group cursor-pointer block">
              <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-10 h-10 text-jk-gold" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">สายด่วนทนายความ</h3>
              <p className="text-4xl font-extrabold text-jk-gold mb-3">089-663-6592</p>
              <p className="text-sm text-slate-500 font-medium group-hover:text-jk-gold transition-colors">กดเพื่อโทรออกทันที</p>
            </a>

            {/* กล่อง LINE Official */}
            <div className="bg-gradient-to-br from-white to-[#00B900]/5 p-8 md:p-10 rounded-[2.5rem] border border-[#00B900]/20 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group cursor-pointer">
              <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="w-10 h-10 text-[#00B900]" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">ปรึกษาผ่าน LINE</h3>
              <p className="text-3xl font-extrabold text-[#00B900] mb-6">peanut_j</p>
              
              <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="w-full py-3.5 bg-[#00B900] text-white font-bold rounded-xl hover:bg-[#009900] transition-colors shadow-sm flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" /> เพิ่มเพื่อนใน LINE
              </a>
              <p className="text-xs text-slate-500 font-medium mt-4">เหมาะสำหรับส่งเอกสารเพื่อประเมินคดี</p>
            </div>

          </div>

          {/* คอลัมน์ขวา: ฟอร์มติดต่อ (เตรียมต่อ API) */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full flex flex-col">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">ฝากข้อความให้เราติดต่อกลับ</h3>
              
              <form className="space-y-6 flex-grow flex flex-col justify-between" onSubmit={(e) => { e.preventDefault(); alert('ระบบกำลังเชื่อมต่อ API หลังบ้าน...'); }}>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">ชื่อ-นามสกุล <span className="text-red-500">*</span></label>
                      <input type="text" className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-jk-gold focus:ring-4 focus:ring-jk-gold/10 outline-none transition-all text-slate-700" placeholder="กรอกชื่อของคุณ" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">เบอร์โทรศัพท์ <span className="text-red-500">*</span></label>
                      <input type="tel" className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-jk-gold focus:ring-4 focus:ring-jk-gold/10 outline-none transition-all text-slate-700" placeholder="08X-XXX-XXXX" required />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">อีเมล (ถ้ามี)</label>
                    <input type="email" className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-jk-gold focus:ring-4 focus:ring-jk-gold/10 outline-none transition-all text-slate-700" placeholder="example@email.com" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">รายละเอียดข้อสอบถาม <span className="text-red-500">*</span></label>
                    <textarea rows="4" className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-jk-gold focus:ring-4 focus:ring-jk-gold/10 outline-none transition-all resize-none text-slate-700" placeholder="อธิบายรายละเอียดเบื้องต้น..." required></textarea>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6">
                  {/* กล่องจำลองสำหรับใส่ Google reCAPTCHA */}
                  <div className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3 text-slate-500 text-sm font-medium">
                    <ShieldAlert className="w-5 h-5 text-jk-gold" />
                    <span>รอใส่ระบบป้องกันสแปม (Google reCAPTCHA v2) ตรงนี้</span>
                  </div>

                  <button type="submit" className={`w-full flex items-center justify-center gap-2 ${btnGold}`}>
                    <Send className="w-5 h-5" /> ส่งข้อความถึงทนายความ
                  </button>
                  <p className="text-sm text-center text-slate-400 mt-5 flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-jk-gold" /> ข้อมูลจะถูกส่งผ่านระบบที่มีความปลอดภัยสูงสุด
                  </p>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}