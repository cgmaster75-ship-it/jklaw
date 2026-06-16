import React from 'react';
import { PhoneCall, MessageCircle, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import SEOManager from '../components/SEOManager';

export default function Contact() {
  return (
    <div className="bg-[#faf9f8] min-h-screen pt-24 pb-20 flex flex-col items-center justify-center">
      <SEOManager 
        title="ติดต่อเรา" 
        description="ติดต่อ JK LAW Advisor สำนักงานทนายความ เพื่อปรึกษาข้อกฎหมาย นัดหมายทนายความ โทร 089-663-6592 หรือแอด Line" 
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* หัวข้อหน้า */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-jk-gold/10 border border-jk-gold/20 text-jk-gold font-bold text-sm mx-auto mb-6">
            <ShieldCheck className="w-4 h-4" /> ปรึกษาทนายความฟรี
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            ติดต่อ JK LAW
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            พร้อมให้คำปรึกษาทุกปัญหาด้านกฎหมายธุรกิจโดยทีมงานมืออาชีพ <br className="hidden md:block"/>
            เลือกช่องทางที่คุณสะดวก เพื่อรับคำแนะนำเบื้องต้นได้ทันที
          </p>
        </div>

        {/* กล่องช่องทางติดต่อ 2 กล่อง (จัดตรงกลาง) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* กล่องโทรศัพท์ */}
          <a href="tel:0896636592" className="bg-white p-10 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(199,154,74,0.15)] hover:-translate-y-2 hover:border-jk-gold/30 transition-all duration-300 flex flex-col items-center text-center group cursor-pointer relative overflow-hidden">
            {/* พื้นหลังตกแต่ง */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-jk-gold/10 to-transparent rounded-bl-full -z-0"></div>
            
            <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-jk-gold transition-colors duration-300 relative z-10 shadow-sm border border-slate-100 group-hover:border-transparent">
              <PhoneCall className="w-10 h-10 text-slate-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3 relative z-10">สายด่วนทนายความ</h3>
            <p className="text-4xl font-extrabold text-jk-gold mb-6 relative z-10">089-663-6592</p>
            
            <div className="inline-flex items-center gap-2 font-bold text-slate-500 group-hover:text-jk-gold transition-colors relative z-10">
              กดเพื่อโทรออก <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          {/* กล่อง LINE Official */}
          <a href="https://line.me/ti/p/~peanut_j" target="_blank" rel="noreferrer" className="bg-white p-10 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,185,0,0.15)] hover:-translate-y-2 hover:border-[#00B900]/30 transition-all duration-300 flex flex-col items-center text-center group cursor-pointer relative overflow-hidden">
             {/* พื้นหลังตกแต่ง */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00B900]/10 to-transparent rounded-bl-full -z-0"></div>
             
            <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-[#00B900] transition-colors duration-300 relative z-10 shadow-sm border border-slate-100 group-hover:border-transparent">
              <MessageCircle className="w-10 h-10 text-slate-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3 relative z-10">ปรึกษาผ่าน LINE</h3>
            <p className="text-3xl font-extrabold text-[#00B900] mb-6 relative z-10">ID: peanut_j</p>
            
            <div className="inline-flex items-center gap-2 font-bold text-slate-500 group-hover:text-[#00B900] transition-colors relative z-10">
              กดเพื่อเพิ่มเพื่อน <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

        </div>

        {/* แถบข้อมูลเพิ่มเติมด้านล่าง เพื่อให้ดูสมบูรณ์ */}
        <div className="bg-slate-900 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-white">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-jk-gold" />
            </div>
            <div>
              <p className="font-bold text-lg">เวลาทำการ</p>
              <p className="text-slate-400 text-sm">ยินดีรับสายและตอบข้อความทุกวันทำการ</p>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-slate-300 text-sm max-w-xs">
              กรณีฉุกเฉิน หรือต้องการปรึกษานอกเวลาทำการ สามารถฝากข้อความไว้ทาง LINE ได้เลยครับ
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}