import React, { useState, useEffect } from 'react';
import { SumerLogo } from './components/SumerLogo';
import { 
  BarChart3, 
  Database, 
  TrendingUp, 
  Target, 
  CheckCircle2, 
  Menu, 
  X, 
  MessageSquare, 
  Phone, 
  ChevronDown, 
  FileSpreadsheet, 
  Search, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    type: '',
    contact: '',
    goal: '',
  });

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'pricing', 'why', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let message = `مرحبًا، أنا ${formData.name || 'عميل مهتم'}.`;
    if (formData.type) message += `\n- نوع مشروعي: ${formData.type}`;
    if (selectedPlan) message += `\n- الباقة المطلوبة: ${selectedPlan}`;
    if (formData.contact) message += `\n- رقم/وسيلة التواصل: ${formData.contact}`;
    if (formData.goal) message += `\n- الهدف المطلوب: ${formData.goal}`;

    const waUrl = `https://wa.me/9647838927373?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const faqs = [
    {
      q: 'ما نوع البيانات التي يمكن تحليلها؟',
      a: 'يمكن تحليل بيانات المبيعات، العملاء، الحملات الإعلانية، ملفات Excel، نماذج التواصل، بيانات المتجر الإلكتروني، أو أي قوائم تساعد في فهم السوق والعملاء.',
    },
    {
      q: 'هل أحتاج إلى نظام تقني معقد للبدء؟',
      a: 'لا. يمكن البدء بملفات بسيطة مثل Excel أو Google Sheets. المهم أن تكون لديك بيانات أولية أو هدف واضح تريد الوصول إليه.',
    },
    {
      q: 'كيف تساعدني الخدمة في إيجاد عملاء؟',
      a: 'نحدد الشرائح الأكثر قيمة، مصادر العملاء الأفضل، الأنماط التي تشير إلى نية الشراء، ثم نقترح طريقة متابعة وتسويق مناسبة لكل شريحة.',
    },
    {
      q: 'كم تستغرق دورة التحليل؟',
      a: 'دورة التحليل تتم بانتظام كل 27 يوم مع تحديثات دورية وتوصيات جاهزة للتنفيذ الفوري في خطتك التسويقية والمبيعات.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#eef1ef] text-[#141826] font-body selection:bg-[#d9a441] selection:text-[#10131f]">
      {/* ---------------- Header ---------------- */}
      <header className="sticky top-0 z-50 bg-[#eef1ef]/90 backdrop-blur-md border-b border-[#dfe4e0] transition-all duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <a
            href="#home"
            id="brand-header-link"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-11 h-11 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <SumerLogo size="sm" className="w-full h-full" id="header-logo" />
            </div>
            <div className="flex flex-col">
              <strong className="font-display font-extrabold text-lg text-[#10131f] tracking-tight">
                بوابة سومر
              </strong>
              <small className="font-mono text-[0.65rem] font-semibold text-[#667085] tracking-wider uppercase">
                DATA INSIGHTS. BETTER DECISIONS.
              </small>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-[#eef1ef]/80 p-1 rounded-xl border border-[#dfe4e0]/60">
            {[
              { id: 'home', label: 'الرئيسية' },
              { id: 'services', label: 'الخدمات' },
              { id: 'pricing', label: 'الباقات' },
              { id: 'why', label: 'لماذا نحن' },
              { id: 'faq', label: 'الأسئلة' },
              { id: 'contact', label: 'تواصل' },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  id={`nav-${item.id}`}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#10131f] text-[#eef1f6] shadow-sm'
                      : 'text-[#141826] hover:bg-white/80 hover:text-[#10131f]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/9647838927373"
              target="_blank"
              rel="noopener noreferrer"
              id="header-wa-btn"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#d9a441] hover:bg-[#b9822a] text-[#10131f] font-bold text-sm rounded-xl transition-all shadow-sm hover:shadow-md active:scale-95"
            >
              <Phone className="w-4 h-4" />
              <span>تواصل واتساب</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            id="mobile-menu-toggle"
            aria-label="تبديل القائمة"
            className="md:hidden p-2 rounded-xl bg-white border border-[#dfe4e0] text-[#10131f] focus:outline-none"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="md:hidden px-4 pb-4 pt-2 bg-white border-b border-[#dfe4e0] shadow-xl animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-1.5">
              {[
                { id: 'home', label: 'الرئيسية' },
                { id: 'services', label: 'الخدمات' },
                { id: 'pricing', label: 'الباقات' },
                { id: 'why', label: 'لماذا نحن' },
                { id: 'faq', label: 'الأسئلة' },
                { id: 'contact', label: 'تواصل معنا' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-bold text-center ${
                    activeSection === item.id
                      ? 'bg-[#10131f] text-white'
                      : 'text-[#141826] hover:bg-[#eef1ef]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://wa.me/9647838927373"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 bg-[#d9a441] text-[#10131f] font-bold text-sm rounded-lg"
              >
                <Phone className="w-4 h-4" />
                تواصل واتساب
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ---------------- Hero Section ---------------- */}
      <section id="home" className="relative bg-[#10131f] text-[#eef1f6] pt-14 pb-20 overflow-hidden border-b border-[#2a3049]">
        {/* Background radial gradients */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#d9a441]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#2e9c93]/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative text-center">
          {/* Main Logo Display */}
          <div className="flex justify-center mb-6">
            <div className="relative p-2 flex items-center justify-center group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#d9a441]/10 via-[#d9a441]/20 to-[#2e9c93]/10 rounded-full blur-2xl pointer-events-none"></div>
              <SumerLogo size="lg" id="hero-sumer-logo" className="relative z-10" />
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-[#2a3049] text-[#f4e3bd] text-xs sm:text-sm font-semibold mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#d9a441] animate-pulse"></span>
            خدمة تحليل بيانات لأصحاب المشاريع والشركات
          </div>

          {/* Heading */}
          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.3] tracking-tight max-w-4xl mx-auto">
            بياناتك تعرف من هو عميلك القادم
            <br />
            <span className="text-[#d9a441] drop-shadow-sm">ونحن نُريك الطريق إليه</span>
          </h1>

          {/* Subtext */}
          <p className="mt-6 max-w-2xl mx-auto text-[#a6adc4] text-base sm:text-lg leading-relaxed font-normal">
            نحلّل بيانات مبيعاتك وحملاتك وجمهورك، وننظّم المتفرق منها، ونحوّل كل ذلك إلى خريطة واضحة
            تُظهر أفضل عملائك، أماكن تواجدهم، والرسالة التي تدفعهم للشراء.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#pricing"
              id="hero-cta-pricing"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#d9a441] hover:bg-[#b9822a] text-[#10131f] font-bold text-base shadow-lg shadow-[#d9a441]/20 hover:shadow-[#d9a441]/40 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>اطّلع على الباقات الشهرية</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#why"
              id="hero-cta-how"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-transparent hover:bg-white/5 text-[#eef1f6] hover:text-[#d9a441] border border-[#2a3049] hover:border-[#d9a441] font-bold text-base transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>شاهد كيف نعمل</span>
            </a>
          </div>

          {/* Interactive Signature Graphic */}
          <div className="mt-12 bg-[#181d30] border border-[#2a3049] rounded-2xl p-4 sm:p-6 relative overflow-hidden shadow-2xl text-right">
            <div className="flex justify-between items-center text-xs font-mono font-semibold text-[#a6adc4] mb-3 px-2">
              <span className="text-[#2e9c93] flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#2e9c93]"></span>
                بيانات مبعثرة
              </span>
              <span className="text-[#d9a441] flex items-center gap-1">
                عميلك المناسب
                <span className="w-2 h-2 rounded-full bg-[#d9a441]"></span>
              </span>
            </div>

            <svg
              viewBox="0 0 600 240"
              className="w-full h-auto max-h-56"
              role="img"
              aria-label="رسم توضيحي يحوّل نقاط بيانات متفرقة إلى نقطة تركيز واحدة"
            >
              <g>
                <path className="sig-line" d="M540,40 C400,60 220,140 80,120" style={{ animationDelay: '0.05s' }} />
                <path className="sig-line" d="M520,90 C380,90 220,110 80,120" style={{ animationDelay: '0.15s' }} />
                <path className="sig-line" d="M505,150 C370,130 220,120 80,120" style={{ animationDelay: '0.25s' }} />
                <path className="sig-line" d="M470,190 C350,160 220,130 80,120" style={{ animationDelay: '0.35s' }} />
                <path className="sig-line" d="M430,55 C330,75 210,105 80,120" style={{ animationDelay: '0.45s' }} />
                <path className="sig-line" d="M380,200 C300,170 210,140 80,120" style={{ animationDelay: '0.55s' }} />
                <path className="sig-line" d="M330,35 C280,60 200,95 80,120" style={{ animationDelay: '0.65s' }} />
                <path className="sig-line" d="M300,175 C260,155 190,135 80,120" style={{ animationDelay: '0.75s' }} />
              </g>
              <g>
                <circle cx="540" cy="40" r="5" fill="#2e9c93" opacity="0.85" />
                <circle cx="520" cy="90" r="4" fill="#8fb9c9" />
                <circle cx="505" cy="150" r="6" fill="#2e9c93" opacity="0.85" />
                <circle cx="470" cy="190" r="4" fill="#8fb9c9" />
                <circle cx="430" cy="55" r="4.5" fill="#2e9c93" opacity="0.85" />
                <circle cx="380" cy="200" r="5" fill="#8fb9c9" />
                <circle cx="330" cy="35" r="4" fill="#2e9c93" opacity="0.85" />
                <circle cx="300" cy="175" r="4.5" fill="#8fb9c9" />
                <circle cx="560" cy="140" r="3.5" fill="#2e9c93" opacity="0.85" />
                <circle cx="245" cy="70" r="4" fill="#8fb9c9" />
              </g>
              <circle className="sig-pulse" cx="80" cy="120" r="14" />
              <circle cx="80" cy="120" r="26" fill="none" stroke="#d9a441" opacity="0.4" />
              <circle cx="80" cy="120" r="15" fill="none" stroke="#d9a441" opacity="0.6" />
              <circle cx="80" cy="120" r="6" fill="#d9a441" />
            </svg>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 max-w-md mx-auto mt-8 border border-[#2a3049] rounded-2xl overflow-hidden bg-white/[0.02]">
            <div className="p-4 sm:p-5 text-center border-l border-[#2a3049]">
              <strong className="block font-mono text-2xl sm:text-3xl font-bold text-[#d9a441]">27 يوم</strong>
              <span className="block mt-1 text-xs sm:text-sm text-[#a6adc4] font-medium">دورة تحليل دورية</span>
            </div>
            <div className="p-4 sm:p-5 text-center">
              <strong className="block font-mono text-2xl sm:text-3xl font-bold text-[#d9a441]">0 تعقيد</strong>
              <span className="block mt-1 text-xs sm:text-sm text-[#a6adc4] font-medium">بدون أنظمة تقنية معقدة</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Services Section ---------------- */}
      <section id="services" className="py-20 bg-white border-b border-[#dfe4e0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono text-xs font-bold text-[#2e9c93] uppercase tracking-wider">
              الخدمات
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#10131f] mt-2">
              لماذا تحتاج خدمة تحليل البيانات؟
            </h2>
            <p className="mt-4 text-[#667085] text-base leading-relaxed">
              لأن البيانات الموجودة لديك قد تحتوي على إجابات مهمة: من يشتري؟ لماذا يتوقف؟ أي قناة تسويقية تعمل؟ وأين تضيع الفرص؟
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: Target,
                title: 'تحليل يوضح أين يوجد العميل المناسب',
                desc: 'نحوّل بيانات المبيعات، الحملات، والجمهور إلى مؤشرات واضحة تساعدك على اختيار العملاء الأعلى احتمالًا للشراء.',
              },
              {
                icon: BarChart3,
                title: 'تقارير جاهزة لاتخاذ القرار',
                desc: 'لوحات متابعة مختصرة تعرض الأداء، الفرص، والمخاطر بلغة مفهومة بعيدًا عن التعقيد التقني.',
              },
              {
                icon: Database,
                title: 'تنظيف وتنظيم البيانات المتفرقة',
                desc: 'نجمع الملفات والقوائم من مصادر متعددة، ننظفها، ونبني قاعدة قابلة للبحث والتحليل والاستخدام التجاري.',
              },
              {
                icon: TrendingUp,
                title: 'خطة نمو مبنية على الأرقام',
                desc: 'لا نكتفي بعرض النتائج؛ نقدم توصيات عملية لقنوات التسويق، شرائح العملاء، وأساليب المتابعة المناسبة.',
              },
            ].map((service, idx) => (
              <div
                key={idx}
                id={`service-card-${idx}`}
                className="bg-[#ffffff] border border-[#dfe4e0] rounded-2xl p-6 sm:p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-[#d7ece9] text-[#2e9c93] flex items-center justify-center mb-5">
                  <service.icon className="w-6 h-6 stroke-[1.8]" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#10131f] mb-2">
                  {service.title}
                </h3>
                <p className="text-[#667085] text-sm sm:text-base leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Pricing Section ---------------- */}
      <section id="pricing" className="py-20 bg-[#eef1ef] border-b border-[#dfe4e0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono text-xs font-bold text-[#2e9c93] uppercase tracking-wider">
              الباقات
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#10131f] mt-2">
              اختر الباقة المناسبة لمرحلة مشروعك
            </h2>
            <p className="mt-4 text-[#667085] text-base leading-relaxed">
              إذا كانت بياناتك جاهزة نبدأ بالتحليل الشهري مباشرة، وإذا لم تكن جاهزة نؤسس قاعدة بيانات منظمة تساعدك على النمو.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Plan 1 */}
            <article
              id="plan-monthly"
              className="relative bg-white border-2 border-[#10131f] rounded-3xl p-8 flex flex-col shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div className="inline-flex self-start font-mono text-xs font-bold bg-[#f4e3bd] text-[#b9822a] px-3.5 py-1 rounded-full mb-4">
                باقة شهرية متكررة
              </div>
              <h3 className="font-display font-bold text-xl text-[#10131f]">
                باقة تحليل البيانات الجاهزة
              </h3>
              <p className="mt-2 text-[#667085] text-sm leading-relaxed min-h-[3.5rem]">
                مناسبة لصاحب المشروع الذي يمتلك بيانات جاهزة ويريد تحويلها إلى تقارير وقرارات واضحة.
              </p>

              <div className="flex items-baseline gap-2 mt-4 pb-4 border-b border-[#dfe4e0]">
                <span className="font-mono font-bold text-4xl text-[#10131f]">99$</span>
                <span className="text-[#667085] text-sm font-semibold">/ شهريًا</span>
              </div>

              <ul className="mt-6 space-y-2.5 flex-1">
                {[
                  'تحليل شامل كل 27 يوم',
                  'تنظيف وترتيب البيانات المتوفرة',
                  'تقرير عملي مع توصيات للنمو',
                  'متابعة شهرية للنتائج',
                ].map((feat, i) => (
                  <li key={i} className="flex items-center gap-2.5 bg-[#eef1ef] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#141826]">
                    <CheckCircle2 className="w-4 h-4 text-[#b9822a] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={() => setSelectedPlan('باقة تحليل البيانات الجاهزة (99$/شهريًا)')}
                id="btn-order-monthly"
                className="mt-8 w-full py-3.5 px-6 rounded-xl bg-[#d9a441] hover:bg-[#b9822a] text-[#10131f] font-bold text-center text-sm sm:text-base shadow-md transition-all active:scale-[0.98]"
              >
                اطلب هذه الباقة
              </a>
            </article>

            {/* Plan 2 */}
            <article
              id="plan-setup"
              className="relative bg-white border border-[#dfe4e0] rounded-3xl p-8 flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div className="inline-flex self-start font-mono text-xs font-bold bg-[#d7ece9] text-[#2e9c93] px-3.5 py-1 rounded-full mb-4">
                رسوم تأسيس لمرة واحدة
              </div>
              <h3 className="font-display font-bold text-xl text-[#10131f]">
                باقة تأسيس قاعدة بيانات
              </h3>
              <p className="mt-2 text-[#667085] text-sm leading-relaxed min-h-[3.5rem]">
                مناسبة لمن يحتاج بناء وتنظيم قاعدة بيانات قبل البدء بالتحليل الشهري.
              </p>

              <div className="flex items-baseline gap-2 mt-4 pb-4 border-b border-[#dfe4e0]">
                <span className="font-mono font-bold text-4xl text-[#10131f]">+120$</span>
                <span className="text-[#667085] text-sm font-semibold">/ تأسيس المشروع</span>
              </div>

              <ul className="mt-6 space-y-2.5 flex-1">
                {[
                  'تصميم هيكل قاعدة البيانات',
                  'تنظيم مصادر العملاء والمبيعات',
                  'تجهيز الملفات للتحليل المستمر',
                  'تحليل ومتابعة شهرية للنتائج مع تقرير عملي',
                ].map((feat, i) => (
                  <li key={i} className="flex items-center gap-2.5 bg-[#eef1ef] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#141826]">
                    <CheckCircle2 className="w-4 h-4 text-[#2e9c93] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={() => setSelectedPlan('باقة تأسيس قاعدة بيانات (+120$ تأسيس)')}
                id="btn-order-setup"
                className="mt-8 w-full py-3.5 px-6 rounded-xl bg-white hover:bg-[#f4e3bd] text-[#10131f] border border-[#dfe4e0] font-bold text-center text-sm sm:text-base transition-all active:scale-[0.98]"
              >
                اطلب هذه الباقة
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ---------------- Why Us Section ---------------- */}
      <section id="why" className="py-20 bg-[#10131f] text-[#eef1f6] border-b border-[#2a3049]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5">
              <span className="font-mono text-xs font-bold text-[#d9a441] uppercase tracking-wider">
                طريقة العمل
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#eef1f6] mt-2 leading-snug">
                من ملف بيانات عادي إلى قرار تجاري واضح
              </h2>
              <p className="mt-4 text-[#a6adc4] text-base leading-relaxed">
                نركز على الأسئلة التي تهم نمو مشروعك، ثم نحول النتائج إلى خطة قابلة للتطبيق في التسويق والمبيعات وخدمة العملاء.
              </p>
            </div>

            <div className="md:col-span-7 relative space-y-6">
              {[
                {
                  num: '01',
                  title: 'ترسل لنا ملفاتك أو مصادر بياناتك الحالية',
                  desc: 'Excel، Google Sheets، بيانات المتجر، أو أي قوائم متوفرة لديك — بأي شكل كانت.',
                },
                {
                  num: '02',
                  title: 'نحلل جودة البيانات ونحدد الأسئلة التجارية المهمة',
                  desc: 'نفهم أين تكمن الفجوات، ونركّز التحليل على ما يخدم قرارات النمو الفعلية.',
                },
                {
                  num: '03',
                  title: 'نجهز تقريرًا ولوحة متابعة وتوصيات قابلة للتنفيذ',
                  desc: 'نتائج واضحة تستخدمها مباشرة في التسويق والمبيعات دون تعقيد إضافي.',
                },
              ].map((step, index) => (
                <div
                  key={index}
                  id={`step-card-${index}`}
                  className="flex gap-4 sm:gap-5 bg-[#181d30] border border-[#2a3049] rounded-2xl p-5 sm:p-6 hover:border-[#d9a441]/50 transition-all duration-200"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#10131f] border border-[#d9a441] text-[#d9a441] font-mono font-bold text-lg flex items-center justify-center shrink-0 shadow-inner">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#eef1f6]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[#a6adc4] text-xs sm:text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FAQ Section ---------------- */}
      <section id="faq" className="py-20 bg-white border-b border-[#dfe4e0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="font-mono text-xs font-bold text-[#2e9c93] uppercase tracking-wider">
              الأسئلة الشائعة
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#10131f] mt-2">
              أسئلة يتكرر سؤالنا عنها
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  id={`faq-item-${idx}`}
                  className="border border-[#dfe4e0] rounded-2xl bg-white overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4.5 flex items-center justify-between text-right font-display font-bold text-base text-[#10131f] hover:bg-[#eef1ef]/50 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-mono font-bold text-sm transition-transform duration-200 shrink-0 mr-3 ${
                        isOpen
                          ? 'bg-[#f4e3bd] text-[#b9822a] rotate-45'
                          : 'bg-[#d7ece9] text-[#2e9c93]'
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-[#667085] text-sm leading-relaxed border-t border-[#dfe4e0]/40">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Contact Section ---------------- */}
      <section id="contact" className="py-20 bg-[#10131f] text-[#eef1f6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="md:col-span-5 space-y-4">
              <span className="font-mono text-xs font-bold text-[#2e9c93] uppercase tracking-wider">
                ابدأ الآن
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#eef1f6] leading-snug">
                أرسل بياناتك أو فكرتك وسنقترح لك أول فرصة نمو واضحة
              </h2>
              <p className="text-[#a6adc4] text-base leading-relaxed">
                اجعل التواصل مباشرًا: تملأ طلبًا مختصرًا، ونرد عليك بخطة تحليل أولية تناسب مشروعك وهدفك التجاري.
              </p>

              {selectedPlan && (
                <div className="p-3.5 bg-[#181d30] border border-[#d9a441] rounded-xl text-xs text-[#f4e3bd] font-medium flex items-center justify-between">
                  <span>الباقة المحددة: {selectedPlan}</span>
                  <button
                    onClick={() => setSelectedPlan('')}
                    className="text-xs text-[#a6adc4] hover:text-white underline mr-2"
                  >
                    إلغاء التحديد
                  </button>
                </div>
              )}

              <div className="pt-2">
                <a
                  href="https://wa.me/9647838927373?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B4%D8%AA%D8%B1%D8%A7%D9%83%20%D9%81%D9%8A%20%D8%A5%D8%AD%D8%AF%D9%89%20%D8%A8%D8%A7%D9%82%D8%A7%D8%AA%20%D8%AA%D8%AD%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="direct-wa-button"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#10131f] hover:bg-[#f4e3bd] font-bold text-sm transition-all shadow-md active:scale-95"
                >
                  <Phone className="w-4 h-4 text-[#2e9c93]" />
                  <span>اطلب الباقة مباشرة عبر واتساب</span>
                </a>
              </div>
            </div>

            {/* Right Form */}
            <div className="md:col-span-7">
              <form
                onSubmit={handleFormSubmit}
                id="contact-form"
                className="bg-white text-[#141826] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4"
              >
                <div>
                  <label htmlFor="f-name" className="block text-xs font-bold text-[#10131f] mb-1.5">
                    الاسم الكامل
                  </label>
                  <input
                    id="f-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="اكتب اسمك هنا"
                    className="w-full bg-[#eef1ef] border border-[#dfe4e0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20 transition-all font-medium"
                  />
                </div>

                <div>
                  <label htmlFor="f-type" className="block text-xs font-bold text-[#10131f] mb-1.5">
                    نوع المشروع أو النشاط
                  </label>
                  <input
                    id="f-type"
                    type="text"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    placeholder="شركة، متجر إلكتروني، خدمة، حملة تسويقية..."
                    className="w-full bg-[#eef1ef] border border-[#dfe4e0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20 transition-all font-medium"
                  />
                </div>

                <div>
                  <label htmlFor="f-contact" className="block text-xs font-bold text-[#10131f] mb-1.5">
                    رقم الواتساب أو البريد الإلكتروني
                  </label>
                  <input
                    id="f-contact"
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="078XXXXXXXX أو email@domain.com"
                    className="w-full bg-[#eef1ef] border border-[#dfe4e0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20 transition-all font-medium"
                  />
                </div>

                <div>
                  <label htmlFor="f-goal" className="block text-xs font-bold text-[#10131f] mb-1.5">
                    ما الهدف الذي تريد تحقيقه من تحليل البيانات؟
                  </label>
                  <textarea
                    id="f-goal"
                    rows={3}
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    placeholder="مثال: أريد معرفة العملاء الأكثر ربحية، تحسين أداء الإعلانات، أو تنظيم بيانات المبيعات..."
                    className="w-full bg-[#eef1ef] border border-[#dfe4e0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#d9a441] focus:ring-2 focus:ring-[#d9a441]/20 transition-all font-medium resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  id="submit-contact-btn"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#d9a441] hover:bg-[#b9822a] text-[#10131f] font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-[#d9a441]/25 transition-all active:scale-[0.98]"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>إرسال الطلب عبر واتساب</span>
                </button>

                {formSubmitted && (
                  <p className="text-center text-xs font-bold text-[#2e9c93] mt-2 animate-fadeIn">
                    ✓ تم فتح تطبيق واتساب لإرسال بيانات طلبك بنجاح!
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="bg-[#10131f] text-[#a6adc4] border-t border-[#2a3049] py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center">
              <SumerLogo size="sm" id="footer-logo" className="w-full h-full" />
            </div>
            <div>
              <strong className="block text-white font-display text-sm font-bold">بوابة سومر</strong>
              <p className="text-xs text-[#667085]">تحليل بيانات يقود إلى عملاء حقيقيين وزيادة المبيعات.</p>
            </div>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-mono font-semibold uppercase tracking-wider">
            <li><a href="#home" className="hover:text-[#d9a441] transition-colors">الرئيسية</a></li>
            <li><a href="#services" className="hover:text-[#d9a441] transition-colors">الخدمات</a></li>
            <li><a href="#pricing" className="hover:text-[#d9a441] transition-colors">الباقات</a></li>
            <li><a href="#why" className="hover:text-[#d9a441] transition-colors">لماذا نحن</a></li>
            <li><a href="#faq" className="hover:text-[#d9a441] transition-colors">الأسئلة</a></li>
            <li><a href="#contact" className="hover:text-[#d9a441] transition-colors">تواصل</a></li>
          </ul>
        </div>
        <div className="text-center text-[0.7rem] text-[#667085] mt-6 border-t border-[#2a3049]/50 pt-4">
          © {new Date().getFullYear()} بوابة سومر لتحليل البيانات (Sumer Gate Data Insights). جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  );
}
