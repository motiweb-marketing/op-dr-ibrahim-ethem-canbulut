/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Languages, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle, 
  Award, 
  FileText, 
  MessageCircle, 
  ChevronRight, 
  Send, 
  ArrowRight, 
  Users, 
  ShieldCheck, 
  Activity, 
  HeartHandshake, 
  Globe, 
  ExternalLink,
  Copy,
  Sparkles,
  Info,
  X,
  Smartphone,
  BookOpen
} from 'lucide-react';
import { Language, LANGUAGES, translations, SectionContent } from './data';

import backdropImage from './assets/images/clinical_backdrop_1781002716535.png';
import surgeonImage from './assets/images/surgeon_portrait_1781002734527.png';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('tr');
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('oncology');
  
  // Interactive WhatsApp states
  const [showWhatsAppChat, setShowWhatsAppChat] = useState<boolean>(false);
  const [chatInput, setChatInput] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'agent'; text: string; time: string }[]>([]);
  const [isAgentTyping, setIsAgentTyping] = useState<boolean>(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'oncology',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  
  // Copy state for SEO/Marketer translation helpers
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [showMarketerPanel, setShowMarketerPanel] = useState<boolean>(false);

  const t = translations[currentLang];
  const isRtl = currentLang === 'ar';

  // Initialize chat when opened
  useEffect(() => {
    if (showWhatsAppChat && chatMessages.length === 0) {
      setIsAgentTyping(true);
      const timer = setTimeout(() => {
        setChatMessages([
          {
            sender: 'agent',
            text: translations[currentLang].whatsapp.welcomeMsg,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
        setIsAgentTyping(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showWhatsAppChat, currentLang]);

  // Handle language change from anywhere
  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
    setShowSplash(false);
    // Clear chat messages to re-initialize in new language if they reopen
    setChatMessages([]);
  };

  // Simulated appointment form submission
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert(currentLang === 'tr' ? 'Lütfen en azından adınızı ve telefon numaranızı girin.' : 'Please enter your name and phone number.');
      return;
    }
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 1500);
  };

  // Handles simulated quick WhatsApp answers
  const handleSendWhatsAppMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, time: currentTime }]);
    setChatInput('');
    setIsAgentTyping(true);

    // Dynamic, medical translation coordinator automatic reply
    setTimeout(() => {
      let replyText = '';
      if (currentLang === 'tr') {
        replyText = `Talebiniz kaydedilmiştir. Op. Dr. İbrahim Ethem Canbulut klinikleri adına sizinle randevu, kolposkopi planlaması ya da uluslararası sağlık turizmi rehberliği hakkında görüşmek üzere en kısa sürede bu telefondan iletişime geçeceğiz.`;
      } else if (currentLang === 'ar') {
        replyText = `تم تسجيل استفساركِ بنجاح. سيتواصل معكِ مسؤول السياحة العلاجية ومنسق مواعيد الأخصائي د. إبراهيم جان بولوت عبر هذا الرقم لتقديم الاستشارة الطبية وترتيب خطتكم قريباً جداً.`;
      } else if (currentLang === 'de') {
        replyText = `Ihre Anfrage wurde erfolgreich erfasst. Ein deutschsprachiger Koordinator aus dem Team von Dr. Canbulut wird sich in Kürze mit Ihnen in Verbindung setzen, um Ihren Termin oder Ihre Beratungsplanung in Istanbul zu besprechen.`;
      } else {
        replyText = `Ваше обращение принято. Координатор международного отдела доктора Джанбулута свяжется с вами по этому номеру в ближайшее время для обсуждения лечения, стоимости и организации поездки в Стамбул.`;
      }

      setChatMessages(prev => [...prev, { sender: 'agent', text: replyText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      setIsAgentTyping(false);
    }, 1800);
  };

  // Copy Markdown Copywriter Layout for Google Sites / Web Designers
  const copyCopywriterMarkdown = () => {
    const textToCopy = `
# Op. Dr. İbrahim Ethem Canbulut - Web Sitesi İçerik Taslağı (${currentLang.toUpperCase()})

## 1. Hero / Karşılama Bölümü
**Başlık:** ${translations[currentLang].hero.title}
**Alt Başlık:** ${translations[currentLang].hero.subtitle}
**Buton:** ${translations[currentLang].hero.cta}

## 2. Hakkımda (Biyografi)
**Ana Başlık:** ${translations[currentLang].about.title}
**Alt Başlık:** ${translations[currentLang].about.subtitle}
**Biyografi Metni:** ${translations[currentLang].about.bio}
**Sertifikalar & Komiteler:**
${translations[currentLang].about.expertisePoints.map(point => `- ${point}`).join('\n')}

## 3. Hizmetler & Uzmanlık Alanları
${translations[currentLang].services.items.map(item => `
### ${item.title}
*Açıklama:* ${item.desc}
*Alt Detaylar & Tedaviler:*
${item.details.map(d => `  - ${d}`).join('\n')}
`).join('\n')}

## 4. Neden Dr. İbrahim Ethem Canbulut?
${translations[currentLang].whyUs.items.map((item, idx) => `
### Madde ${idx + 1}: ${item.title}
*Açıklama:* ${item.desc}
`).join('\n')}

## 5. Sağlık Turizmi (Uluslararası Hastalar)
**Açıklama:** ${translations[currentLang].international.desc}
- ${translations[currentLang].international.bullet1}
- ${translations[currentLang].international.bullet2}
- ${translations[currentLang].international.bullet3}

## 6. Klinik Bilgileri & İletişim
**Adres:** ${translations[currentLang].contact.addressDetails}
**Telefon:** ${translations[currentLang].contact.phoneNum}
**E-posta:** ${translations[currentLang].contact.emailAddress}
**Çalışma Saatleri:** ${translations[currentLang].contact.workingHoursDetails}
`;

    navigator.clipboard.writeText(textToCopy);
    setCopiedText(currentLang);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-doctor-gold/30 selection:text-doctor-navy text-slate-800 ${isRtl ? 'rtl' : 'ltr'}`}>
      
      {/* 4-Language Welcome Overlay portal (As requested: Section 2 - Welcome selection page) */}
      <AnimatePresence>
        {showSplash && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-doctor-navy-dark z-50 flex flex-col justify-center items-center px-4 overflow-y-auto py-10"
            id="language-portal"
          >
            {/* Backdrop mesh pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,41,126,0.15),transparent)] pointer-events-none" />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="max-w-3xl w-full bg-slate-900/90 border border-doctor-gold/20 rounded-3xl p-8 md:p-12 text-center shadow-2xl backdrop-blur-md relative overflow-hidden"
            >
              {/* Corner Gold Linings */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-doctor-gold/40 rounded-tl-3xl" />
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-doctor-gold/40 rounded-tr-3xl" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-doctor-gold/40 rounded-bl-3xl" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-doctor-gold/40 rounded-br-3xl" />

              {/* Logo / Caduceus Icon representation */}
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-doctor-gold/20 to-slate-800 text-doctor-gold flex items-center justify-center rounded-full border border-doctor-gold/40 mb-6 shadow-inner">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>

              <h1 className="font-serif text-3xl md:text-4xl text-white font-medium mb-3 tracking-wide">
                Op. Dr. İbrahim Ethem Canbulut
              </h1>
              <p className="text-doctor-gold text-lg md:text-xl font-light tracking-wider mb-8 max-w-xl mx-auto border-b border-doctor-gold/10 pb-4">
                Kadın Hastalıkları, Doğum ve Jinekolojik Onkoloji Uzmanı
              </p>

              <p className="text-slate-400 text-sm md:text-base mb-8 max-w-md mx-auto">
                Lütfen web sitesi içeriğini görüntülemek istediğiniz dili seçiniz.<br />
                <span className="text-xs text-slate-500 font-mono">Please select a language to view the professional medical copy.</span>
              </p>

              {/* Languages Selection list */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {LANGUAGES.map((lang) => (
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    key={lang.id}
                    onClick={() => handleLanguageChange(lang.id)}
                    className="flex flex-col items-center justify-center p-5 bg-slate-800/60 border border-slate-700/50 rounded-2xl hover:border-doctor-gold hover:bg-doctor-navy/40 transition-all duration-300 group cursor-pointer"
                  >
                    <span className="text-4xl mb-3 shadow-lg filter saturate-100 group-hover:scale-110 transition-transform duration-300">
                      {lang.flag}
                    </span>
                    <span className="font-medium text-white group-hover:text-doctor-gold transition-colors duration-200">
                      {lang.nativeName}
                    </span>
                    <span className="text-xs text-slate-400 font-mono mt-1">
                      {lang.defaultPath}
                    </span>
                  </motion.button>
                ))}
              </div>

              <div className="text-slate-500 font-mono text-xs flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-doctor-gold" />
                <span>ESGO & TJOD Standartlarında Akademik Sağlık Portalı</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulator bar showing the live route mappings as requested in Section 2 (tr/anasayfa, ar/home, etc) */}
      <div className="bg-slate-950 text-slate-300 text-xs px-4 py-2 border-b border-slate-800 flex flex-wrap md:flex-nowrap items-center justify-between gap-2 z-40 relative">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 font-semibold font-mono border border-teal-500/20">
            SIMÜLATÖR
          </span>
          <span className="text-slate-400 hidden sm:inline">Google Sites & SEO Çoklu Dil Yapısı:</span>
          <span className="font-mono bg-slate-900 border border-slate-800 px-3 py-1 rounded text-doctor-gold select-all flex items-center gap-1.5 font-semibold">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>https://dribrahem.com</span>
            <span className="text-sky-400">{LANGUAGES.find(l => l.id === currentLang)?.defaultPath}</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowSplash(true)}
            className="text-slate-300 hover:text-white flex items-center gap-1 hover:underline transition-all bg-slate-900 px-2 py-1 rounded border border-slate-800 cursor-pointer"
          >
            <Languages className="w-3 h-3 text-doctor-gold" />
            <span>Dil Giriş Ekranı</span>
          </button>
          <button 
            onClick={() => setShowMarketerPanel(!showMarketerPanel)}
            className="text-doctor-gold hover:text-white flex items-center gap-1 font-mono hover:scale-105 transition-all bg-doctor-gold/10 px-2 py-1 rounded border border-doctor-gold/20 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{showMarketerPanel ? "Kapat" : "SEO & Metinleri Al"}</span>
          </button>
        </div>
      </div>

      {/* Top Bar / Language Switcher & Contact info inline as in Geometric Balance theme */}
      <div className="bg-doctor-navy text-white px-4 sm:px-8 py-2.5 flex justify-between items-center text-[10px] sm:text-xs tracking-widest z-35 relative">
        <div className="flex gap-4 sm:gap-6 uppercase font-medium">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              onClick={() => handleLanguageChange(lang.id)}
              className={`cursor-pointer transition-colors pb-0.5 hover:text-white ${
                currentLang === lang.id 
                  ? 'border-b border-doctor-gold text-doctor-gold font-bold' 
                  : 'opacity-75 hover:opacity-100 text-slate-300'
              }`}
            >
              <span>{lang.nativeName}</span>
            </button>
          ))}
        </div>
        <div className="hidden sm:flex gap-4 items-center">
          <span className="flex items-center gap-1 opacity-85 hover:opacity-100 transition-opacity">
            <Mail className="w-3.5 h-3.5 text-doctor-gold" /> 
            <span>info@dreibrahimcanbulut.com</span>
          </span>
          <button
            onClick={() => {
              setShowWhatsAppChat(true);
              setChatMessages([]);
            }}
            className="bg-[#25D366] px-2 py-0.5 rounded text-white font-bold flex items-center gap-1 cursor-pointer transition-transform hover:scale-103"
          >
            <span>WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Main Luxury Header Navbar */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md shadow-sm z-30 transition-all border-b border-slate-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end pb-2">
            
            {/* Logo / Brand */}
            <div className="flex flex-col">
              <a href="#hero" className="flex flex-col group">
                <h1 className="text-xl md:text-3.5xl font-light tracking-tight text-doctor-navy group-hover:text-doctor-gold transition-colors duration-300">
                  Op. Dr. <span className="font-bold">İbrahim Ethem Canbulut</span>
                </h1>
                <p className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold mt-1">
                  {currentLang === 'tr' && 'Kadın Hastalıkları, Doğum ve Jinekolojik Onkoloji Cerrahisi Uzmanı'}
                  {currentLang === 'ar' && 'أخصائي أمراض النساء والولادة وجراحة أورام النساء'}
                  {currentLang === 'de' && 'Facharzt für Gynäkologie, Geburtshilfe und Gynäkologische Onkologie'}
                  {currentLang === 'ru' && 'Акушер-гинеколог и специалист по онкогинекологии'}
                </p>
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-8 text-xs md:text-sm font-medium uppercase tracking-wider">
              <a href="#about" className="hover:text-doctor-gold text-doctor-navy transition-colors">
                {t.navigation.about}
              </a>
              <a href="#services" className="hover:text-doctor-gold text-doctor-navy transition-colors">
                {t.navigation.services}
              </a>
              <a href="#whyUs" className="hover:text-doctor-gold text-doctor-navy transition-colors">
                {t.navigation.whyUs}
              </a>
              <a href="#contact" className="hover:text-doctor-gold text-doctor-navy transition-colors font-bold border-b border-transparent hover:border-doctor-gold pb-0.5">
                {t.navigation.contact}
              </a>
            </nav>

            {/* Actions: Flag Switcher Mini buttons & Quick appointment */}
            <div className="flex items-center gap-3">
              
              {/* Flag Switcher Mini buttons */}
              <div className="bg-slate-100 p-0.5 rounded-lg flex items-center gap-0.5 text-xs border border-slate-200">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => handleLanguageChange(lang.id)}
                    className={`px-1.5 py-0.5 rounded transition-all text-xs filter cursor-pointer ${
                      currentLang === lang.id 
                        ? 'bg-doctor-navy text-white shadow-sm saturate-100 scale-102' 
                        : 'text-slate-500 hover:bg-slate-200 saturate-50 hover:saturate-100'
                    }`}
                    title={lang.nativeName}
                  >
                    <span>{lang.flag}</span>
                  </button>
                ))}
              </div>

              {/* Appointment Call to Action header button */}
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-doctor-navy hover:bg-doctor-gold text-white hover:text-doctor-navy font-bold tracking-widest uppercase text-[10px] transition-all duration-300"
              >
                <Calendar className="w-3 h-3" />
                <span>{t.hero.cta}</span>
              </a>

            </div>
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <main className="flex-grow">
        
        {/* Dynamic Marketing SEO Text Tool Overlay (Conditional presentation helper) */}
        <AnimatePresence>
          {showMarketerPanel && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-slate-900 border-b border-doctor-gold/20 text-white py-8 px-4"
              id="marketing-panel"
            >
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 justify-between items-start">
                <div className="max-w-2xl">
                  <h3 className="font-serif text-xl text-doctor-gold font-semibold flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-doctor-gold" />
                    <span>Çok Dilli Profesyonel SEO ve İçerik Yönetim Aracı</span>
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Aşağıdaki metinler, web sitenizin ve Google Sites yapınızın SEO kriterlerine tam uyumlu; 
                    <strong> Jinekolojik Onkoloji, Kadın Doğum Uzmanı, Kanser Cerrahisi</strong> gibi hayati kelimeleri Türkçe, Arapça, Almanca ve Rusça olarak doğal şekliyle barındıran akademik içeriktir. 
                    Medikal pazarlamacılar veya doktor asistanı bu veriyi doğrudan Google Sites paneline veya her dildeki özel alt klasörlere kopyalayabilir.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button 
                    onClick={copyCopywriterMarkdown}
                    className="bg-doctor-gold hover:bg-doctor-gold-dark text-slate-950 font-bold px-4 py-2 text-xs rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-md group"
                  >
                    <Copy className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>{copiedText === currentLang ? "Kopyalandı!" : "Markdown Olarak Kopyala"}</span>
                  </button>
                  <button 
                    onClick={() => setShowMarketerPanel(false)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white px-3 py-2 text-xs rounded-xl border border-slate-700 transition"
                  >
                    Kapat
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Section */}
        <section id="hero" className="relative bg-slate-900 text-white overflow-hidden py-16 md:py-28">
          {/* Backdrop Image Overlay with Blur & Blue Opacity */}
          <div className="absolute inset-0 z-0">
            <img 
              src={backdropImage} 
              alt="Clinical Backdrop" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-30 scale-105 filter blur-[2px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-doctor-navy-dark via-doctor-navy-dark/95 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}>
              
              {/* Text Area */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                
                {/* Accent Tag */}
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-doctor-gold/20 text-doctor-gold text-xs font-bold uppercase tracking-[0.2em] mb-6">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  {currentLang === 'tr' && 'Jinekolojik Onkoloji & Kanser Cerrahisi'}
                  {currentLang === 'ar' && 'جراحة أورام النساء التخصصية'}
                  {currentLang === 'de' && 'Gynäkologische Onkologie & Frauenheilkunde'}
                  {currentLang === 'ru' && 'Онкогинекология и Хирургия'}
                </span>

                {currentLang === 'tr' ? (
                  <h2 className="text-4xl md:text-5xl font-light leading-tight mb-6 text-white tracking-tight">
                    Onkolojik Cerrahide <br/> 
                    <span className="text-doctor-gold italic font-serif font-semibold">Yüksek Hassasiyet,</span> <br/> 
                    Güvenli Gelecek.
                  </h2>
                ) : currentLang === 'ar' ? (
                  <h2 className="text-4xl md:text-5xl font-light leading-tight mb-6 text-white tracking-tight">
                    جراحة أورام دقيقة <br/> 
                    <span className="text-doctor-gold italic font-serif font-semibold">بأعلى معايير الأمان</span> <br/> 
                    لمستقبل صحي ومستقر.
                  </h2>
                ) : currentLang === 'de' ? (
                  <h2 className="text-4xl md:text-5xl font-light leading-tight mb-6 text-white tracking-tight">
                    Onkologische Chirurgie <br/> 
                    <span className="text-doctor-gold italic font-serif font-semibold">mit höchster Präzision,</span> <br/> 
                    sichere Zukunft.
                  </h2>
                ) : (
                  <h2 className="text-4xl md:text-5xl font-light leading-tight mb-6 text-white tracking-tight">
                    Онкологическая хирургия <br/> 
                    <span className="text-doctor-gold italic font-serif font-semibold">высокой точности —</span> <br/> 
                    безопасное будущее.
                  </h2>
                )}

                <p className="text-slate-350 text-sm md:text-base leading-relaxed mb-8 max-w-lg font-light">
                  {t.hero.subtitle}
                </p>

                {/* Info Note on Early Detection */}
                <div className="bg-slate-900/60 border-l-4 border-doctor-gold p-4 mb-8 max-w-lg text-xs text-slate-300 flex gap-3 items-start">
                  <Info className="w-4 h-4 text-doctor-gold shrink-0 mt-0.5" />
                  <span>{t.hero.alertText}</span>
                </div>

                <div className="flex flex-wrap gap-4 items-stretch mb-10">
                  <a
                    href="#contact"
                    className="bg-doctor-navy text-white px-10 py-4 font-bold tracking-widest uppercase text-xs hover:bg-[#283593] transition-colors flex items-center justify-center border border-transparent shadow-sm"
                  >
                    {t.hero.cta} / احجز موعدًا
                  </a>
                  <div className="border border-slate-700 px-6 py-3.5 flex flex-col justify-center bg-slate-900/40">
                    <span className="text-[10px] uppercase font-bold text-slate-400">
                      {currentLang === 'tr' ? 'Acil Danışma' : currentLang === 'ar' ? 'الاستشارة العاجلة' : currentLang === 'de' ? 'Notfallberatung' : 'Экстренная консультация'}
                    </span>
                    <span className="text-base sm:text-lg font-bold text-white tracking-wide">
                      {t.contact.phoneNum}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-800 w-full">
                  <div>
                    <span className="block text-2xl font-bold text-white">{t.about.experienceValue}</span>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">{t.about.experienceTitle}</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-white">{t.about.operationsValue}</span>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">{t.about.operationsTitle}</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-white">ESGO</span>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400">
                      {currentLang === 'tr' ? 'Avrupa Sertifikalı' : currentLang === 'ar' ? 'معتمد أوروبياً' : currentLang === 'de' ? 'Europaweit Zertifiziert' : 'Евро Сертификат'}
                    </span>
                  </div>
                </div>

              </div>

              {/* Visual Doctor Image & Accreditation Shield Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative">
                  
                  {/* Outer glowing halo */}
                  <div className="absolute -inset-1 bg-gradient-to-tr from-doctor-gold to-doctor-navy opacity-30 blur-xl animate-pulse" />
                  
                  {/* Doctor Portrait Card */}
                  <div className="relative bg-slate-950 border border-slate-800 p-5 shadow-2xl max-w-sm overflow-hidden group">
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-5 bg-slate-950 relative">
                      <img 
                        src={surgeonImage} 
                        alt="Op. Dr. İbrahim Ethem Canbulut" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top filter hover:scale-105 transition-all duration-700"
                      />
                      {/* Badge overlay indicating surgical scrub vibe (Bölüm 4) */}
                      <div className="absolute bottom-4 left-4 right-4 bg-doctor-navy-dark/95 border border-doctor-gold/30 rounded-xl p-3 backdrop-blur-sm text-center">
                        <p className="text-white font-serif text-sm font-semibold tracking-wide">Op. Dr. İbrahim Ethem Canbulut</p>
                        <p className="text-[10px] text-doctor-gold uppercase font-bold tracking-widest mt-0.5">
                          ESGO Member & Board Certified Surgeon
                        </p>
                      </div>
                    </div>

                    {/* Highly Respected Credentials - TJOD, ESGO Seals as requested (Bölüm 4) */}
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl flex flex-col justify-center items-center">
                        <span className="text-[10px] text-doctor-gold font-bold font-mono">ESGO MEMBER</span>
                        <div className="text-[9px] text-slate-400 mt-0.5">European Gynae-Oncology</div>
                      </div>
                      <div className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl flex flex-col justify-center items-center">
                        <span className="text-[10px] text-doctor-gold font-bold font-mono">TJOD ÜYESİ</span>
                        <div className="text-[9px] text-slate-400 mt-0.5">Jinekoloji & Obstetrik Derneği</div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Certificate Golden Badges Row */}
        <section className="bg-doctor-navy py-12 border-t-2 border-b-2 border-doctor-gold/30 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,168,128,0.1),transparent)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center justify-center items-center">
              
              <div className="flex flex-col items-center p-3">
                <div className="w-12 h-12 bg-doctor-gold/10 rounded-full flex items-center justify-center text-doctor-gold border border-doctor-gold/30 mb-3 font-bold text-center">
                  ESGO
                </div>
                <h4 className="font-serif text-sm font-semibold text-white">ESGO Accreditation</h4>
                <p className="text-xs text-slate-400 mt-1">Avrupa Standardında Onkolojik Cerrahi</p>
              </div>

              <div className="flex flex-col items-center p-3">
                <div className="w-12 h-12 bg-doctor-gold/10 rounded-full flex items-center justify-center text-doctor-gold border border-doctor-gold/30 mb-3">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-sm font-semibold text-white">TJOD Komite Üyeliği</h4>
                <p className="text-xs text-slate-400 mt-1">Türk Jinekoloji Akreditasyonu</p>
              </div>

              <div className="flex flex-col items-center p-3">
                <div className="w-12 h-12 bg-doctor-gold/10 rounded-full flex items-center justify-center text-doctor-gold border border-doctor-gold/30 mb-3">
                  <Activity className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-sm font-semibold text-white">daVinci Robotik Cerrahi</h4>
                <p className="text-xs text-slate-400 mt-1">İleri Düzey Kapalı Ameliyatlar</p>
              </div>

              <div className="flex flex-col items-center p-3">
                <div className="w-12 h-12 bg-doctor-gold/10 rounded-full flex items-center justify-center text-doctor-gold border border-doctor-gold/30 mb-3">
                  <Globe className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-sm font-semibold text-white">4 Dilde Hizmet</h4>
                <p className="text-xs text-slate-400 mt-1">Uluslararası Tıbbi Danışmanlık</p>
              </div>

            </div>
          </div>
        </section>

        {/* Hakkımda (About) Section */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Statistic blocks & Left Side visual */}
              <div className="lg:col-span-5 flex flex-col space-y-6">
                
                <h3 className="text-doctor-gold text-xs font-bold uppercase tracking-widest border-b border-doctor-gold/10 pb-2">
                  {currentLang === 'tr' ? 'RAKAMLARLA DENEYİM' : currentLang === 'ar' ? 'الخبرة بالأرقام' : currentLang === 'de' ? 'PRAXIS IN ZAHLEN' : 'ОПЫТ В ЦИФРАХ'}
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-doctor-gold-light/40 border border-doctor-gold/20 p-5 rounded-2xl text-center shadow-sm">
                    <span className="block font-serif text-2xl md:text-3xl font-bold text-doctor-navy">{t.about.experienceValue}</span>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mt-1">{t.about.experienceTitle}</span>
                  </div>
                  <div className="bg-doctor-gold-light/40 border border-doctor-gold/20 p-5 rounded-2xl text-center shadow-sm">
                    <span className="block font-serif text-2xl md:text-3xl font-bold text-doctor-navy">{t.about.operationsValue}</span>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mt-1">{t.about.operationsTitle}</span>
                  </div>
                  <div className="bg-doctor-gold-light/40 border border-doctor-gold/20 p-5 rounded-2xl text-center shadow-sm">
                    <span className="block font-serif text-2xl md:text-3xl font-bold text-doctor-navy">{t.about.satisfactionValue}</span>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mt-1">{t.about.satisfactionTitle}</span>
                  </div>
                </div>

                {/* Patient-Centric Visual card */}
                <div className="bg-doctor-navy rounded-3xl p-6 text-white relative overflow-hidden shadow-xl">
                  {/* Subtle decorative circles */}
                  <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-doctor-gold/10 rounded-full" />
                  <div className="absolute -left-10 -top-10 w-32 h-32 bg-white/5 rounded-full" />
                  
                  <HeartHandshake className="w-10 h-10 text-doctor-gold mb-4" />
                  <blockquote className="italic text-sm text-slate-200 leading-relaxed font-light mb-4">
                    {currentLang === 'tr' && '"Kadın kanserleri ile mücadele, yalnızca mükemmel teknik beceri değil; hassas bir kalp ve hastanın kaygısını dindirecek şefkatli bir yol arkadaşlığı gerektirir."'}
                    {currentLang === 'ar' && '"مكافحة سرطان المريضات لا تستدعي المهارة الفنية فحسب، بل قلباً رحيماً يطمئن المريضة ويمدها بالأمان كرفيق درب طبي مخلص."'}
                    {currentLang === 'de' && '"Der Kampf gegen gynäkologische Tumoren verlangt nicht nur nach technischer chirurgischer Perfektion; er erfordert vor allem ein mitfühlendes Herz, um der Patientin Ängste zu nehmen."'}
                    {currentLang === 'ru' && '"Борьба с женским раком требует не только безупречного хирургического мастерства, но и человечности, способной успокоить страх и подарить надежду."'}
                  </blockquote>
                  <cite className="block text-xs font-bold tracking-wider text-doctor-gold uppercase not-italic">
                    — Op. Dr. İbrahim Ethem Canbulut
                  </cite>
                </div>

              </div>

              {/* Bio & Academic qualifications */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-doctor-gold text-sm font-semibold uppercase tracking-wider block mb-2">{t.about.subtitle}</span>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-doctor-navy tracking-tight">
                    {t.about.title}
                  </h2>
                </div>

                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-light">
                  {t.about.bio}
                </p>

                {/* Key credentials lists */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  {t.about.expertisePoints.map((point, index) => (
                    <div key={index} className="flex gap-3 items-start">
                      <CheckCircle className="w-5 h-5 text-doctor-gold shrink-0 mt-0.5" />
                      <span className="text-slate-700 text-xs md:text-sm font-medium">{point}</span>
                    </div>
                  ))}
                </div>

                {/* Additional Call to action to build trust */}
                <div className="pt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-doctor-navy hover:text-doctor-gold font-bold text-sm hover:underline transition-all group"
                  >
                    <span>{currentLang === 'tr' ? 'Akademik Danışmanlık Talep Edin' : currentLang === 'ar' ? 'طلب استشارة أكاديمية' : currentLang === 'de' ? 'Akademische Beratung anfordern' : 'Запросить консультацию'}</span>
                    <ArrowRight className="w-4 h-4 text-doctor-gold group-hover:translate-x-1.5 transition-transform" />
                  </a>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Hizmetler (Services/Specialties) Section */}
        <section id="services" className="py-20 bg-[#f8f9fa] border-t border-b border-gray-150">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Core Section Header */}
            <div className="text-left max-w-3xl mb-16">
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] block mb-2">
                {currentLang === 'tr' ? 'Uzmanlık Alanları / Services' : currentLang === 'ar' ? 'مجالات التميز والخدمات / Services' : currentLang === 'de' ? 'Fachbereiche und Leistungen / Services' : 'Направления и услуги / Services'}
              </span>
              <h2 className="font-serif text-3xl md:text-4.5xl font-light text-doctor-navy tracking-tight mb-4">
                {t.services.title}
              </h2>
              <p className="text-gray-500 text-sm font-light">
                {t.services.subtitle}
              </p>
            </div>

            {/* Layout: Interactive tabbed view left, detailed preview right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              
              {/* Tab Selector Links List (Left) */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                {t.services.items.map((item, index) => {
                  const isActive = selectedServiceId === item.id;
                  const borderSideColor = index % 2 === 0 ? 'border-doctor-navy' : 'border-[#D4AF37]';
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedServiceId(item.id)}
                      className={`text-left p-6 shadow-sm border-l-4 transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                        isActive 
                          ? `bg-white ${borderSideColor} text-doctor-navy scale-102` 
                          : 'bg-white/50 border-slate-200 hover:border-[#D4AF37] hover:bg-white text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-none flex items-center justify-center border transition-colors ${
                          isActive 
                            ? 'bg-doctor-navy/5 border-doctor-navy text-doctor-navy' 
                            : 'bg-slate-100 border-slate-200 text-slate-500 group-hover:text-doctor-gold'
                        }`}>
                          {item.id === 'oncology' && <Award className="w-5 h-5" />}
                          {item.id === 'laparoscopy' && <Activity className="w-5 h-5" />}
                          {item.id === 'pregnancy' && <HeartHandshake className="w-5 h-5" />}
                          {item.id === 'hpv' && <ShieldCheck className="w-5 h-5" />}
                          {item.id === 'myoma' && <Award className="w-5 h-5 text-indigo-700" />}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-sans text-sm font-bold uppercase tracking-wider">
                            {item.title}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-doctor-navy translate-x-1' : 'text-slate-400 group-hover:text-[#D4AF37]'}`} />
                    </button>
                  );
                })}
              </div>

              {/* Detail Display Container (Right) */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  {t.services.items.map((item, index) => {
                    if (item.id !== selectedServiceId) return null;
                    const borderSideColor = index % 2 === 0 ? 'border-doctor-navy' : 'border-[#D4AF37]';
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3 }}
                        className={`bg-white border-l-4 ${borderSideColor} p-8 md:p-10 shadow-sm flex flex-col justify-between h-full relative overflow-hidden`}
                      >
                        {/* Decorative background logo */}
                        <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-slate-50 rounded-full pointer-events-none" />

                        <div className="space-y-6 relative z-10">
                          
                          {/* Title with decorative bullet */}
                          <div className="flex items-center gap-3">
                            <span className="w-2.5 h-10 bg-doctor-navy rounded-none" />
                            <h3 className="font-serif text-2xl font-light text-doctor-navy">
                              {item.title}
                            </h3>
                          </div>

                          <p className="text-gray-600 text-sm leading-relaxed max-w-lg">
                            {item.desc}
                          </p>

                          {/* Specific medical processes */}
                          <div className="space-y-4 pt-6 border-t border-gray-100">
                            <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">
                              {currentLang === 'tr' ? 'Uygulanan Spesifik İşlemler ve Cerrahi Tedaviler' : currentLang === 'ar' ? 'التدخلات الطبية والجراحية المتخصصة' : currentLang === 'de' ? 'Operative Verfahren & Leistungen' : 'Конкретные процедуры и хирургия'}
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                              {item.details.map((detail, idx) => (
                                <div key={idx} className="flex gap-2.5 items-start">
                                  <div className="w-1.5 h-1.5 rounded-none bg-[#D4AF37] shrink-0 mt-2" />
                                  <span className="text-gray-600 text-xs md:text-sm">{detail}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>

                        {/* Interactive dynamic link to form */}
                        <div className="pt-8 relative z-10 mt-6 border-t border-gray-100 flex flex-wrap gap-4 items-center justify-between">
                          <span className="text-xs text-slate-500 font-medium font-serif italic">
                            {currentLang === 'tr' ? '* Bu uzmanlık alanı hakkında uzman görüşü isteyin.' : currentLang === 'ar' ? '* يمكنكم ملء النموذج للاستفسار عن هذه الجراحة.' : currentLang === 'de' ? '* Fordern Sie hochqualifiziertes Feedback an.' : '* Задайте доктору вопрос по этой теме.'}
                          </span>
                          <a
                            href="#contact"
                            onClick={() => {
                              setFormData(prev => ({ ...prev, service: item.id }));
                            }}
                            className="bg-doctor-navy text-white px-10 py-4 font-bold tracking-widest uppercase text-xs hover:bg-[#283593] transition-colors"
                          >
                            <span>{currentLang === 'tr' ? 'Hemen Bilgi Al' : currentLang === 'ar' ? 'استشارة فورية' : currentLang === 'de' ? 'Info einholen' : 'Получить информацию'}</span>
                            <ArrowRight className="w-4 h-4 inline ml-2" />
                          </a>
                        </div>

                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

            </div>

          </div>
        </section>

        {/* Neden Dr. İbrahim Ethem Canbulut? Section (Tıbbi titizlik ve hasta odaklılık) */}
        <section id="whyUs" className="py-20 bg-doctor-navy text-white relative overflow-hidden">
          {/* Ambient lighting effect */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-doctor-gold/10 rounded-full filter blur-3xl pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            {/* Header */}
            <div className="text-left max-w-2xl mb-16">
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] block mb-2">
                {currentLang === 'tr' ? 'HASSASİYET, TİTİZLİK VE GÜVEN' : currentLang === 'ar' ? 'معايير جراحية وفلسفة الرعاية' : currentLang === 'de' ? 'STRATEGIE & PRINZIPIEN' : 'ХИРУРГИЧЕСКИЙ ПРИНЦИП И ТКАНИ'}
              </span>
              <h2 className="font-serif text-3xl md:text-4.5xl font-light tracking-tight mb-4 text-white">
                {t.whyUs.title}
              </h2>
              <p className="text-indigo-200 text-sm font-light">
                {t.whyUs.subtitle}
              </p>
            </div>

            {/* Cards Grid Grid list */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.whyUs.items.map((item, index) => {
                const borderSideActive = index % 2 === 0 ? 'group-hover:border-doctor-navy-light' : 'group-hover:border-[#D4AF37]';
                return (
                  <div 
                    key={index}
                    className={`bg-slate-900/60 border border-slate-800 p-8 rounded-none space-y-4 transition-colors duration-300 relative group border-l-4 ${index % 2 === 0 ? 'border-l-doctor-navy-light' : 'border-l-[#D4AF37]'}`}
                  >
                    {/* Decorative golden index count */}
                    <span className="absolute top-6 right-8 font-serif text-4xl font-bold text-doctor-gold/10 group-hover:text-doctor-gold/20 transition-colors">
                      0{index + 1}
                    </span>

                    <div className="w-10 h-10 rounded-none bg-doctor-gold/10 text-[#D4AF37] flex items-center justify-center border border-doctor-gold/20">
                      {index === 0 && <Award className="w-5 h-5 animate-pulse" />}
                      {index === 1 && <Activity className="w-5 h-5" />}
                      {index === 2 && <HeartHandshake className="w-5 h-5" />}
                    </div>

                    <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                      {item.title}
                    </h3>

                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* International Patients - Health Tourism focus (Bölüm 4) */}
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#FFFDF9] border border-doctor-gold/20 rounded-none p-8 md:p-14 relative overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="absolute top-0 right-0 w-64 h-64 bg-doctor-gold/5 rounded-full filter blur-xl" />
              
              {/* Left Side Info */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] block border-b border-doctor-gold/10 pb-2">
                  {currentLang === 'tr' ? 'ULUSLARARASI HASTA HİZMETLERİ' : currentLang === 'ar' ? 'السياحة العلاجية والاستشارات' : currentLang === 'de' ? 'GLOBALER PATIENTEN-SERVICE' : 'МЕЖДУНАРОДНЫЙ ОТДЕЛ'}
                </span>
                
                <h2 className="font-serif text-2xl md:text-3.5xl font-light text-doctor-navy tracking-tight">
                  {t.international.title}
                </h2>
                <p className="text-slate-600 text-sm font-light leading-relaxed">
                  {t.international.desc}
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex gap-2.5 items-center">
                    <CheckCircle className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    <span className="text-slate-700 text-xs md:text-sm font-medium">{t.international.bullet1}</span>
                  </div>
                  <div className="flex gap-2.5 items-center">
                    <CheckCircle className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    <span className="text-slate-700 text-xs md:text-sm font-medium">{t.international.bullet2}</span>
                  </div>
                  <div className="flex gap-2.5 items-center">
                    <CheckCircle className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    <span className="text-slate-700 text-xs md:text-sm font-medium">{t.international.bullet3}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setShowWhatsAppChat(true);
                      setChatMessages([]);
                    }}
                    className="bg-[#1A237E] text-white px-10 py-4 font-bold tracking-widest uppercase text-xs hover:bg-[#283593] transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>{t.international.cta}</span>
                  </button>
                </div>
              </div>

              {/* Right Side Visual Highlight Card on Health Tourism */}
              <div className="lg:col-span-5 bg-doctor-navy text-white p-8 rounded-none shadow-xl border-l-4 border-[#D4AF37] relative overflow-hidden">
                <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/5 rounded-none" />
                <h3 className="font-serif text-lg font-light text-doctor-gold mb-3 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#D4AF37]" />
                  <span>Interactive Consultation</span>
                </h3>
                <p className="text-xs text-indigo-150 leading-relaxed font-light mb-6">
                  {currentLang === 'tr' && "Doktorumuzun sekreteryası, Türkiye dışından gelen hastalarımızın tedavi raporlarını analiz edip video-randevu ayarlamaktadır. Aşağıdaki butondan WhatsApp kanalını açıp onkolojik dosyanızı hemen iletebilirsiniz."}
                  {currentLang === 'ar' && "يقوم المنسق الطبي بتحليل تقارير المريضات الوافدات من الخارج وتحديد موعد مرئي عبر الإنترنت (ZOOM). تواصل مع فريق السكرتارية فوراً لتقديم تفاصيل ملفكِ الجراحي."}
                  {currentLang === 'de' && "Unsere medizinische Koordination analysiert Ihre Befunde aus Deutschland, Österreich oder der Schweiz. Über WhatsApp können Sie Ihre medizinische Akte zur kostenfreien Ersteinschätzung hochladen."}
                  {currentLang === 'ru' && "Наши медицинские координаторы изучат выписки и отправят их на рассмотрение доктору. Вы можете прикрепить результаты КТ/МРТ и обсудить клиническую тактику напрямую на русском языке."}
                </p>
                <div className="bg-[#1A237E]/60 p-4 border border-doctor-gold/25 rounded-none flex items-center gap-3">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-none animate-ping" />
                  <span className="text-[11px] text-[#D4AF37] font-mono uppercase font-bold tracking-wider">
                    Online Coordinator Active
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Contact & Professional Form Section (SEO keywords nested smoothly in labels) */}
        <section id="contact" className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              
              {/* Personal Clinic Details Card */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] block mb-2">
                    {currentLang === 'tr' ? 'NİŞANTAŞI KLİNİK MERKEZİ' : currentLang === 'ar' ? 'عيادة نيشانتاشي الراقية' : currentLang === 'de' ? 'PREMIUM-KLINIK IN ISTANBUL' : 'КЛИНИКА В НИШАНТАШИ'}
                  </span>
                  <h2 className="font-serif text-3xl font-light text-doctor-navy tracking-tight">
                    {t.contact.title}
                  </h2>
                  <p className="text-slate-500 text-sm font-light mt-2">
                    {t.contact.subtitle}
                  </p>
                </div>

                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Address info with dynamic google maps link representation */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-white shadow-sm rounded-none flex items-center justify-center shrink-0 border border-slate-200 text-[#D4AF37]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-doctor-navy">{t.contact.addressTitle}</h4>
                      <p className="text-slate-600 text-xs leading-relaxed mt-1">{t.contact.addressDetails}</p>
                      <span className="text-[10px] text-[#D4AF37] hover:underline font-bold mt-1 inline-flex items-center gap-1 cursor-pointer tracking-wider uppercase">
                        <span>Google Maps & Directions</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </div>

                  {/* Phone info */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-white shadow-sm rounded-none flex items-center justify-center shrink-0 border border-slate-200 text-[#D4AF37]">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-doctor-navy">Telefon & WhatsApp</h4>
                      <p className="text-slate-600 text-xs md:text-sm mt-1">{t.contact.phoneNum}</p>
                      <p className="text-[10px] text-emerald-600 font-semibold mt-0.5 uppercase tracking-wider">7/24 Sağlık Turizmi Aktif</p>
                    </div>
                  </div>

                  {/* Email info */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-white shadow-sm rounded-none flex items-center justify-center shrink-0 border border-slate-200 text-[#D4AF37]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-doctor-navy">Elektronik Posta</h4>
                      <p className="text-slate-600 text-xs md:text-sm mt-1">{t.contact.emailAddress}</p>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-white shadow-sm rounded-none flex items-center justify-center shrink-0 border border-slate-200 text-[#D4AF37]">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-doctor-navy">{t.contact.workingHoursTitle}</h4>
                      <p className="text-slate-600 text-xs md:text-sm mt-1">{t.contact.workingHoursDetails}</p>
                    </div>
                  </div>

                </div>

                {/* Patient Safety accreditation text to reassure */}
                <div className="bg-white p-6 rounded-none border border-slate-200 shadow-sm space-y-3 border-t-4 border-[#D4AF37]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    <span className="font-serif text-xs font-bold uppercase tracking-wider text-doctor-navy">Patient Health Safety Accord</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-normal font-light">
                    {currentLang === 'tr' && "Kişisel verileriniz ve sağlık geçmişiniz 6698 sayılı KVKK kapsamında ve uluslararası hasta gizliliği (HIPAA) taahhüdü altındadır. Kesinlikle üçüncü taraflarla paylaşılmaz."}
                    {currentLang === 'ar' && "بياناتكِ الطبية، ملفات الكشف وسجل الخصوبة تخضع لأقصى درجات السرية والخصوصية العالمية الطبية المشددة لحماية حقوق المريض."}
                    {currentLang === 'de' && "Ihre Patientenakte und Ihre Diagnosen unterliegen der ärztlichen Schweigepflicht sowie den strengen europäischen Datenschutzrichtlinien (DSGVO)."}
                    {currentLang === 'ru' && "Ваши данные защищены принципом врачебной тайны, шифрованием и международными нормами конфиденциальности информации пациентов."}
                  </p>
                </div>

              </div>

              {/* Secure Appointment Form */}
              <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-none border border-slate-150 shadow-sm border-t-4 border-doctor-navy">
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  {/* Row: Name and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.contact.nameLabel} <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-none focus:border-doctor-gold focus:ring-1 focus:ring-doctor-gold/20 transition outline-none text-slate-800 text-sm"
                        placeholder="Örn: Dr. Ayse Can"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.contact.emailLabel}
                      </label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-none focus:border-doctor-gold focus:ring-1 focus:ring-doctor-gold/20 transition outline-none text-slate-800 text-sm"
                        placeholder="example@health.com"
                      />
                    </div>
                  </div>

                  {/* Row: Phone and Service Selector */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.contact.phoneLabel} <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-none focus:border-doctor-gold focus:ring-1 focus:ring-doctor-gold/20 transition outline-none text-slate-800 text-sm"
                        placeholder="+90 (555) 000 00 00"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        {t.contact.serviceLabel}
                      </label>
                      <select 
                        value={formData.service}
                        onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-none focus:border-doctor-gold focus:ring-1 focus:ring-doctor-gold/20 transition outline-none text-slate-850 text-sm"
                      >
                        <option value="oncology">Jinekolojik Onkoloji (Kanser) Cerrahisi</option>
                        <option value="laparoscopy">Laparoskopik & Robotik Kapalı Cerrahi</option>
                        <option value="pregnancy">Riskli Gebelik Takibi & Jinekoloji</option>
                        <option value="hpv">HPV Tedavisi & Kolposkopik İnceleme</option>
                        <option value="myoma">Miyom & Kist Çıkarma Ameliyatı</option>
                      </select>
                    </div>
                  </div>

                  {/* Row: Message info */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      {t.contact.messageLabel}
                    </label>
                    <textarea 
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-none focus:border-doctor-gold focus:ring-1 focus:ring-doctor-gold/20 transition outline-none text-slate-800 text-sm"
                      placeholder={currentLang === 'tr' ? "Şikayetinizi ve varsa geçirdiğiniz operasyon geçmişinizi kısaca yazabilirsiniz..." : "Briefly describe your symptoms or medical requests..."}
                    />
                  </div>

                  {/* Submission triggers */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-doctor-navy hover:bg-[#283593] text-white font-bold rounded-none transition-all shadow-sm flex justify-center items-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-wait uppercase tracking-widest text-xs"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M12 2a10 10 0 00-10 10h2a8 8 0 018-8V2z" />
                        </svg>
                        <span>{currentLang === 'tr' ? 'Koordinatörlüğe Gönderiliyor...' : 'Submitting Request...'}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t.contact.submitBtn}</span>
                      </>
                    )}
                  </button>

                  <div className="text-center font-mono text-[10px] text-slate-400">
                    * Randevu taleplerinde online asistanlarımız size en uygun saati onaylamak için arayacaktır.
                  </div>

                </form>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Footer Area */}
      <footer className="bg-doctor-navy-dark text-slate-300 py-16 border-t border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-sm">
            
            {/* Dr name info */}
            <div className="md:col-span-5 space-y-4">
              <span className="font-serif text-xl font-bold tracking-tight text-white block">
                Op. Dr. İbrahim Ethem Canbulut
              </span>
              <p className="text-slate-400 text-xs md:text-sm font-light leading-relaxed">
                Avrupa ESGO akreditasyonu ve tıbbi onkolojik cerrahide 18 yılı aşkın ameliyathane disiplini. Kadın sağlığı, robotik rahim ve rahim ağzı ameliyatlarında güven veren tıbbi otorite.
              </p>
              <div className="text-xs text-doctor-gold font-mono">
                Nişantaşı, Şişli / İstanbul
              </div>
            </div>

            {/* Quick sections */}
            <div className="md:col-span-3 space-y-4">
              <span className="font-serif text-sm font-semibold tracking-wider text-doctor-gold block uppercase">
                {currentLang === 'tr' ? 'MENÜLER' : currentLang === 'ar' ? 'القائمة' : currentLang === 'de' ? 'NAVIGATION' : 'МЕНЮ'}
              </span>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="#about" className="hover:text-doctor-gold transition">{t.navigation.about}</a></li>
                <li><a href="#services" className="hover:text-doctor-gold transition">{t.navigation.services}</a></li>
                <li><a href="#whyUs" className="hover:text-doctor-gold transition">{t.navigation.whyUs}</a></li>
                <li><a href="#contact" className="hover:text-doctor-gold transition">{t.navigation.contact}</a></li>
              </ul>
            </div>

            {/* Health tourism links */}
            <div className="md:col-span-4 space-y-4">
              <span className="font-serif text-sm font-semibold tracking-wider text-doctor-gold block uppercase">
                {currentLang === 'tr' ? 'ULUSLARARASI KANALLAR' : currentLang === 'ar' ? 'السياحة الدولية' : currentLang === 'de' ? 'GESUNDHEITSTOURISMUS' : 'ДЛЯ ПАЦИЕНТОВ'}
              </span>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex gap-2"><span>🇸🇦</span> <span className="hover:text-doctor-gold cursor-pointer" onClick={() => handleLanguageChange('ar')}>العربية (جراحة الأورام)</span></li>
                <li className="flex gap-2"><span>🇩🇪</span> <span className="hover:text-doctor-gold cursor-pointer" onClick={() => handleLanguageChange('de')}>Deutsch (Zweitmeinung Krebs)</span></li>
                <li className="flex gap-2"><span>🇷🇺</span> <span className="hover:text-doctor-gold cursor-pointer" onClick={() => handleLanguageChange('ru')}>Русский (Лечение рака Стамбул)</span></li>
                <li className="flex gap-2"><span>🇹🇷</span> <span className="hover:text-doctor-gold cursor-pointer" onClick={() => handleLanguageChange('tr')}>Türkçe (Jinekolojik Onkoloji)</span></li>
              </ul>
            </div>

          </div>

          <div className="pt-10 mt-10 border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
            <div>
              &copy; {new Date().getFullYear()} Op. Dr. İbrahim Ethem Canbulut. Tum Hakları Saklıdır.
            </div>
            <div>
              Designed with Gold Standard Clinical UI
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Interactive WhatsApp Widget with customized language agent as requested (Bölüm 4) */}
      <div className="fixed bottom-6 right-6 z-40">
        <AnimatePresence>
          {showWhatsAppChat && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-w-sm w-80 md:w-96 mb-4 font-sans"
              id="whatsapp-chat-box"
            >
              {/* Box Header (Navy & gold background) */}
              <div className="bg-doctor-navy text-white p-4 flex items-center justify-between border-b border-doctor-gold/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-doctor-gold/20 text-doctor-gold rounded-full flex items-center justify-center font-bold relative">
                    <Smartphone className="w-5 h-5" />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-doctor-navy" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold tracking-wide text-white">{t.whatsapp.agentName}</h4>
                    <span className="text-[10px] text-emerald-400 block">{t.whatsapp.agentStatus}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowWhatsAppChat(false)}
                  className="text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat Message Logs Area */}
              <div className="h-64 overflow-y-auto p-4 bg-slate-50 space-y-3 flex flex-col">
                
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-doctor-navy text-white rounded-br-none self-end' 
                        : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none self-start'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className={`text-[9px] block text-right mt-1 ${msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                      {msg.time}
                    </span>
                  </div>
                ))}

                {isAgentTyping && (
                  <div className="bg-white border border-slate-100 text-slate-500 max-w-[80%] rounded-2xl p-3 text-xs rounded-bl-none self-start flex items-center gap-1 shadow-sm">
                    <span className="w-1.5 h-1.5 bg-doctor-gold rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-doctor-gold rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-doctor-gold rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                )}

              </div>

              {/* Chat Input field */}
              <form onSubmit={handleSendWhatsAppMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={t.whatsapp.placeholder}
                  className="flex-grow px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-doctor-gold outline-none text-xs text-slate-800"
                />
                <button 
                  type="submit"
                  className="p-2.5 bg-doctor-navy hover:bg-doctor-gold text-white hover:text-doctor-navy rounded-xl transition duration-200 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp trigger button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowWhatsAppChat(!showWhatsAppChat)}
          className={`flex items-center gap-2 p-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl transition-all duration-300 group cursor-pointer border border-emerald-400/20 ${showWhatsAppChat ? 'bg-doctor-navy text-white hover:bg-slate-900 border-none' : ''}`}
        >
          {showWhatsAppChat ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <MessageCircle className="w-6 h-6 animate-pulse group-hover:scale-110" />
              <span className="text-xs md:text-sm font-bold pr-1 hidden sm:inline">
                {currentLang === 'tr' ? 'Detaylı Bilgi & WhatsApp' : currentLang === 'ar' ? 'تواصل عبر الواتساب' : currentLang === 'de' ? 'Fragen Sie WhatsApp' : 'Связаться в WhatsApp'}
              </span>
            </>
          )}
        </motion.button>
      </div>

      {/* Appointment Success Modal Popup */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4"
            id="success-modal"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full border border-doctor-gold/20 shadow-2xl relative text-center"
            >
              <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center rounded-full mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-doctor-navy mb-3">
                {t.contact.successTitle}
              </h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-6 font-light">
                {t.contact.successDesc}
              </p>
              
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 bg-doctor-navy hover:bg-doctor-gold text-white hover:text-doctor-navy font-bold rounded-xl transition duration-200 cursor-pointer shadow-sm"
              >
                {t.contact.closeBtn}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
