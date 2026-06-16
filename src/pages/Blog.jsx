import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, ArrowRight, Search } from 'lucide-react';
import SEOManager from '../components/SEOManager';

// 👇 1. นำเข้ารูปภาพทั้งหมดจากโฟลเดอร์ assets/blog 👇
import img1 from '../assets/blog/id1-transferred-money-wrong-account-legal-updates.png';
import img2 from '../assets/blog/id2-sudden-dismissal-employee-compensation-rights.png';
import img3 from '../assets/blog/id3-warning-vs-termination-letter-difference.png';
import img4 from '../assets/blog/id4-types-of-wills-pros-and-cons.png';
import img5 from '../assets/blog/id5-defamation-by-publication-thai-law-penalties.png';
import img6 from '../assets/blog/id6-registering-limited-company-2024-capital.png';
import img7 from '../assets/blog/id7-notary-public-international-lawyer-certification.png';
import img8 from '../assets/blog/id8-new-brands-prevent-copyright-infringement.png';
import img9 from '../assets/blog/id9-changing-company-directors-relocating-registration.png';
import img10 from '../assets/blog/id10-why-companies-need-pdpa-policy-fines.png';
import img11 from '../assets/blog/id11-precautions-before-signing-hire-of-work-contract.png';
import img12 from '../assets/blog/id12-what-is-outsource-dpo-modern-organizations.png';
import img13 from '../assets/blog/id13-multinational-businesses-bilingual-contracts.png';
import img14 from '../assets/blog/id14-2024-update-work-permit-foreigners-thailand.png';
import img15 from '../assets/blog/id15-family-visa-non-o-foreigners-thai-family.png';

// --- ข้อมูลจำลอง 15 บทความ (ใช้รูปภาพที่สร้างใหม่) ---
const mockArticles = [
  // หมวด: คดีแพ่งและอาญา
  {
    id: 1,
    title: "โอนเงินผิดบัญชี ดึงเงินคืนได้ไหม? อัปเดตข้อกฎหมายล่าสุด",
    excerpt: "ไขข้อสงสัย โอนเงินผิดบัญชีแล้วปลายทางไม่ยอมคืน ถือเป็นความผิดฐานยักยอกทรัพย์หรือไม่? พร้อมขั้นตอนการแจ้งความและติดต่อธนาคาร",
    category: "คดีแพ่งและอาญา",
    date: "25 มี.ค. 2026",
    image: img1,
  },
  {
    id: 2,
    title: "โดนเลิกจ้างกะทันหัน! ลูกจ้างมีสิทธิเรียกร้องค่าชดเชยอะไรบ้าง?",
    excerpt: "เช็คสิทธิกฎหมายแรงงานเมื่อถูกให้ออกจากงานโดยไม่มีความผิด ทำความเข้าใจเรื่องค่าตกใจ และเงินชดเชยตามอายุงานสูงสุด 400 วัน",
    category: "คดีแพ่งและอาญา",
    date: "20 มี.ค. 2026",
    image: img2,
  },
  {
    id: 3,
    title: "หนังสือเตือน vs หนังสือเลิกจ้าง ต่างกันอย่างไร? นายจ้างต้องรู้",
    excerpt: "ป้องกันการถูกฟ้องเลิกจ้างไม่เป็นธรรม ทำความเข้าใจความแตกต่างของหนังสือเตือนพนักงานและหนังสือเลิกจ้าง พร้อมวิธีร่างให้รัดกุม",
    category: "คดีแพ่งและอาญา",
    date: "15 มี.ค. 2026",
    image: img3,
  },
  {
    id: 5,
    title: "โพสต์ด่าลงโซเชียล โทษหนัก! หมิ่นประมาทด้วยการโฆษณา",
    excerpt: "รู้หรือไม่? การโพสต์ประจาน หรือด่าทอบุคคลอื่นผ่าน Facebook หรือโซเชียลมีเดีย มีความผิดทางอาญา โทษจำคุกสูงสุด 2 ปี และปรับเงินแสน",
    category: "คดีแพ่งและอาญา",
    date: "5 มี.ค. 2026",
    image: img5,
  },

  // หมวด: คดีครอบครัว/มรดก
  {
    id: 4,
    title: "พินัยกรรมมีกี่แบบ? ข้อดี-ข้อเสีย และทำไมถึงควรทำพินัยกรรมฝ่ายเมือง",
    excerpt: "วางแผนส่งต่อมรดกให้รัดกุม ป้องกันลูกหลานทะเลาะกัน ทำความรู้จักพินัยกรรมทั้ง 5 รูปแบบตามกฎหมายไทย และแบบไหนที่ปลอดภัยที่สุด",
    category: "คดีครอบครัว/มรดก",
    date: "10 มี.ค. 2026",
    image: img4,
  },

  // หมวด: กฎหมายธุรกิจ
  {
    id: 6,
    title: "จดทะเบียนบริษัทจำกัด ปี 2026 ต้องใช้ทุนจดทะเบียนเท่าไหร่?",
    excerpt: "หมดคำถามคาใจเรื่องทุนจดทะเบียนบริษัท พร้อมอัปเดตขั้นตอนการจดทะเบียนนิติบุคคลออนไลน์ (e-Registration) ที่เจ้าของธุรกิจควรรู้",
    category: "กฎหมายธุรกิจ",
    date: "28 ก.พ. 2026",
    image: img6,
  },
  {
    id: 7,
    title: "Notary Public คืออะไร? ทำไมเอกสารไปต่างประเทศต้องให้ทนายรับรอง",
    excerpt: "ทำความรู้จักกับบริการรับรองลายมือชื่อและเอกสารโดยทนายความโนตารี (Notarial Services Attorney) ที่จำเป็นอย่างยิ่งสำหรับการทำธุรกรรมข้ามชาติ",
    category: "กฎหมายธุรกิจ",
    date: "20 ก.พ. 2026",
    image: img7,
  },
  {
    id: 8,
    title: "แบรนด์โดนก๊อป! รู้จักวิธีป้องกันด้วยการจดทะเบียนเครื่องหมายการค้า",
    excerpt: "ปกป้องทรัพย์สินทางปัญญาและโลโก้แบรนด์ของคุณจากการถูกละเมิดลิขสิทธิ์ ด้วยการจดทะเบียนเครื่องหมายการค้ากับกรมทรัพย์สินทางปัญญาให้ถูกต้อง",
    category: "กฎหมายธุรกิจ",
    date: "15 ก.พ. 2026",
    image: img8,
  },
  {
    id: 9,
    title: "เปลี่ยนแปลงกรรมการบริษัท หรือย้ายที่ตั้ง ต้องจดทะเบียนภายในกี่วัน?",
    excerpt: "รู้หรือไม่? การเปลี่ยนแปลงข้อมูลสำคัญของนิติบุคคล ต้องรีบแจ้งกรมพัฒนาธุรกิจการค้า (DBD) ภายในกำหนดเวลา เพื่อหลีกเลี่ยงโทษปรับ",
    category: "กฎหมายธุรกิจ",
    date: "10 ก.พ. 2026",
    image: img9,
  },

  // หมวด: สัญญาและ PDPA
  {
    id: 10,
    title: "ทำไมบริษัทถึงต้องมี PDPA Policy? โทษปรับสูงสุดถึง 5 ล้านบาท",
    excerpt: "เจาะลึกความสำคัญของ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) ที่ทุกนิติบุคคลต้องรู้ พร้อมแนวทางการจัดทำเอกสาร Consent Form เบื้องต้น",
    category: "สัญญาและ PDPA",
    date: "5 ก.พ. 2026",
    image: img10,
  },
  {
    id: 11,
    title: "3 ข้อควรระวังก่อนเซ็น 'สัญญาจ้างทำของ' ป้องกันการถูกเอาเปรียบ",
    excerpt: "สัญญาจ้างทำของเป็นสัญญาที่พบข้อพิพาทบ่อยที่สุดในชั้นศาล ทนายความขอแนะนำจุดสังเกตสำคัญในสัญญาเพื่อปิดความเสี่ยงก่อนลงนาม",
    category: "สัญญาและ PDPA",
    date: "28 ม.ค. 2026",
    image: img11,
  },
  {
    id: 12,
    title: "Outsource DPO คืออะไร? ทำไมองค์กรยุคใหม่ถึงนิยมใช้บริการ",
    excerpt: "ลดต้นทุนการจ้างพนักงานประจำ ด้วยบริการเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคลภายนอก (Outsource DPO) ที่เชี่ยวชาญกฎหมาย PDPA โดยตรง",
    category: "สัญญาและ PDPA",
    date: "22 ม.ค. 2026",
    image: img12,
  },
  {
    id: 13,
    title: "ทำไมธุรกิจข้ามชาติควรจัดทำ สัญญา 2 ภาษา (Bilingual Contract)?",
    excerpt: "ป้องกันความเข้าใจคลาดเคลื่อน และอุดช่องโหว่ทางกฎหมายเมื่อต้องดีลธุรกิจกับชาวต่างชาติ ด้วยบริการร่างและแปลสัญญาแบบสองภาษาที่รัดกุม",
    category: "สัญญาและ PDPA",
    date: "15 ม.ค. 2026",
    image: img13,
  },

  // หมวด: วีซ่าและต่างด้าว
  {
    id: 14,
    title: "อัปเดต 2026! ขั้นตอนขอ Work Permit สำหรับชาวต่างชาติในไทย",
    excerpt: "ไขข้อสงสัยสำหรับนายจ้างที่ต้องการจ้างพนักงานชาวต่างชาติ ต้องเตรียมเอกสารอะไรบ้าง และมีเงื่อนไขอัตราส่วนพนักงานไทยต่อต่างชาติอย่างไร",
    category: "วีซ่าและต่างด้าว",
    date: "10 ม.ค. 2026",
    image: img14,
  },
  {
    id: 15,
    title: "วีซ่าครอบครัว (Non-O) ชาวต่างชาติติดตามภรรยา/สามีไทย ทำอย่างไร?",
    excerpt: "รวมเงื่อนไขและขั้นตอนการขอวีซ่า Non-O สำหรับชาวต่างชาติที่จดทะเบียนสมรสกับคนไทย พร้อมรายละเอียดเอกสารและสมุดบัญชีเงินฝากที่ต้องเตรียม",
    category: "วีซ่าและต่างด้าว",
    date: "5 ม.ค. 2026",
    image: img15,
  }
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('ทั้งหมด');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['ทั้งหมด', 'กฎหมายธุรกิจ', 'คดีแพ่งและอาญา', 'คดีครอบครัว/มรดก', 'สัญญาและ PDPA', 'วีซ่าและต่างด้าว'];
  
  const filteredArticles = activeCategory === 'ทั้งหมด' 
    ? mockArticles 
    : mockArticles.filter(article => article.category === activeCategory);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager 
        title="บทความความรู้กฎหมาย | JK LAW Advisor" 
        description="คลังความรู้กฎหมายธุรกิจ คดีแพ่ง คดีอาญา การจดทะเบียนบริษัท วีซ่า และการคุ้มครองข้อมูลส่วนบุคคล (PDPA) โดยทีมทนายความ JK LAW" 
      />

      {/* --- HERO SECTION --- */}
      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-jk-gold/10 border border-jk-gold/20 text-jk-gold-light font-bold text-sm mx-auto mb-6">
            <BookOpen className="w-4 h-4" /> คลังความรู้ทนายความ
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
            บทความ และ <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">ความรู้กฎหมาย</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            อัปเดตข้อกฎหมายใหม่ๆ ตอบข้อสงสัยที่พบบ่อย เพื่อเป็นแนวทางเบื้องต้นในการปกป้องสิทธิและธุรกิจของคุณ
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        
        {/* Search & Filter */}
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 mb-12 flex flex-col xl:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap justify-center xl:justify-start gap-2">
            {categories.map((cat, idx) => (
               <button 
               key={idx}
               onClick={() => setActiveCategory(cat)}
               className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                 activeCategory === cat 
                 ? 'bg-slate-900 text-white shadow-md' 
                 : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
               }`}
             >
               {cat}
             </button>
            ))}
          </div>
          <div className="relative w-full xl:w-72 shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="ค้นหาบทความ..." 
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-jk-gold focus:ring-1 focus:ring-jk-gold transition-all"
            />
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div key={article.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group flex flex-col">
              
              {/* พื้นที่แสดงรูปภาพแบบ Local */}
              <div className="h-52 w-full bg-slate-200 overflow-hidden relative shrink-0 border-b border-slate-100">
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-jk-gold z-10 shadow-sm">
                  {article.category}
                </div>
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-4">
                  <Calendar className="w-4 h-4" /> {article.date}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-jk-gold transition-colors line-clamp-2 leading-snug">
                  <Link to={`/blog/${article.id}`}>{article.title}</Link>
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                  {article.excerpt}
                </p>
                <Link to={`/blog/${article.id}`} className="inline-flex items-center gap-2 font-bold text-slate-900 hover:text-jk-gold transition-colors mt-auto text-sm">
                  อ่านเพิ่มเติม <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}