import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';

// --- Import Components ---
import Layout from './components/Layout';

// --- Import Pages (หน้าหลัก) ---
import Home from './pages/Home';
import Profile from './pages/Profile';
import Contact from './pages/Contact';

// --- Import Blog Pages (หน้าบทความ) ---
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

// --- Import Services Pages (หน้าบริการที่แยกไฟล์เฉพาะ) ---
import ServicesHub from './pages/services/ServicesHub';
import CorpRegister from './pages/services/CorpRegister'; 
import Trademark from './pages/services/Trademark';
import CorpChange from './pages/services/CorpChange';
import WorkPermit from './pages/services/WorkPermit'; 
import VisaService from './pages/services/VisaService'; 
import NotaryPublic from './pages/services/NotaryPublic';
import TranslationService from './pages/services/TranslationService';
import ProbateCase from './pages/services/ProbateCase';
import FamilyLaw from './pages/services/FamilyLaw';
import GeneralLitigation from './pages/services/GeneralLitigation';
import PdpaService from './pages/services/PdpaService';
import ContractService from './pages/services/ContractService';

// --- Import Dynamic Service Page ---
import ServiceDetail from './pages/services/ServiceDetail'; 

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
          {/* --- หน้าหลัก --- */}
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* --- หน้าบทความกฎหมาย --- */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          
          {/* --- หมวดบริการรวม (Services Hub) --- */}
          <Route path="/services" element={<ServicesHub />} />
          
          {/* 👇 🟢 กลุ่มหน้าบริการที่สร้างไฟล์แยกเฉพาะ 👇 */}
          
          {/* 1. หมวดนิติกรรม & จดทะเบียน */}
          <Route path="/services/corporate/corp-register" element={<CorpRegister />} />
          <Route path="/services/corporate/trademark" element={<Trademark />} />
          <Route path="/services/corporate/corp-change" element={<CorpChange />} />
          
          {/* 2. หมวด VISA & Work Permit */}
          <Route path="/services/visa/work-permit" element={<WorkPermit />} />
          <Route path="/services/visa/visa-service" element={<VisaService />} />
          
          {/* 3. หมวดคดีความ */}
          <Route path="/services/litigation/probate" element={<ProbateCase />} />
          <Route path="/services/litigation/family" element={<FamilyLaw />} />
          <Route path="/services/litigation/civil" element={<GeneralLitigation />} />
          <Route path="/services/litigation/criminal" element={<GeneralLitigation />} />
          
          {/* 4. หมวด PDPA */}
          <Route path="/services/pdpa/pdpa-consult" element={<PdpaService />} />
          <Route path="/services/pdpa/dpo-outsource" element={<PdpaService />} />
          
          {/* 5. หมวดสัญญาทุกประเภท */}
          <Route path="/services/contracts/draft-contract" element={<ContractService />} />
          <Route path="/services/contracts/translate-contract" element={<TranslationService />} />
          <Route path="/services/contracts/make-contract" element={<ContractService />} />
          
          {/* 6. หมวด Notary Public */}
          <Route path="/services/notary/certify-doc" element={<NotaryPublic />} />
          <Route path="/services/notary/notary-attorney" element={<NotaryPublic />} />
          
          {/* 👇 🟡 กลุ่มหน้าบริการแบบ Dynamic (รองรับหน้าที่เหลือ) 👇 */}
          <Route path="/services/:category" element={<ServiceDetail />} />
          <Route path="/services/:category/:subpage" element={<ServiceDetail />} />
          
          {/* --- หน้า 404 (กรณีไม่พบหน้าเว็บ) --- */}
          <Route path="*" element={
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center bg-[#faf9f8] px-4">
              <h1 className="text-7xl font-extrabold text-jk-gold mb-4 tracking-tighter">404</h1>
              <p className="text-2xl font-bold text-slate-900 mb-2">ไม่พบหน้าที่คุณต้องการ</p>
              <p className="text-slate-500 mb-8">URL นี้อาจถูกย้าย หรือไม่มีอยู่จริงในระบบครับ</p>
              <button onClick={() => window.history.back()} className="px-8 py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 hover:shadow-lg transition-all duration-300">
                ย้อนกลับ
              </button>
            </div>
          } />
        </Routes>
      </Layout>
    </BrowserRouter>
    </LanguageProvider>
  );
}