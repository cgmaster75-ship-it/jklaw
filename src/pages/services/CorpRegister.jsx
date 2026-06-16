import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, PhoneCall, MessageCircle, Building, ShieldCheck, 
  FileText, CheckCircle2, FileArchive, Users, Briefcase, Calculator, Star
} from 'lucide-react';
import SEOManager from '../../components/SEOManager';
// 👇 นำเข้ารูปโปรไฟล์
import profilePhoto from '../../assets/Peeanut.jpeg';

const pricingList = [
  { id: 1, name: "จดทะเบียนบริษัทจำกัด", price: "2,000" },
  { id: 2, name: "จดทะเบียนบริษัทจำกัดและจดทะเบียนภาษีมูลค่าเพิ่มที่สรรพากรพื้นที่", price: "2,590" },
  { id: 3, name: "จดทะเบียนห้างหุ้นส่วนจำกัด", price: "2,000" },
  { id: 4, name: "จดทะเบียนห้างหุ้นส่วนจำกัดและจดทะเบียนภาษีมูลค่าเพิ่มที่สรรพากรพื้นที่", price: "2,590" },
  { id: 5, name: "จดทะเบียนห้างหุ้นส่วนสามัญ ธุรกิจบริการ + ขอเลขประจำตัวผู้เสียภาษีอากร", price: "2,000" },
  { id: 6, name: "จดทะเบียนห้างหุ้นส่วนสามัญ ธุรกิจบริการ + ขอเลขประจำตัวผู้เสียภาษีอากร+จดทะเบียนภาษีมูลค่าเพิ่ม", price: "2,500" },
  { id: 7, name: "จดทะเบียนห้างหุ้นส่วนสามัญธุรกิจซื้อมา-ขายไป+ขอเลขผู้เสียภาษีอากร+จดทะเบียนพาณิชย์", price: "2,480" },
  { id: 8, name: "จดทะเบียนห้างหุ้นส่วนสามัญธุรกิจซื้อมา-ขายไป+ขอเลขผู้เสียภาษีอากร+จดทะเบียนพาณิชย์+จดทะเบียนเข้าระบบภาษีมูลค่าเพิ่ม", price: "2,680" },
  { id: 9, name: "จดทะเบียนพาณิชย์ (ร้านค้า)", price: "2,000" },
  { id: 10, name: "จดทะเบียนพาณิชย์อิเล็กทรอนิกส์ (ธุรกิจออนไลน์)", price: "2,000" },
  { id: 11, name: "จดทะเบียนพาณิชย์ (ร้านค้า) +จดทะเบียนเข้าระบบภาษีมูลค่าเพิ่ม", price: "2,500" },
  { id: 12, name: "จดทะเบียนย้ายที่ตั้งสำนักงานในพื้นที่เดียวกัน (ที่กระทรวงพาณิชย์+สรรพากร)", price: "2,500" },
  { id: 13, name: "จดทะเบียนย้ายที่ตั้งสำนักงานต่างพื้นที่ (ที่กระทรวงพาณิชย์+สรรพากร)", price: "2,500" },
  { id: 14, name: "จดทะเบียนเพิ่ม/ลดสาขา ที่กระทรวงพาณิชย์", price: "2,000" },
  { id: 15, name: "จดทะเบียนเพิ่ม/ลดสาขา ที่กระทรวงพาณิชย์+สรรพากร+ดำเนินการเรื่องยื่นภาษีมูลค่าเพิ่มรวมกัน", price: "2,980" },
  { id: 16, name: "จดทะเบียนเปลี่ยนแปลงกรรมการเข้า- ออก", price: "2,500" },
  { id: 17, name: "จดทะเบียนแก้ไขอำนาจกรรมการ", price: "2,500" },
  { id: 18, name: "จดทะเบียนเพิ่มทุนบริษัท + เปลี่ยนแปลงบัญชีรายชื่อผู้ถือหุ้น (บอจ.5)", price: "2,500" },
  { id: 19, name: "จดทะเบียนลดทุนบริษัท", price: "2,500" },
  { id: 20, name: "จดทะเบียนเพิ่มทุน / ลดทุน ห้างหุ้นส่วน", price: "2,500" },
  { id: 21, name: "จดทะเบียนแก้ไขชื่อนิติบุคคลและตราประทับ", price: "2,500" },
  { id: 22, name: "จดทะเบียนแก้ไขตราประทับ", price: "2,000" },
  { id: 23, name: "จดทะเบียนแก้ไขบัญชีรายชื่อผู้ถือหุ้น (บอจ.5)", price: "2,000" },
  { id: 24, name: "จดทะเบียนแก้ไข เพิ่มเติม วัตถุประสงค์ ที่กระทรวงพาณิชย์ + สรรพากร", price: "2,500" },
  { id: 25, name: "จดทะเบียนภาษีมูลค่าเพิ่ม", price: "2,500" },
  { id: 26, name: "ขอมีบัตรประจำตัวผู้เสียภาษีอากร ของชาวต่างชาติ", price: "1,000" },
  { id: 27, name: "จดทะเบียนแก้ไขข้อบังคับ", price: "2,000" },
  { id: 28, name: "จดทะเบียนแก้ไขที่ตั้งตามทะเบียนราษฎร์", price: "1,000" },
  { id: 29, name: "จดทะเบียนภาษีธุรกิจเฉพาะ", price: "2,500" },
  { id: 30, name: "จดทะเบียนแปรสภาพห้างหุ้นส่วนจำกัดเป็นบริษัทจำกัด", price: "6,900" },
  { id: 31, name: "จดทะเบียนเลิกกิจการ / บริษัท / ห้างหุ้นส่วน พร้อมชำระบัญชี (กรณีไม่เข้าระบบภาษีมูลค่าเพิ่ม)", price: "5,500" },
  { id: 32, name: "จดทะเบียนเลิกกิจการ / บริษัท / ห้างหุ้นส่วน พร้อมชำระบัญชี (กรณีเข้าระบบภาษีมูลค่าเพิ่ม)", price: "6,900" },
  { id: 33, name: "ขึ้นทะเบียนประกันสังคมนายจ้าง", price: "2,500" },
  { id: 34, name: "คัดหนังสือรับรองและเอกสารอื่น ๆ ครั้งละ", price: "750" },
  { id: 35, name: "ขอใบอนุญาตประกอบธุรกิจนำเที่ยว", price: "2,000" },
  { id: 36, name: "ขอใบอนุญาตจำหน่ายสุรา บุหรี่", price: "2,000" },
  { id: 37, name: "ลงทะเบียนผู้นำเข้าส่งออก (Paperless)", price: "2,000" }
];

export default function CorpRegister() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#faf9f8] min-h-screen pb-24">
      <SEOManager title="รับจดทะเบียนบริษัท นิติบุคคล ห้างหุ้นส่วน เริ่มต้น 2,000.-" description="บริการรับจดทะเบียนนิติบุคคล บริษัทจำกัด ห้างหุ้นส่วน จดVAT เลิกกิจการ" />
      <div className="bg-slate-900 pt-32 pb-24 border-b-8 border-jk-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-jk-gold via-slate-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex text-sm text-slate-400 mb-6 font-medium">
            <Link to="/" className="hover:text-jk-gold transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <Link to="/services" className="hover:text-jk-gold transition-colors">บริการของเรา</Link>
            <ChevronRight className="w-4 h-4 mx-2 mt-0.5" />
            <span className="text-jk-gold">จดทะเบียนนิติบุคคล</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-jk-gold/20 flex items-center justify-center">
              <Building className="w-6 h-6 text-jk-gold-light" />
            </div>
            <h2 className="text-jk-gold-light font-bold tracking-wide">นิติกรรม & จดทะเบียน</h2>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mb-6">
            บริการรับจดทะเบียน <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-jk-gold-light to-jk-gold">นิติบุคคลแบบครบวงจร</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            การติดต่อกับหน่วยงานราชการต่างๆ มักมีขั้นตอนที่ยุ่งยาก ซับซ้อน และต้องใช้เวลา ให้ทีมงานมืออาชีพของเราช่วยดูแลท่านแทน ประหยัดเงิน ประหยัดเวลา ถูกต้องตามกฎหมาย 100%
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Briefcase className="w-7 h-7 text-jk-gold" /> รายละเอียดการให้บริการ
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "รับจดทะเบียนบริษัท", "รับจดทะเบียนห้างหุ้นส่วน", 
                  "รับจดทะเบียนพาณิชย์ / การค้า", "รับจดทะเบียนมูลนิธิ / สมาคม", 
                  "รับขึ้นทะเบียนประกันสังคม", "ขอมีเลขประจำตัวผู้เสียภาษีอากร", 
                  "รับจดภาษีมูลค่าเพิ่ม (VAT)", "จดทะเบียนเลิกกิจการ และชำระบัญชี"
                ].map((service, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-jk-gold shrink-0 mt-0.5" />
                    <span className="font-bold text-slate-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-lg text-white">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Star className="w-7 h-7 text-jk-gold" /> จดทะเบียนนิติบุคคล กับเราดีอย่างไร?
              </h3>
              <p className="text-slate-300 mb-6">ไม่ต้องเสียเวลาลองผิดลองถูก เราให้บริการลูกค้าจำนวนมากต่อปี ด้วยทีมงานมืออาชีพ!</p>
              <ul className="space-y-4 text-slate-200">
                <li className="flex items-start gap-3"><span className="text-jk-gold font-bold text-lg">✓</span> บริการรวดเร็ว ประหยัดเงิน และประหยัดเวลาของคุณ</li>
                <li className="flex items-start gap-3"><span className="text-jk-gold font-bold text-lg">✓</span> ข้อมูลถูกต้องเป็นไปตามข้อกำหนดของหน่วยงานราชการทุกประการ</li>
                <li className="flex items-start gap-3"><span className="text-jk-gold font-bold text-lg">✓</span> ลดระยะเวลาและขั้นตอนการเตรียมเอกสารที่ยุ่งยากซับซ้อน</li>
                <li className="flex items-start gap-3"><span className="text-jk-gold font-bold text-lg">✓</span> มีผู้เชี่ยวชาญชำนาญเฉพาะด้านคอยให้คำปรึกษาตลอดการทำงาน</li>
              </ul>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <FileArchive className="w-7 h-7 text-jk-gold" /> เอกสารที่ต้องใช้ในการจดทะเบียน
              </h3>
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                    <Building className="w-5 h-5 text-slate-800" />
                    <h4 className="font-bold text-slate-800 text-lg">การจดทะเบียนบริษัทจำกัด</h4>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-600 pl-2">
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ชื่อบริษัท ไทย/อังกฤษ ที่ต้องการ (และชื่อสำรองรวม 3 ชื่อ)</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> สำเนาบัตรประชาชนผู้เริ่มก่อการ (อย่างน้อย 2-3 ท่าน ตามกม.ใหม่ขั้นต่ำ 2 ท่าน) พร้อมเบอร์โทร</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> สำเนาทะเบียนบ้านที่ตั้งสำนักงาน พร้อมรหัสประจำบ้าน เบอร์โทร และอีเมล</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> แผนที่ตั้งบริษัท</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> วัตถุประสงค์ของบริษัทที่จะประกอบกิจการค้า</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> สัดส่วนผู้ถือหุ้นแต่ละท่าน และ กรรมการผู้มีอำนาจลงนาม</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ทุนจดทะเบียน (มูลค่าหุ้นจะต้องไม่ต่ำกว่า 5 บาท)</li>
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                    <Users className="w-5 h-5 text-slate-800" />
                    <h4 className="font-bold text-slate-800 text-lg">การจดทะเบียนห้างหุ้นส่วน</h4>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-600 pl-2">
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ชื่อห้างหุ้นส่วน ไทย/อังกฤษ ที่ต้องการ (และชื่อสำรองรวม 3 ชื่อ)</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> สำเนาบัตรประชาชนผู้เริ่มก่อการ (อย่างน้อย 2 ท่าน) พร้อมเบอร์โทร</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> ระบุหุ้นส่วนที่จำกัดความรับผิด กับหุ้นส่วนไม่จำกัดความรับผิด</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> สำเนาทะเบียนบ้านที่ตั้งสำนักงาน พร้อมรหัสประจำบ้าน เบอร์โทร และอีเมล</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> แผนที่ตั้งห้างหุ้นส่วน และ วัตถุประสงค์ของห้างหุ้นส่วน</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> สัดส่วนจำนวนเงินที่ลงของแต่ละท่าน</li>
                    <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-jk-gold mt-1.5 shrink-0"></div> หุ้นส่วนผู้จัดการที่มีอำนาจลงนาม (ต้องเป็นหุ้นส่วนที่ "ไม่จำกัดความรับผิดชอบ" เท่านั้น)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-3">
                <Calculator className="w-7 h-7 text-jk-gold" /> อัตราค่าบริการ (รวมค่าธรรมเนียมรัฐบาลแล้ว)
              </h3>
              <p className="text-sm text-slate-500 mb-8 bg-amber-50 text-amber-700 p-3 rounded-lg border border-amber-100 inline-block">
                * ราคาค่าบริการด้านล่างนี้ <strong>รวมค่าธรรมเนียมของรัฐบาลแล้ว</strong> และไม่มีข้อผูกมัดใดๆ เพิ่มเติม
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="py-4 px-4 text-center font-bold w-16">ลำดับ</th>
                      <th className="py-4 px-4 font-bold">รายละเอียดงานบริการ</th>
                      <th className="py-4 px-4 text-right font-bold w-32">ค่าบริการ (บาท)</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm text-slate-700">
                    {pricingList.map((item) => (
                      <tr key={item.id} className="border-b border-slate-100 even:bg-slate-50 hover:bg-jk-gold/5 transition-colors">
                        <td className="py-3 px-4 text-center text-slate-400">{item.id}</td>
                        <td className="py-3 px-4 font-medium">{item.name}</td>
                        <td className="py-3 px-4 text-right font-bold text-jk-gold-dark">{item.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* --- SIDEBAR CTA --- */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-jk-gold/20 to-transparent rounded-bl-full -z-0"></div>
                
                {/* 👇 ใช้รูปโปรไฟล์ที่ Import มา 👇 */}
                <img src={profilePhoto} alt="กรกนก เจียรสวัสดิ์วัฒนา" className="w-16 h-16 rounded-full border-2 border-jk-gold object-cover mb-4 relative z-10 bg-white" />
                
                <h3 className="text-xl font-bold text-white mb-1 relative z-10">Kornkanok J.</h3>
                <p className="text-jk-gold text-sm font-medium mb-4 relative z-10">Legal Consultant Expert</p>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 text-white text-xs rounded-full mb-6 relative z-10">
                  <ShieldCheck className="w-3 h-3 text-jk-gold" /> รับ outsource ตำแหน่ง DPO
                </div>

                <p className="text-slate-400 text-sm mb-6 relative z-10">
                  สอบถามค่าใช้จ่าย ปรึกษาขั้นตอนการเตรียมเอกสาร โทรหาเราได้ทันที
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
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}