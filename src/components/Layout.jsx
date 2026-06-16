import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Scale, ChevronDown, Menu, X, ArrowRight, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { megaMenuItems } from '../data/menu';
import logo from '../assets/jk.svg';
import { useLanguage } from '../context/LanguageContext';

const btnGold = "px-7 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-jk-gold-light via-jk-gold to-jk-gold-dark hover:shadow-lg hover:shadow-jk-gold/30 hover:-translate-y-0.5 transition-all duration-300";

export default function Layout({ children }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [textSize, setTextSize] = useState('normal');
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ปิดเมนูทุกครั้งที่มีการเปลี่ยนหน้า
  useEffect(() => { 
    window.scrollTo(0, 0); 
    setMobileMenuOpen(false); 
  }, [location.pathname]);

  useEffect(() => {
    const html = document.documentElement;
    if (textSize === 'small') html.style.fontSize = '14px';
    else if (textSize === 'large') html.style.fontSize = '18px';
    else html.style.fontSize = '16px';
  }, [textSize]);

  return (
    <div className="min-h-screen flex flex-col font-sarabun bg-[#faf9f8]">
      
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm' : 'bg-[#faf9f8] border-b border-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center relative">
          
          {/* โลโก้ */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={logo} 
              alt="JK LAW Logo" 
              className="h-10 md:h-12 w-auto group-hover:scale-105 transition-transform duration-300" 
            />
            <span className="font-extrabold text-xl md:text-2xl text-slate-900 tracking-tight">JK LAW</span>
          </Link>
          
          {/* --- เมนูสำหรับ Desktop --- */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/" className={`font-bold text-[15px] transition-colors py-2 ${location.pathname === '/' ? 'text-jk-gold' : 'text-slate-600 hover:text-jk-gold'}`}>
              {t({ th: 'หน้าแรก', en: 'Home' })}
            </Link>
            
            <div className="relative" onMouseLeave={() => setActiveMegaMenu(false)}>
              <button onMouseEnter={() => setActiveMegaMenu(true)} className={`flex items-center gap-1.5 font-bold text-[15px] transition-colors py-2 ${location.pathname.includes('/services') ? 'text-jk-gold' : 'text-slate-600 hover:text-jk-gold'}`}>
                {t({ th: 'บริการของเรา', en: 'Our Services' })} <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeMegaMenu ? 'rotate-180' : ''}`} />
              </button>
              
              {activeMegaMenu && (
                <div className="absolute top-full -left-[300px] pt-6 w-[900px] z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] rounded-[2rem] p-8 border border-slate-100 relative">
                    <div className="absolute -top-2 left-[345px] w-4 h-4 bg-white border-t border-l border-slate-100 transform rotate-45"></div>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                      {megaMenuItems.map(menu => {
                        const Icon = menu.icon;
                        return (
                          <div key={menu.id} className="group cursor-pointer" onClick={() => navigate(menu.path)}>
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-jk-gold group-hover:text-white transition-colors">
                                <Icon className="w-5 h-5 text-slate-600 group-hover:text-white" /> 
                              </div>
                              <div>
                                <Link to={menu.path} className="font-bold text-lg text-slate-900 group-hover:text-jk-gold transition-colors block mb-1">
                                  {t(menu.title)}
                                </Link>
                                <p className="text-sm text-slate-500 mb-3">{t(menu.desc)}</p>
                                <ul className="space-y-2">
                                  {menu.items.slice(0, 3).map((item, idx) => (
                                    <li key={idx}>
                                      <Link to={item.path} onClick={(e) => e.stopPropagation()} className="text-[14px] text-slate-500 hover:text-jk-gold transition-colors flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-jk-gold/50"></span>{t(item.name)}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center px-2">
                      <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {t({ th: 'ครอบคลุมทุกความต้องการด้านกฎหมายธุรกิจ', en: 'Comprehensive solutions for all business legal needs' })}
                      </div>
                      <Link to="/services" className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-sm">
                        {t({ th: 'ดูบริการทั้งหมด', en: 'View All Services' })} <ArrowRight className="w-4 h-4"/>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/profile" className={`font-bold text-[15px] transition-colors py-2 ${location.pathname === '/profile' ? 'text-jk-gold' : 'text-slate-600 hover:text-jk-gold'}`}>
              {t({ th: 'โปรไฟล์', en: 'Profile' })}
            </Link>
            <Link to="/blog" className={`font-bold text-[15px] transition-colors py-2 ${location.pathname.includes('/blog') ? 'text-jk-gold' : 'text-slate-600 hover:text-jk-gold'}`}>
              {t({ th: 'บทความ', en: 'Blog' })}
            </Link>
            <Link to="/contact" className={`font-bold text-[15px] transition-colors py-2 ${location.pathname === '/contact' ? 'text-jk-gold' : 'text-slate-600 hover:text-jk-gold'}`}>
              {t({ th: 'ติดต่อเรา', en: 'Contact Us' })}
            </Link>
          </div>
          
          {/* --- ปุ่มฝั่งขวา (Desktop) --- */}
          <div className="hidden lg:flex items-center gap-6">
            {/* ปุ่มปรับขนาดอักษร */}
            <div className="flex items-center bg-transparent border-r border-slate-200 pr-4 mr-2">
              <button onClick={() => setTextSize('small')} className={`w-8 h-8 flex items-center justify-center rounded-md text-[15px] font-bold transition-all ${textSize === 'small' ? 'text-jk-gold' : 'text-slate-400 hover:text-slate-800 hover:bg-slate-100'}`}>A-</button>
              <div className="w-[1px] h-4 bg-slate-300 mx-1"></div>
              <button onClick={() => setTextSize('normal')} className={`w-8 h-8 flex items-center justify-center rounded-md text-[15px] font-bold transition-all ${textSize === 'normal' ? 'text-jk-gold' : 'text-slate-400 hover:text-slate-800 hover:bg-slate-100'}`}>A</button>
              <div className="w-[1px] h-4 bg-slate-300 mx-1"></div>
              <button onClick={() => setTextSize('large')} className={`w-8 h-8 flex items-center justify-center rounded-md text-[15px] font-bold transition-all ${textSize === 'large' ? 'text-jk-gold' : 'text-slate-400 hover:text-slate-800 hover:bg-slate-100'}`}>A+</button>
            </div>
            
            {/* ปุ่มสลับภาษา TH/EN ดีไซน์พรีเมียม */}
            <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200 mr-2 shadow-inner">
              <button 
                onClick={() => lang !== 'th' && toggleLang()} 
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all duration-300 ${lang === 'th' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
              >
                TH
              </button>
              <button 
                onClick={() => lang !== 'en' && toggleLang()} 
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all duration-300 ${lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
              >
                EN
              </button>
            </div>

            <Link to="/contact" className={btnGold}>
              {t({ th: 'ปรึกษาทนายความ ฟรี', en: 'Free Consultation' })}
            </Link>
          </div>

          {/* 👇 ปุ่ม Hamburger สำหรับ Mobile 👇 */}
          <button 
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* 👇 เมนู Dropdown สำหรับ Mobile (ซ่อนใน Desktop) 👇 */}
        <div className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-[85vh] opacity-100 border-b border-slate-100' : 'max-h-0 opacity-0'}`}>
            <div className="px-4 py-6 space-y-4 overflow-y-auto max-h-[80vh]">
              <Link to="/" className="block font-bold text-slate-900 text-lg py-2 border-b border-slate-50">
                {t({ th: 'หน้าแรก', en: 'Home' })}
              </Link>
              
              <div className="py-2 border-b border-slate-50">
                <p className="font-bold text-slate-900 text-lg mb-3">{t({ th: 'บริการของเรา', en: 'Our Services' })}</p>
                <div className="pl-4 space-y-4 border-l-2 border-jk-gold/30 ml-2">
                  {megaMenuItems.map((cat, idx) => (
                    <div key={idx}>
                      <p className="text-sm font-bold text-jk-gold mb-2">{t(cat.title)}</p>
                      <ul className="space-y-2 pl-2">
                        {cat.items.map((item, i) => (
                          <li key={i}>
                            <Link to={item.path} className="text-sm text-slate-600 block py-1">• {t(item.name)}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/profile" className="block font-bold text-slate-900 text-lg py-2 border-b border-slate-50">
                {t({ th: 'โปรไฟล์ทนายความ', en: 'Lawyer Profile' })}
              </Link>
              <Link to="/blog" className="block font-bold text-slate-900 text-lg py-2 border-b border-slate-50">
                {t({ th: 'บทความกฎหมาย', en: 'Legal Blog' })}
              </Link>
              <Link to="/contact" className="block font-bold text-slate-900 text-lg py-2 border-b border-slate-50">
                {t({ th: 'ติดต่อเรา', en: 'Contact Us' })}
              </Link>
              
              {/* ปุ่มสลับภาษาบนมือถือ */}
              <div className="py-4 flex items-center justify-between border-b border-slate-50">
                <span className="font-bold text-slate-900 text-base">{t({ th: 'สลับภาษา', en: 'Language' })}</span>
                <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
                  <button 
                    onClick={() => lang !== 'th' && toggleLang()} 
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${lang === 'th' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
                  >
                    TH
                  </button>
                  <button 
                    onClick={() => lang !== 'en' && toggleLang()} 
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <div className="pt-4 pb-2">
                <a href="tel:0896636592" className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 text-white font-bold rounded-xl shadow-md">
                   <Phone className="w-4 h-4" /> {t({ th: 'โทรปรึกษาด่วน 089-663-6592', en: 'Call Hotline 089-663-6592' })}
                </a>
              </div>
            </div>
        </div>
      </nav>

      {/* เนื้อหาหน้าเว็บ จะถูกดึงมาแสดงตรงนี้ */}
      <main className="flex-grow pt-28">{children}</main>

      {/* FOOTER */}
      <footer className="bg-slate-900 pt-20 pb-10 mt-20 border-t-[6px] border-jk-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Link to="/" className="flex items-center gap-3 inline-flex">
                <div className="bg-white p-1.5 rounded-xl shadow-sm">
                  <img src={logo} alt="JK LAW Logo" className="h-8 w-auto" />
                </div>
                <span className="font-extrabold text-2xl text-white tracking-tight">JK LAW</span>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed">
                {t({
                  th: 'ยกระดับความปลอดภัยให้ธุรกิจด้วยกฎหมายที่แม่นยำ บริการที่ปรึกษากฎหมายธุรกิจครบวงจร จัดการคดีความ ร่างสัญญา วีซ่า และ PDPA',
                  en: 'Secure your business with precise legal solutions. Comprehensive corporate law services, litigation, contracts, visas, and PDPA.'
                })}
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold text-lg mb-6">{t({ th: 'เมนูด่วน', en: 'Quick Menu' })}</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'หน้าแรก', en: 'Home' })}</Link></li>
                <li><Link to="/services" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'บริการของเรา', en: 'Our Services' })}</Link></li>
                <li><Link to="/profile" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'โปรไฟล์ทนายความ', en: 'Lawyer Profile' })}</Link></li>
                <li><Link to="/blog" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'บทความกฎหมาย', en: 'Legal Blog' })}</Link></li>
                <li><Link to="/contact" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'ติดต่อเรา', en: 'Contact Us' })}</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold text-lg mb-6">{t({ th: 'บริการหลัก', en: 'Key Services' })}</h4>
              <ul className="space-y-3">
                <li><Link to="/services/corporate/corp-register" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'จดทะเบียนนิติบุคคล', en: 'Company Registration' })}</Link></li>
                <li><Link to="/services/corporate/trademark" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'เครื่องหมายการค้า & โลโก้', en: 'Trademarks & Logos' })}</Link></li>
                <li><Link to="/services/visa/work-permit" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'VISA & Work Permit', en: 'VISA & Work Permits' })}</Link></li>
                <li><Link to="/services/contracts/translate-contract" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'รับแปลเอกสาร', en: 'Document Translation' })}</Link></li>
                <li><Link to="/services/notary/certify-doc" className="text-slate-400 hover:text-jk-gold text-sm transition-colors">{t({ th: 'Notary Public', en: 'Notary Public Services' })}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-6">{t({ th: 'ติดต่อสอบถาม', en: 'Contact Details' })}</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-2xl border border-slate-700">
                  <div className="w-8 h-8 rounded-xl bg-slate-700 flex items-center justify-center shrink-0"><Phone className="w-4 h-4 text-jk-gold" /></div>
                  <span className="text-slate-300 text-sm font-bold">089-663-6592</span>
                </li>
                <li className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-2xl border border-slate-700">
                  <div className="w-8 h-8 rounded-xl bg-slate-700 flex items-center justify-center shrink-0"><Mail className="w-4 h-4 text-jk-gold" /></div>
                  <span className="text-slate-300 text-sm">peanut.law@hotmail.com</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">© {new Date().getFullYear()} JK LAW Advisor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}