import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Globe, 
  Smartphone, 
  BarChart3, 
  ShieldCheck, 
  Truck, 
  Wallet,
  Menu,
  X,
  Play,
  Star,
  Store,
  Layers,
  Languages,
  Loader2,
  MessageCircle
} from 'lucide-react';
import { DashboardPreview } from './components/DashboardPreview';
import { BizzmerceLogo } from './components/Logo';
import { cn } from './lib/utils';
import { translations, Language } from './lib/translations';

// Context for Language
const LanguageContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
  t: typeof translations.en;
}>({
  lang: 'en',
  setLang: () => {},
  t: translations.en
});

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode, key?: React.Key }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-white rounded-3xl md:rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        <div className="p-6 md:p-8 border-b border-charcoal/5 flex items-center justify-between">
          <h3 className="text-xl md:text-2xl font-bold">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-charcoal/5 rounded-full transition-all">
            <X size={20} className="md:w-6 md:h-6" />
          </button>
        </div>
        <div className="p-6 md:p-8">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

const Navbar = ({ onOpenGetStarted }: { onOpenGetStarted: () => void }) => {
  const { lang, setLang, t } = useContext(LanguageContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/70 backdrop-blur-xl shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <BizzmerceLogo />

        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Solutions', 'Pricing', 'Resources'].map((item) => (
            <a 
              key={`nav-${item.toLowerCase()}`} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm font-bold text-charcoal/60 hover:text-charcoal transition-colors"
            >
              {t.nav[item.toLowerCase() as keyof typeof t.nav]}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
            className="flex items-center gap-2 text-sm font-bold text-charcoal/60 hover:text-charcoal px-3 py-2 rounded-full hover:bg-charcoal/5 transition-all"
          >
            <Languages size={18} />
            {lang === 'en' ? 'اردو' : 'English'}
          </button>
          <button className="text-sm font-bold text-charcoal/80 hover:text-charcoal px-4 py-2">{t.nav.login}</button>
          <button 
            onClick={onOpenGetStarted}
            className="bg-charcoal text-white text-sm font-bold px-6 py-2.5 rounded-full hover:opacity-90 transition-all shadow-lg shadow-charcoal/10"
          >
            {t.nav.getStarted}
          </button>
        </div>

        <button className="md:hidden text-charcoal" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-charcoal/5 overflow-hidden mt-4 rounded-2xl shadow-xl absolute top-full left-6 right-6 z-50"
          >
            <div className="flex flex-col p-6 gap-4">
              {['Features', 'Solutions', 'Pricing', 'Resources'].map((item) => (
                <a 
                  key={`mobile-nav-${item.toLowerCase()}`} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-bold text-charcoal/80"
                >
                  {t.nav[item.toLowerCase() as keyof typeof t.nav]}
                </a>
              ))}
              <hr className="border-charcoal/5" />
              <button 
                onClick={() => {
                  setLang(lang === 'en' ? 'ur' : 'en');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 text-lg font-bold text-charcoal/80 py-2"
              >
                <Languages size={20} />
                {lang === 'en' ? 'اردو' : 'English'}
              </button>
              <button 
                onClick={() => {
                  onOpenGetStarted();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-charcoal text-white font-bold py-4 rounded-2xl"
              >
                {t.nav.getStarted}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string, key?: React.Key }) => (
  <motion.div 
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    }}
    className="p-8 rounded-[2.5rem] bg-white border border-charcoal/5 hover:border-lavender hover:shadow-xl hover:shadow-lavender/20 transition-all group cursor-pointer"
  >
    <div className="w-14 h-14 bg-lavender/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
      <Icon className="text-charcoal" size={28} />
    </div>
    <h3 className="text-xl font-bold mb-3 group-hover:text-charcoal/80 transition-colors">{title}</h3>
    <p className="text-charcoal/60 leading-relaxed font-medium">{description}</p>
  </motion.div>
);

const ProblemSolution = () => {
  const { t } = useContext(LanguageContext);
  const problems = [
    { icon: Globe, text: t.problem.p1 },
    { icon: Layers, text: t.problem.p2 },
    { icon: Wallet, text: t.problem.p3 }
  ];

  return (
    <section className="py-24 px-6 bg-charcoal text-white overflow-hidden relative">
      <AnimatedBlob className="top-1/4 left-1/4 w-96 h-96 bg-lavender/10" />
      <AnimatedBlob className="bottom-1/4 right-1/4 w-96 h-96 bg-lavender/5" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-lavender font-bold tracking-widest text-xs uppercase mb-6 block"
            >
              {t.problem.badge}
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mb-8 leading-tight"
            >
              {t.problem.headline}
            </motion.h2>
            
            <div className="space-y-6">
              {problems.map((p, i) => (
                <motion.div 
                  key={`problem-item-${i}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10"
                >
                  <div className="w-10 h-10 rounded-full bg-red-400/20 flex items-center justify-center">
                    <X className="text-red-400" size={18} />
                  </div>
                  <span className="text-lg font-bold text-white/80">{p.text}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mt-12 lg:mt-0"
          >
            <div className="p-8 md:p-12 rounded-3xl md:rounded-[3.5rem] bg-gradient-to-br from-lavender/20 to-transparent border border-white/10 backdrop-blur-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-lavender rounded-2xl md:rounded-3xl flex items-center justify-center shadow-2xl shadow-lavender/20 shrink-0">
                  <Zap className="text-charcoal md:w-8 md:h-8" size={28} />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold">{t.problem.solutionHeadline}</h3>
                  <p className="text-lavender/60 text-lg md:text-xl font-bold">{t.problem.solutionSubheadline}</p>
                </div>
              </div>
              <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8 font-medium">
                {t.problem.solutionDesc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.problem.features.map((item) => (
                  <div key={`solution-feature-${item}`} className="flex items-center gap-2 text-sm font-bold text-white/80">
                    <CheckCircle2 className="text-lavender shrink-0" size={16} />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Counter = ({ value }: { value: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);
  
  // Robustly extract numeric part
  const cleanValue = value.replace(/,/g, '');
  const numericMatch = cleanValue.match(/(\d+\.?\d*)/);
  const numericString = numericMatch ? numericMatch[0] : "0";
  const numericValue = parseFloat(numericString);
  
  const isDecimal = numericString.includes('.');
  const decimalPlaces = isDecimal ? numericString.split('.')[1].length : 0;
  
  // Extract prefix and suffix by splitting at the numeric part
  const parts = cleanValue.split(numericString);
  const prefix = parts[0] || "";
  const suffix = parts[1] || "";

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = numericValue;
    const duration = 2000;
    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(progress * end);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isInView, numericValue]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString(undefined, { 
        minimumFractionDigits: isInView ? decimalPlaces : 0,
        maximumFractionDigits: decimalPlaces 
      })}
      {suffix}
    </span>
  );
};

const AnimatedBlob = ({ className }: { className?: string }) => (
  <motion.div
    animate={{
      scale: [1, 1.1, 1],
      rotate: [0, 90, 0],
      x: [0, 30, 0],
      y: [0, 50, 0],
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }}
    className={cn("absolute rounded-full blur-[120px] pointer-events-none -z-10", className)}
  />
);

const MagneticButton = ({ children, className, onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.35;
    const y = (clientY - (top + height / 2)) * 0.35;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      animate={{ x: position.x, y: position.y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={className}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.button>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - 10,
        y: position.y - 10,
        scale: isPointer ? 1.5 : 1,
        backgroundColor: isPointer ? "rgba(230, 230, 250, 0.4)" : "rgba(26, 26, 26, 0.1)"
      }}
      transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
      className="fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[9999] backdrop-blur-[2px] border border-charcoal/5 hidden md:block"
    />
  );
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isResourceOpen, setIsResourceOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress((currentScroll / totalScroll) * 100);
      setScrollY(currentScroll);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGetStartedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsGetStartedOpen(false);
        setIsSuccess(false);
      }, 2000);
    }, 1500);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className={cn("min-h-screen bg-soft-white selection:bg-lavender selection:text-charcoal font-sans", lang === 'ur' && "font-urdu")}>
        <CustomCursor />
        {/* Scroll Progress Bar */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-1 bg-charcoal z-[100] origin-left"
          style={{ scaleX: scrollProgress / 100 }}
        />

        <Navbar onOpenGetStarted={() => setIsGetStartedOpen(true)} />

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none -z-10">
            <AnimatedBlob className="top-[-10%] left-[-10%] w-[50%] h-[50%] bg-lavender/30" />
            <AnimatedBlob className="bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-lavender/20" />
          </div>

          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.span 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lavender/50 border border-lavender text-charcoal text-xs font-bold uppercase tracking-wider mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-charcoal opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-charcoal"></span>
                </span>
                {t.hero.badge}
              </motion.span>
              
              <div className="overflow-hidden mb-8">
                <motion.h1 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    "text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] gradient-text",
                    lang === 'ur' && "leading-[1.4]"
                  )}
                >
                  {t.hero.headline}
                </motion.h1>
              </div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-2xl text-charcoal/60 max-w-3xl mx-auto mb-12 leading-relaxed font-medium"
              >
                {t.hero.subheadline}
              </motion.p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
                <MagneticButton 
                  onClick={() => setIsGetStartedOpen(true)}
                  className="w-full sm:w-auto bg-charcoal text-white px-10 py-5 rounded-full text-lg font-bold hover:scale-105 transition-all shadow-2xl shadow-charcoal/20 flex items-center justify-center gap-2"
                >
                  {t.hero.ctaPrimary} <ArrowRight size={20} className={lang === 'ur' ? 'rotate-180' : ''} />
                </MagneticButton>
                <MagneticButton 
                  onClick={() => setIsDemoOpen(true)}
                  className="w-full sm:w-auto bg-white text-charcoal border border-charcoal/10 px-10 py-5 rounded-full text-lg font-bold hover:bg-charcoal/5 transition-all flex items-center justify-center gap-2"
                >
                  <Play size={20} fill="currentColor" /> {t.hero.ctaSecondary}
                </MagneticButton>
              </div>
            </motion.div>

            <motion.div
              style={{ 
                y: scrollY * -0.05,
                rotateX: scrollY * 0.01 > 10 ? 10 : scrollY * 0.01
              }}
              className="perspective-1000 hidden md:block"
            >
              <DashboardPreview />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:hidden mt-8"
            >
              <DashboardPreview />
            </motion.div>
          </div>
        </section>

        {/* Problem Solution Section */}
        <ProblemSolution />

        {/* Features Grid */}
        <section id="features" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.features.headline}</h2>
              <p className="text-xl text-charcoal/50 max-w-2xl mx-auto font-medium">
                {t.features.subheadline}
              </p>
            </div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
            >
              {t.features.items.map((item, i) => (
                <FeatureCard 
                  key={`feature-card-${i}`}
                  icon={[Store, Wallet, BarChart3, Truck, Smartphone, ShieldCheck][i]} 
                  title={item.title} 
                  description={item.desc}
                />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Solutions Section */}
        <section id="solutions" className="py-32 px-6 bg-charcoal text-white relative overflow-hidden">
          <AnimatedBlob className="top-0 right-0 w-96 h-96 bg-lavender/10 opacity-30" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.solutions.headline}</h2>
              <p className="text-xl text-white/50 max-w-2xl mx-auto font-medium">
                {t.solutions.subheadline}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.solutions.items.map((item, i) => (
                <motion.div 
                  key={`solution-item-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-lavender/30 transition-all group cursor-pointer"
                >
                  <div className="w-12 h-12 bg-lavender/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all">
                    {[Layers, Smartphone, Store][i] && React.createElement([Layers, Smartphone, Store][i], { size: 24, className: "text-lavender" })}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-lavender transition-colors">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed font-medium">{item.desc}</p>
                  <div className="mt-8 flex items-center gap-2 text-lavender font-bold text-sm opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                    {t.solutions.learnMore} <ArrowRight size={16} className={lang === 'ur' ? 'rotate-180' : ''} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.pricing.headline}</h2>
              <p className="text-xl text-charcoal/50 max-w-2xl mx-auto font-medium">
                {t.pricing.subheadline}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.pricing.tiers.map((tier, i) => (
                <motion.div 
                  key={`pricing-tier-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    "p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] border transition-all",
                    i === 1 ? "bg-charcoal text-white border-charcoal shadow-2xl md:scale-105 z-10" : "bg-white border-charcoal/5"
                  )}
                >
                  <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                  <div className="text-4xl font-bold mb-4">{tier.price}</div>
                  <p className={cn("mb-8 font-medium", i === 1 ? "text-white/60" : "text-charcoal/60")}>{tier.desc}</p>
                  <ul className="space-y-4 mb-10">
                    {tier.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3 text-sm font-bold">
                        <CheckCircle2 className={i === 1 ? "text-lavender" : "text-charcoal"} size={18} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => setIsGetStartedOpen(true)}
                    className={cn(
                      "w-full py-4 rounded-2xl font-bold transition-all",
                      i === 1 ? "bg-lavender text-charcoal hover:opacity-90" : "bg-charcoal text-white hover:bg-charcoal/90"
                    )}
                  >
                    {t.nav.getStarted}
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Resources Section */}
        <section id="resources" className="py-32 px-6 bg-lavender/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.resources.headline}</h2>
              <p className="text-xl text-charcoal/50 max-w-2xl mx-auto font-medium">
                {t.resources.subheadline}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.resources.items.map((item, i) => (
                <motion.div 
                  key={`resource-item-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border border-charcoal/5 hover:shadow-xl transition-all group"
                >
                  <div className="aspect-video bg-charcoal/5 rounded-2xl mb-6 overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/resource-${i}/400/225`} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-charcoal/60 font-medium mb-6">{item.desc}</p>
                  <button 
                    onClick={() => {
                      setSelectedResource(item);
                      setIsResourceOpen(true);
                    }}
                    className="text-charcoal font-bold flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    {lang === 'ur' ? 'مزید پڑھیں' : 'Read More'} <ArrowRight size={18} className={lang === 'ur' ? 'rotate-180' : ''} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* UVP Section */}
        <section className="py-32 px-6 bg-lavender/20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
                {t.uvp.headline} <br />
                <span className="text-charcoal/40">{t.uvp.subheadline}</span>
              </h2>
              <p className="text-2xl text-charcoal/60 mb-12 leading-relaxed font-medium">
                {t.uvp.desc}
              </p>
              <div className="flex items-center justify-center gap-12 flex-wrap opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="flex items-center gap-2 font-bold text-xl"><Zap size={24} /> {t.uvp.fast}</div>
                <div className="flex items-center gap-2 font-bold text-xl"><ShieldCheck size={24} /> {t.uvp.secure}</div>
                <div className="flex items-center gap-2 font-bold text-xl"><Globe size={24} /> {t.uvp.global}</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-32 px-6 border-y border-charcoal/5 relative overflow-hidden bg-white/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-charcoal/5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="py-8 md:py-0"
              >
                <h4 className="text-5xl md:text-6xl font-bold mb-4 tracking-tighter text-charcoal">
                  <Counter value="10,000+" />
                </h4>
                <p className="text-charcoal/40 font-bold uppercase tracking-widest text-xs">{t.social.onboarded}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="py-8 md:py-0"
              >
                <h4 className="text-5xl md:text-6xl font-bold mb-4 tracking-tighter text-charcoal">
                  <Counter value="Rs. 70.9 Billion+" />
                </h4>
                <p className="text-charcoal/40 font-bold uppercase tracking-widest text-xs">{t.social.volume}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="py-8 md:py-0"
              >
                <h4 className="text-5xl md:text-6xl font-bold mb-4 tracking-tighter text-charcoal">
                  <Counter value="99.9%" />
                </h4>
                <p className="text-charcoal/40 font-bold uppercase tracking-widest text-xs">{t.social.uptime}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-40 px-6 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
            <div className="absolute top-0 left-0 w-full h-full bg-lavender opacity-20 blur-[150px]" />
          </div>
          
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight leading-tight">
                {t.cta.headline}
              </h2>
              <p className="text-xl text-charcoal/60 mb-12 max-w-2xl mx-auto font-medium">
                {t.cta.desc}
              </p>
              <button 
                onClick={() => setIsGetStartedOpen(true)}
                className="bg-charcoal text-white px-12 py-6 rounded-full text-xl font-bold hover:scale-105 transition-all shadow-2xl shadow-charcoal/30"
              >
                {t.cta.button}
              </button>
              <p className="mt-8 text-charcoal/40 text-sm font-bold">
                {t.cta.note}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 px-6 bg-charcoal text-white/40 text-sm">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
              <div className="col-span-2">
                <BizzmerceLogo className="mb-6" />
                <p className="max-w-xs leading-relaxed font-medium">
                  {t.footer.desc}
                </p>
              </div>
              <div>
                <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">{t.footer.product}</h5>
                <ul className="space-y-4 font-bold">
                  <li><a href="#features" className="hover:text-white transition-colors">{t.nav.features}</a></li>
                  <li><a href="#solutions" className="hover:text-white transition-colors">{t.nav.solutions}</a></li>
                  <li><a href="#pricing" className="hover:text-white transition-colors">{t.nav.pricing}</a></li>
                  <li><a href="#resources" className="hover:text-white transition-colors">{t.nav.resources}</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">{t.footer.company}</h5>
                <ul className="space-y-4 font-bold">
                  <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">{t.footer.connect}</h5>
                <ul className="space-y-4 font-bold">
                  <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 font-bold">
              <p>{t.footer.rights}</p>
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  {t.footer.status}
                </div>
              </div>
            </div>
          </div>
        </footer>

        {/* Modals */}
        <AnimatePresence>
          <Modal 
            key="get-started-modal"
            isOpen={isGetStartedOpen} 
            onClose={() => setIsGetStartedOpen(false)} 
            title={t.modals.getStarted.title}
          >
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <p className="text-xl font-bold text-charcoal">{t.modals.getStarted.success}</p>
              </div>
            ) : (
              <form onSubmit={handleGetStartedSubmit} className="space-y-6">
                <p className="text-charcoal/60 font-medium mb-8">{t.modals.getStarted.desc}</p>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-charcoal/60 px-2">{t.modals.getStarted.name}</label>
                  <input required type="text" className="w-full bg-charcoal/5 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-lavender transition-all font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-charcoal/60 px-2">{t.modals.getStarted.email}</label>
                  <input required type="email" className="w-full bg-charcoal/5 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-lavender transition-all font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-charcoal/60 px-2">{t.modals.getStarted.store}</label>
                  <input required type="text" className="w-full bg-charcoal/5 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-lavender transition-all font-bold" />
                </div>
                <button 
                  disabled={isSubmitting}
                  className="w-full bg-charcoal text-white py-5 rounded-2xl font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-xl shadow-charcoal/20"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" /> : t.modals.getStarted.submit}
                </button>
              </form>
            )}
          </Modal>

          <Modal 
            key="demo-modal"
            isOpen={isDemoOpen} 
            onClose={() => setIsDemoOpen(false)} 
            title={t.modals.demo.title}
          >
            <div className="aspect-video bg-charcoal rounded-3xl overflow-hidden relative group cursor-pointer">
              <img 
                src="https://picsum.photos/seed/demo/800/450" 
                alt="Demo Thumbnail" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play size={32} fill="currentColor" className="text-charcoal ms-1" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-lg font-bold">{t.modals.demo.desc}</p>
              </div>
            </div>
          </Modal>

          <Modal 
            key="resource-modal"
            isOpen={isResourceOpen} 
            onClose={() => setIsResourceOpen(false)} 
            title={selectedResource?.title || ''}
          >
            <div className="space-y-6">
              <div className="aspect-video rounded-3xl overflow-hidden">
                <img 
                  src={`https://picsum.photos/seed/resource-detail/800/450`} 
                  alt="Resource Detail" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-charcoal/60 leading-relaxed font-medium">
                {selectedResource?.desc}
              </p>
              <div className="p-6 bg-lavender/20 rounded-3xl">
                <h4 className="font-bold mb-2">{lang === 'ur' ? 'اہم نکات' : 'Key Takeaways'}</h4>
                <ul className="space-y-2 text-sm font-medium text-charcoal/70">
                  <li>• {lang === 'ur' ? 'ڈیجیٹل مارکیٹ کو سمجھنا' : 'Understanding the digital landscape'}</li>
                  <li>• {lang === 'ur' ? 'مقامی ادائیگیوں کا بہترین استعمال' : 'Optimizing local payment gateways'}</li>
                  <li>• {lang === 'ur' ? 'کسٹمر انگیجمنٹ کی حکمت عملی' : 'Customer engagement strategies'}</li>
                </ul>
              </div>
              <button 
                onClick={() => setIsResourceOpen(false)}
                className="w-full py-4 bg-charcoal text-white rounded-2xl font-bold"
              >
                {lang === 'ur' ? 'بند کریں' : 'Close'}
              </button>
            </div>
          </Modal>
        </AnimatePresence>

        {/* Floating WhatsApp Button */}
        <a 
          href="https://wa.me/923000000000" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-[90] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center gap-2 group"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <MessageCircle size={28} fill="currentColor" />
          </motion.div>
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">
            {lang === 'ur' ? 'ہم سے بات کریں' : 'Chat with us'}
          </span>
        </a>
      </div>
    </LanguageContext.Provider>
  );
}
