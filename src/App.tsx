import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, Moon, Menu, X, ArrowRight, CheckCircle2, Star, 
  Users, Calendar, TrendingUp, MessageSquare, Phone, 
  Mail, Facebook, Instagram, Award, Briefcase, Gift,
  ChevronLeft, ChevronRight, BarChart3, Globe, ShieldCheck, Check
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { COURSES, REVIEWS, CASE_STUDIES, Course, cn } from './types';
import logo from "./assets/logo.png";

// --- Components ---

const Navbar = ({ isDark, toggleTheme, currentPage, setCurrentPage }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const NavButton = ({ item }: { item: { id: string, label: string } }) => (
    <button
      onClick={() => {
        setCurrentPage(item.id);
        setIsOpen(false);
      }}
      className={cn(
        "text-sm font-bold transition-all hover:text-pg-navy dark:hover:text-pg-blue-light px-5 py-1.5 rounded-full whitespace-nowrap",
        currentPage === item.id 
          ? "bg-pg-navy/10 text-pg-navy dark:text-pg-blue-light" 
          : "text-gray-600 dark:text-gray-300"
      )}
    >
      {item.label}
    </button>
  );

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-4">
      <div className="max-w-4xl mx-auto glass rounded-full flex items-center justify-between px-6 py-2.5 shadow-xl border-white/20">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group shrink-0" 
          onClick={() => setCurrentPage('home')}
        >
          <div className="w-10 h-10 rounded-full overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
  <img 
    src={logo} 
    alt="PrimeGate Logo" 
    className="w-full h-full object-cover"
  />
</div>
          <span className="font-black text-lg tracking-tighter text-pg-dark dark:text-white hidden sm:block">
            PRIMEGATE
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center justify-center gap-1 flex-1 px-4">
          {navItems.map((item) => <NavButton key={item.id} item={item} />)}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-pg-dark" />}
          </button>
          
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="md:hidden absolute top-20 left-4 right-4 glass rounded-3xl p-6 flex flex-col gap-4 shadow-2xl border-white/20"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsOpen(false);
                }}
                className={cn(
                  "text-left text-lg font-bold p-3 rounded-xl transition-all",
                  currentPage === item.id ? "bg-pg-navy text-white" : "text-gray-700 dark:text-gray-200"
                )}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const WHATSAPP_URL = "https://wa.me/923704088948";

const CTAButton = ({ children, className, ...props }: any) => (
  <a 
    href={WHATSAPP_URL}
    target="_blank"
    rel="noreferrer"
    className={cn(
      "inline-flex items-center justify-center gap-2 bg-pg-navy text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:bg-pg-dark transition-all transform hover:scale-105 active:scale-95",
      className
    )}
    {...props}
  >
    {children}
  </a>
);

const CourseCard = ({ course, onSelect }: { course: Course; onSelect: (c: Course) => void }) => (
  <motion.div
    whileHover={{ y: -10, scale: 1.02 }}
    className="group relative bg-white dark:bg-pg-dark/40 rounded-3xl overflow-hidden shadow-xl border border-gray-100 dark:border-white/5"
  >
    <div className="aspect-video overflow-hidden">
      <img 
        src={course.image} 
        alt={course.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-pg-dark dark:text-white">{course.title}</h3>
        <span className="bg-pg-ice/30 text-pg-navy dark:text-pg-blue-light px-3 py-1 rounded-full text-xs font-bold">
          {course.duration}
        </span>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">
        {course.description}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-pg-navy dark:text-pg-blue-light">{course.price}</span>
        <button 
          onClick={() => onSelect(course)}
          className="flex items-center gap-2 bg-pg-navy text-white px-4 py-2 rounded-xl font-medium hover:bg-pg-dark transition-colors"
        >
          View Details <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </motion.div>
);

const CourseDetail = ({ course, onBack }: { course: Course; onBack: () => void }) => (
  <motion.div
    initial={{ opacity: 0, x: 100 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -100 }}
    className="min-h-screen pt-32 pb-20 px-6 max-w-5xl mx-auto"
  >
    <button 
      onClick={onBack}
      className="flex items-center gap-2 text-pg-navy dark:text-pg-blue-light mb-8 font-bold hover:underline"
    >
      <ChevronLeft className="w-5 h-5" /> Back to Library
    </button>

    <div className="grid md:grid-cols-2 gap-12">
      <div>
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full rounded-[32px] shadow-2xl border-4 border-white dark:border-white/10"
          referrerPolicy="no-referrer"
        />
        <div className="mt-8 p-8 glass rounded-[32px]">
          <h4 className="text-xl font-bold mb-6">What you'll master</h4>
          <ul className="space-y-4">
            {course.curriculum.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                <CheckCircle2 className="w-6 h-6 text-pg-teal shrink-0" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col">
        <h1 className="text-4xl md:text-6xl font-black mb-6 text-pg-dark dark:text-white tracking-tighter leading-none">{course.title}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed font-medium">
          {course.details}
        </p>

        <div className="flex items-center gap-6 mb-10">
          <div className="text-4xl font-black text-pg-navy dark:text-pg-blue-light">{course.price}</div>
          <div className="text-gray-400 line-through text-xl">10,000/pkr</div>
          <div className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest">50% OFF</div>
        </div>

        <div className="space-y-4 mb-12">
          <h4 className="font-bold text-lg">Career Outcomes:</h4>
          <div className="grid grid-cols-1 gap-4">
            {course.outcomes.map((outcome, i) => (
              <div key={i} className="flex items-center gap-4 bg-white dark:bg-white/5 p-5 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm">
                <div className="w-10 h-10 bg-pg-ice/30 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-pg-navy dark:text-pg-blue-light" />
                </div>
                <span className="font-bold text-gray-700 dark:text-gray-200">{outcome}</span>
              </div>
            ))}
          </div>
        </div>

        <CTAButton className="w-full py-6 text-2xl">
          Enroll via WhatsApp
        </CTAButton>
        
        <p className="text-center mt-6 text-sm text-gray-500 font-medium">
          * Instant enrollment. 24/7 Support. Lifetime access.
        </p>

        <div className="mt-12 p-8 bg-pg-navy text-white rounded-[32px] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <MessageSquare className="w-20 h-20" />
          </div>
          <p className="text-lg italic font-serif leading-relaxed relative z-10">
            "The best investment you can make is in yourself. Start your journey with PrimeGate today!"
          </p>
        </div>
      </div>
    </div>
  </motion.div>
);

const CaseStudySlider = () => {
  const [index, setIndex] = useState(1);

  const next = () => setIndex((prev) => (prev + 1) % CASE_STUDIES.length);
  const prev = () => setIndex((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div className="flex items-center justify-center w-full max-w-6xl px-4 relative">
        <AnimatePresence mode="popLayout">
          {[-1, 0, 1].map((offset) => {
            const itemIndex = (index + offset + CASE_STUDIES.length) % CASE_STUDIES.length;
            const study = CASE_STUDIES[itemIndex];
            const isCenter = offset === 0;

            return (
              <motion.div
                key={study.id}
                layout
                initial={{ opacity: 0, x: offset * 300, scale: 0.8 }}
                animate={{
                  opacity: isCenter ? 1 : 0.4,
                  x: offset * 350,
                  scale: isCenter ? 1.1 : 0.8,
                  zIndex: isCenter ? 20 : 10,
                }}
                exit={{ opacity: 0, x: offset * 300, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className={cn(
                  "absolute w-80 p-10 rounded-[40px] glass transition-all duration-500",
                  isCenter ? "shadow-[0_20px_50px_rgba(10,65,116,0.3)] border-pg-navy/30 bg-white/20 dark:bg-white/10" : "blur-[2px]"
                )}
              >
                <div className="relative mb-8">
                  <div className="absolute -inset-2 bg-gradient-to-tr from-pg-navy to-pg-teal rounded-full blur-lg opacity-20"></div>
                  <img 
                    src={study.image} 
                    className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-white dark:border-pg-navy relative z-10" 
                    alt={study.name}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-center text-2xl font-black mb-2 tracking-tight">{study.name}</h4>
                <p className="text-center text-sm text-gray-600 dark:text-gray-400 mb-6 font-medium leading-relaxed">{study.story}</p>
                <div className="bg-pg-navy text-white p-4 rounded-2xl text-center shadow-lg">
                  <span className="text-xs font-bold uppercase tracking-widest block mb-1 opacity-70">Monthly Earnings</span>
                  <span className="text-xl font-black">{study.earnings}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      
      <div className="absolute bottom-10 flex gap-4">
        <button onClick={prev} className="p-4 glass rounded-full hover:bg-pg-navy hover:text-white transition-all shadow-lg"><ChevronLeft /></button>
        <button onClick={next} className="p-4 glass rounded-full hover:bg-pg-navy hover:text-white transition-all shadow-lg"><ChevronRight /></button>
      </div>
    </div>
  );
};

const ITPotentialGraph = () => {
  const data = [
    { name: '2021', value: 400 },
    { name: '2022', value: 700 },
    { name: '2023', value: 1200 },
    { name: '2024', value: 2100 },
    { name: '2025', value: 3500 },
  ];

  return (
    <div className="h-[300px] w-full mt-8">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0A4174" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#0A4174" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip />
          <Area type="monotone" dataKey="value" stroke="#0A4174" fillOpacity={1} fill="url(#colorValue)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

const ReferralForm = ({ onSuccess }: { onSuccess: (code: string) => void }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    age: '',
    city: '',
    activeNumber: '',
    email: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/referrals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        onSuccess(data.referralCode);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <label className="text-sm font-medium">Full Name</label>
        <input 
          required
          className="w-full p-4 glass rounded-xl outline-none focus:ring-2 ring-pg-navy"
          value={formData.fullName}
          onChange={e => setFormData({...formData, fullName: e.target.value})}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Father Name</label>
        <input 
          required
          className="w-full p-4 glass rounded-xl outline-none focus:ring-2 ring-pg-navy"
          value={formData.fatherName}
          onChange={e => setFormData({...formData, fatherName: e.target.value})}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Age</label>
        <input 
          required type="number"
          className="w-full p-4 glass rounded-xl outline-none focus:ring-2 ring-pg-navy"
          value={formData.age}
          onChange={e => setFormData({...formData, age: e.target.value})}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">City</label>
        <input 
          required
          className="w-full p-4 glass rounded-xl outline-none focus:ring-2 ring-pg-navy"
          value={formData.city}
          onChange={e => setFormData({...formData, city: e.target.value})}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Active Number (WhatsApp)</label>
        <input 
          required
          className="w-full p-4 glass rounded-xl outline-none focus:ring-2 ring-pg-navy"
          value={formData.activeNumber}
          onChange={e => setFormData({...formData, activeNumber: e.target.value})}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Email Address</label>
        <input 
          required type="email"
          className="w-full p-4 glass rounded-xl outline-none focus:ring-2 ring-pg-navy"
          value={formData.email}
          onChange={e => setFormData({...formData, email: e.target.value})}
        />
      </div>
      <button 
        disabled={loading}
        className="md:col-span-2 bg-pg-navy text-white py-4 rounded-xl font-bold hover:bg-pg-dark transition-all disabled:opacity-50"
      >
        {loading ? 'Generating...' : 'Get My Referral Code'}
      </button>
    </form>
  );
};

const QuoteSection = ({ quote, author, className }: { quote: string, author?: string, className?: string }) => (
  <div className={cn("py-16 px-6 text-center", className)}>
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="relative"
      >
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-8xl text-pg-navy/10 font-serif leading-none">"</div>
        <p className="text-2xl md:text-4xl font-serif italic text-gray-700 dark:text-gray-300 leading-relaxed relative z-10">
          {quote}
        </p>
        {author && (
          <div className="mt-6 font-bold text-pg-navy dark:text-pg-blue-light uppercase tracking-widest text-sm">
            — {author}
          </div>
        )}
      </motion.div>
    </div>
  </div>
);

const SectionHeader = ({ title, subtitle, gradient = true }: { title: string, subtitle?: string, gradient?: boolean }) => (
  <div className="text-center mb-16">
    <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter leading-none">
      {gradient ? (
        <>
          {title.split(' ').slice(0, -1).join(' ')} <span className="text-gradient">{title.split(' ').slice(-1)}</span>
        </>
      ) : title}
    </h2>
    {subtitle && <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">{subtitle}</p>}
  </div>
);

const LearnForFree = ({ referralCode, setReferralCode }: { referralCode: string | null, setReferralCode: (code: string | null) => void }) => (
  <section className="py-32 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full bg-pg-navy/5 dark:bg-pg-navy/20 -skew-y-3 origin-top-left"></div>
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-pg-teal/20 text-pg-teal font-black text-xs uppercase tracking-widest mb-6">
            Exclusive Opportunity
          </span>
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-none">
            Learn For <span className="text-gradient">FREE</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed font-medium">
            We believe that financial barriers shouldn't stop talent. Join our referral program and unlock any course in our library without spending a single Rupee.
          </p>
          
          <div className="space-y-6 mb-10">
            {[
              { title: 'Refer 5 Students', desc: 'Share your unique code with friends and family.' },
              { title: 'They Enroll', desc: 'When they start their journey with PrimeGate.' },
              { title: 'You Get Access', desc: 'Unlock any premium course for 100% free.' },
            ].map((step, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-pg-navy text-white flex items-center justify-center font-black flex-shrink-0 shadow-lg">
                  {i + 1}
                </div>
                <div>
                  <h4 className="font-black text-lg mb-1">{step.title}</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass p-10 md:p-16 rounded-[64px] border-white/30 shadow-2xl bg-white/40 dark:bg-pg-dark/40 backdrop-blur-3xl relative"
        >
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-pg-teal/20 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-pg-navy/20 blur-3xl rounded-full"></div>
          
          <div className="relative z-10">
            {referralCode ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-500/20">
                  <Check className="text-white w-10 h-10" />
                </div>
                <h3 className="text-3xl font-black mb-4">You're Registered!</h3>
                <p className="text-gray-500 mb-10 font-medium">Your unique referral code is ready to share.</p>
                <div className="text-5xl font-mono font-black tracking-[0.2em] text-pg-navy dark:text-pg-blue-light bg-pg-navy/5 p-8 rounded-3xl border-2 border-dashed border-pg-navy/20 mb-10">
                  {referralCode}
                </div>
                <button 
                  onClick={() => setReferralCode(null)}
                  className="text-pg-navy font-black hover:underline underline-offset-8"
                >
                  Register another student
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-black mb-8 text-center tracking-tight">Get Your Referral Code</h3>
                <ReferralForm onSuccess={setReferralCode} />
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// --- Main App ---
export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, selectedCourse]);

  const toggleTheme = () => setIsDark(!isDark);

  const renderContent = () => {
    if (selectedCourse) {
      return <CourseDetail course={selectedCourse} onBack={() => setSelectedCourse(null)} />;
    }

    switch (currentPage) {
      case 'courses':
        return (
          <>
            <section className="pt-40 pb-20 px-6">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-black mb-6 tracking-tighter"
                  >
                    Skill <span className="text-gradient">Library</span>
                  </motion.h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
                    Choose from our selection of high-paying skills and start your journey to independence.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {COURSES.map((course) => (
                    <CourseCard key={course.id} course={course} onSelect={setSelectedCourse} />
                  ))}
                </div>
              </div>
            </section>
            <LearnForFree referralCode={referralCode} setReferralCode={setReferralCode} />
          </>
        );

      case 'about':
        return (
          <section className="pt-32 pb-20 relative overflow-hidden">
            <div className="bg-text-effect top-40 -left-20 rotate-12">PRIMEGATE INSTITUTE SUCCESS EMPOWERMENT</div>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <SectionHeader 
                title="Our Mission" 
                subtitle="Empowering the youth of Pakistan with high-paying digital skills to compete in the global market."
              />
              
              <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                >
                  <h3 className="text-3xl font-black mb-6 tracking-tight">The PrimeGate Story</h3>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    PrimeGate was founded in 2021 with a vision to transform the educational landscape. We noticed that traditional degrees often failed to provide students with the practical skills needed for the modern digital economy.
                  </p>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                    Today, we are a leading institute providing specialized training in Shopify, IT Sales, and Logistics Dispatching, helping thousands of students earn 6-figure incomes from the comfort of their homes.
                  </p>
                  <div className="flex gap-4">
                    <div className="p-4 glass rounded-2xl flex-1 text-center">
                      <div className="text-3xl font-black text-pg-navy">3+ Years</div>
                      <div className="text-xs font-bold text-gray-500 uppercase">Experience</div>
                    </div>
                    <div className="p-4 glass rounded-2xl flex-1 text-center">
                      <div className="text-3xl font-black text-pg-navy">10K+</div>
                      <div className="text-xs font-bold text-gray-500 uppercase">Graduates</div>
                    </div>
                  </div>
                </motion.div>
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                    className="rounded-[48px] shadow-2xl border-8 border-white dark:border-white/10"
                    alt="Our Team"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pg-navy rounded-full flex items-center justify-center text-white p-6 text-center font-bold text-sm shadow-xl">
                    Established in 2021
                  </div>
                </div>
              </div>

              <QuoteSection 
                quote="Education is the most powerful weapon which you can use to change the world." 
                author="Nelson Mandela"
                className="bg-pg-navy/5 rounded-[64px] mb-32"
              />

              {/* Added Sections to About Us */}
              <div className="mb-32">
                <SectionHeader title="Market Potential" subtitle="Why digital skills are the future of work." />
                <div className="p-10 glass rounded-[48px] border-white/30 shadow-2xl bg-white dark:bg-pg-dark/40">
                  <ITPotentialGraph />
                </div>
              </div>

              <div className="mb-32">
                <SectionHeader title="Student Success" subtitle="Real stories from our graduates." />
                <CaseStudySlider />
              </div>

              <div className="mb-32">
                <SectionHeader title="What Students Say" subtitle="Trusted by thousands of students worldwide." />
                <div className="grid md:grid-cols-3 gap-10">
                  {REVIEWS.map((review, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -10 }}
                      className="p-10 glass rounded-[32px] border-white/10 shadow-xl bg-white/5 dark:bg-white/5"
                    >
                      <div className="flex gap-1 mb-6">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 italic font-medium leading-relaxed">"{review.text}"</p>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-pg-navy rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg">
                          {review.name[0]}
                        </div>
                        <div>
                          <div className="font-black text-lg text-pg-dark dark:text-white">{review.name}</div>
                          <div className="text-sm text-pg-navy dark:text-pg-blue-light font-bold uppercase tracking-widest">{review.role}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Work With Us Section */}
              <div className="mb-32">
                <div className="bg-pg-navy rounded-[64px] p-12 md:p-24 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-1/2 h-full bg-pg-teal/10 blur-[120px] rounded-full"></div>
                  <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                      <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-pg-teal font-black text-xs uppercase tracking-widest mb-6">
                        Careers at PrimeGate
                      </span>
                      <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-none">
                        Work With <span className="text-pg-teal">Us</span>
                      </h2>
                      <p className="text-xl text-pg-ice/70 mb-10 leading-relaxed font-medium">
                        Are you passionate about education and technology? Join our mission to empower the next generation of digital experts. We're always looking for talented instructors, mentors, and creative minds.
                      </p>
                      <div className="grid grid-cols-2 gap-6 mb-10">
                        <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                          <div className="text-2xl font-black mb-1">100%</div>
                          <div className="text-xs font-bold text-pg-ice/50 uppercase tracking-widest">Remote Work</div>
                        </div>
                        <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                          <div className="text-2xl font-black mb-1">Global</div>
                          <div className="text-xs font-bold text-pg-ice/50 uppercase tracking-widest">Impact</div>
                        </div>
                      </div>
                      <a 
                        href="https://wa.me/923704088948"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-4 px-10 py-5 bg-white text-pg-navy rounded-2xl font-black text-lg hover:bg-pg-teal hover:text-white transition-all shadow-2xl"
                      >
                        Join the Team <ArrowRight className="w-6 h-6" />
                      </a>
                    </div>
                    <div className="hidden lg:block">
                      <img 
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" 
                        className="rounded-[48px] shadow-2xl border-4 border-white/10"
                        alt="Join our team"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-32">
                {[
                  { title: 'Excellence', desc: 'We strive for the highest standards in our curriculum and teaching methods.', icon: Award },
                  { title: 'Innovation', desc: 'We constantly update our courses to match the latest industry trends.', icon: TrendingUp },
                  { title: 'Integrity', desc: 'Transparency and honesty are at the core of everything we do.', icon: ShieldCheck },
                ].map((val, i) => (
                  <div key={i} className="p-10 glass rounded-[40px] border-white/20 text-center">
                    <val.icon className="w-12 h-12 mx-auto mb-6 text-pg-navy" />
                    <h4 className="text-2xl font-black mb-4 tracking-tight">{val.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400 font-medium">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'contact':
        return (
          <section className="pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6">
              <SectionHeader 
                title="Get In Touch" 
                subtitle="Have questions? We're here to help you start your journey."
              />

              <div className="grid md:grid-cols-2 gap-16 mb-32">
                <div className="space-y-8">
                  <div className="p-8 glass rounded-[40px] border-white/20">
                    <h3 className="text-2xl font-black mb-8 tracking-tight">Contact Information</h3>
                    <div className="space-y-6">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-pg-navy rounded-2xl flex items-center justify-center text-white">
                          <Phone className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Call Us</div>
                          <div className="text-xl font-black">+92 370 4088948</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-pg-navy rounded-2xl flex items-center justify-center text-white">
                          <Mail className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Email Us</div>
                          <div className="text-xl font-black">info@primegate.pk</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-pg-navy rounded-2xl flex items-center justify-center text-white">
                          <Globe className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">Visit Us</div>
                          <div className="text-xl font-black">Lahore, Pakistan</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-pg-navy text-white rounded-[40px] shadow-2xl">
                    <h4 className="text-xl font-black mb-4">Follow Our Journey</h4>
                    <p className="text-pg-ice/60 mb-8 font-medium">Get daily tips and student success stories on our social media.</p>
                    <div className="flex gap-4">
                      <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors"><Facebook /></a>
                      <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors"><Instagram /></a>
                    </div>
                  </div>
                </div>

                <div className="glass p-10 rounded-[48px] border-white/30 shadow-2xl">
                  <h3 className="text-2xl font-black mb-8 tracking-tight">Send a Message</h3>
                  <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Name</label>
                        <input className="w-full p-4 glass rounded-2xl outline-none focus:ring-2 ring-pg-navy" placeholder="Your Name" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Email</label>
                        <input className="w-full p-4 glass rounded-2xl outline-none focus:ring-2 ring-pg-navy" placeholder="Your Email" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Subject</label>
                      <input className="w-full p-4 glass rounded-2xl outline-none focus:ring-2 ring-pg-navy" placeholder="How can we help?" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Message</label>
                      <textarea className="w-full p-4 glass rounded-2xl outline-none focus:ring-2 ring-pg-navy h-32" placeholder="Your Message"></textarea>
                    </div>
                    <button className="w-full py-5 bg-pg-navy text-white rounded-2xl font-black text-lg shadow-xl hover:bg-pg-dark transition-all">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        );

      case 'free':
        return <LearnForFree referralCode={referralCode} setReferralCode={setReferralCode} />;

      default:
        return (
          <>
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-32">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2000" 
                  className="w-full h-full object-cover opacity-20 dark:opacity-10"
                  alt="Hero Background"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-pg-ice/80 via-pg-ice/40 to-transparent dark:from-pg-dark dark:via-pg-dark/80 dark:to-transparent"></div>
                <div className="bg-text-effect top-1/2 -translate-y-1/2 -left-20 -rotate-12">SKILLS FUTURE INDEPENDENCE GROWTH</div>
              </div>

              <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-left"
                >
                  <span className="inline-block px-6 py-2 rounded-full bg-pg-navy text-white font-black text-xs uppercase tracking-[0.2em] mb-8 shadow-[0_0_20px_rgba(10,65,116,0.5)] animate-pulse">
                    International Skill Institute
                  </span>
                  <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
                    Master <span className="text-gradient">Hot Skills</span> From Home
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-12 leading-relaxed font-medium max-w-xl">
                    Join 10,000+ students globally. Learn Shopify, Dispatch, IT Sales, and more. 
                    Start earning 10 Lakh+ monthly.
                  </p>
                  <div className="flex flex-wrap gap-6">
                    <button 
                      onClick={() => setCurrentPage('courses')}
                      className="px-10 py-5 bg-pg-navy text-white rounded-2xl font-black text-xl shadow-2xl hover:bg-pg-dark transition-all transform hover:scale-105 active:scale-95"
                    >
                      Explore Courses
                    </button>
                    <button 
                      onClick={() => setCurrentPage('free')}
                      className="px-10 py-5 glass rounded-2xl font-black text-xl hover:bg-white/20 transition-all border-white/30"
                    >
                      Learn For Free
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2, type: "spring" }}
                  className="relative hidden md:block"
                >
                  <div className="relative z-10">
                    <img 
                      src="https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                      alt="IT Robotic Element"
                      className="w-full h-auto rounded-[64px] shadow-[0_0_50px_rgba(10,65,116,0.2)] border-8 border-white dark:border-white/10"
                      referrerPolicy="no-referrer"
                    />
                    {/* Floating 3D Box Element */}
                    <motion.div
                      animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute -top-10 -right-10 w-32 h-32 glass rounded-3xl flex items-center justify-center shadow-2xl border-white/40"
                    >
                      <BarChart3 className="w-16 h-16 text-pg-navy" />
                    </motion.div>
                  </div>
                  <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-pg-blue-light/20 blur-[80px] rounded-full"></div>
                </motion.div>
              </div>
            </section>

            {/* Stats Section */}
            <section className="relative z-20 py-12 px-6">
              <div className="max-w-6xl mx-auto glass rounded-[40px] py-10 px-8 grid grid-cols-2 md:grid-cols-4 gap-8 shadow-2xl border-white/20 bg-pg-navy/95 text-white">
                {[
                  { label: 'Students Helped', value: '10k+', icon: Users },
                  { label: 'Years Experience', value: '3+', icon: Calendar },
                  { label: 'Success Rate', value: '98%', icon: Award },
                  { label: 'Avg. Earnings', value: '10L+', icon: TrendingUp },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center"
                  >
                    <stat.icon className="w-8 h-8 mx-auto mb-4 text-pg-blue-light" />
                    <div className="text-4xl font-black mb-1 tracking-tighter">{stat.value}</div>
                    <div className="text-pg-ice/60 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Motivational Quote 1 */}
            <QuoteSection 
              quote="The future belongs to those who learn more skills and combine them in creative ways." 
              author="Robert Greene"
            />

            {/* Featured Courses */}
            <section className="py-24 px-6 bg-white/50 dark:bg-white/5">
              <div className="max-w-7xl mx-auto">
                <SectionHeader title="Featured Skills" subtitle="Start your journey with our most popular and high-paying courses." />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {COURSES.slice(0, 3).map((course) => (
                    <CourseCard key={course.id} course={course} onSelect={setSelectedCourse} />
                  ))}
                </div>
                <div className="mt-16 text-center">
                  <button 
                    onClick={() => setCurrentPage('courses')}
                    className="inline-flex items-center gap-2 font-black text-pg-navy dark:text-pg-blue-light hover:underline underline-offset-8 text-xl"
                  >
                    View All Library <ArrowRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </section>

            {/* Learn For Free Teaser */}
            <section className="py-24 px-6">
              <div className="max-w-5xl mx-auto glass p-12 md:p-20 rounded-[64px] border-4 border-pg-navy/10 relative overflow-hidden shadow-2xl bg-pg-navy text-white">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Gift className="w-60 h-60" />
                </div>
                <div className="relative z-10 text-center">
                  <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Want to Learn <span className="text-pg-blue-light">FREE?</span></h2>
                  <p className="text-xl md:text-2xl text-pg-ice/80 mb-12 font-medium leading-relaxed max-w-2xl mx-auto">
                    Join our referral program. Refer 5 students and unlock any premium course for free. Education should be accessible to everyone!
                  </p>
                  <button 
                    onClick={() => setCurrentPage('free')}
                    className="px-12 py-6 bg-white text-pg-navy rounded-2xl font-black text-2xl shadow-2xl hover:bg-pg-ice transition-all transform hover:scale-105 active:scale-95"
                  >
                    Get Started Now
                  </button>
                </div>
              </div>
            </section>

            {/* Market Potential Graph */}
            <section className="py-24 px-6 bg-pg-ice/20 dark:bg-white/5">
              <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-none">Market <span className="text-gradient">Potential</span></h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed font-medium">
                    The digital economy is growing 3x faster than the traditional economy. By mastering these skills, you're positioning yourself at the forefront of the global market.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 glass rounded-2xl">
                      <TrendingUp className="text-pg-navy" />
                      <span className="font-bold">300% Growth in Remote IT Jobs</span>
                    </div>
                    <div className="flex items-center gap-4 p-4 glass rounded-2xl">
                      <Globe className="text-pg-navy" />
                      <span className="font-bold">Access to Global Clients</span>
                    </div>
                  </div>
                </div>
                <div className="p-10 glass rounded-[48px] border-white/30 shadow-2xl bg-white dark:bg-pg-dark/40">
                  <ITPotentialGraph />
                </div>
              </div>
            </section>

            {/* Case Studies */}
            <section className="py-24 px-6">
              <div className="max-w-7xl mx-auto">
                <SectionHeader title="Student Success" subtitle="Real stories from students who transformed their lives with PrimeGate." />
                <CaseStudySlider />
              </div>
            </section>

            {/* Reviews */}
            <section className="py-24 px-6 bg-pg-navy text-white rounded-[64px] mx-6 mb-24 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <Star className="w-96 h-96 absolute -top-20 -left-20" />
              </div>
              <div className="max-w-7xl mx-auto relative z-10">
                <SectionHeader title="Student Reviews" subtitle="What our alumni say about their experience." gradient={false} />
                <div className="grid md:grid-cols-3 gap-10">
                  {REVIEWS.map((review, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -10 }}
                      className="p-10 glass rounded-[32px] border-white/10 shadow-xl bg-white/5"
                    >
                      <div className="flex gap-1 mb-6">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-lg text-pg-ice/80 mb-8 italic font-medium leading-relaxed">"{review.text}"</p>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg">
                          {review.name[0]}
                        </div>
                        <div>
                          <div className="font-black text-lg">{review.name}</div>
                          <div className="text-sm text-pg-blue-light font-bold uppercase tracking-widest">{review.role}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Final Quote */}
            <QuoteSection 
              quote="The best investment you can make is in yourself. Start your journey with PrimeGate today!" 
              author="Warren Buffett"
              className="mb-24"
            />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-pg-ice/10 dark:bg-pg-dark text-pg-dark dark:text-white transition-colors duration-500 font-sans">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage + (selectedCourse?.id || '')}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {renderContent()}
        </motion.main>
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-pg-dark text-white pt-32 pb-12 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pg-navy via-pg-teal to-pg-blue-light"></div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-20 mb-32">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl">
                <span className="text-pg-dark font-black text-3xl">P</span>
              </div>
              <span className="font-black text-3xl tracking-tighter">PRIMEGATE</span>
            </div>
            <p className="text-pg-ice/60 max-w-md leading-relaxed text-lg font-medium">
              PrimeGate International Institute is dedicated to making the youth skillful and independent. 
              We provide practical training in high-demand global skills.
            </p>
            <div className="mt-10">
              <a 
                href="/api/referrals/export" 
                className="text-sm text-pg-ice/40 hover:text-white transition-colors underline underline-offset-4"
              >
                Admin: Download Referral Data (CSV)
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-black text-xl mb-8 tracking-tight">Navigation</h4>
            <ul className="space-y-5 text-pg-ice/60 font-bold">
              <li><button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => setCurrentPage('courses')} className="hover:text-white transition-colors">Courses</button></li>
              <li><button onClick={() => setCurrentPage('portfolio')} className="hover:text-white transition-colors">Portfolio</button></li>
              <li><button onClick={() => setCurrentPage('free')} className="hover:text-white transition-colors">Learn Free</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-xl mb-8 tracking-tight">Connect</h4>
            <ul className="space-y-5 text-pg-ice/60 font-bold">
              <li className="flex items-center gap-4"><Phone className="w-5 h-5 text-pg-blue-light" /> 03704088948</li>
              <li className="flex items-center gap-4"><Mail className="w-5 h-5 text-pg-blue-light" /> uzairansari.pii@gmail.com</li>
              <li className="flex gap-6 mt-10">
                <a href="https://web.facebook.com/profile.php?id=61585772072454" target="_blank" rel="noreferrer" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-white/20 transition-all"><Facebook /></a>
                <a href="https://www.instagram.com/primegate_skills_official/" target="_blank" rel="noreferrer" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-white/20 transition-all"><Instagram /></a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-12 text-center text-pg-ice/30 text-xs font-black uppercase tracking-[0.4em]">
          &copy; {new Date().getFullYear()} PrimeGate International Institute. All rights reserved.
        </div>
      </footer>

      {/* Floating Contact Button */}
      <div className="fixed bottom-10 right-10 z-50">
        <AnimatePresence>
          {showContact && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              className="absolute bottom-24 right-0 w-80 glass p-8 rounded-[40px] shadow-2xl border border-white/30"
            >
              <h4 className="font-black text-2xl mb-6 tracking-tight">Get in Touch</h4>
              <div className="space-y-4">
                <a 
                  href={WHATSAPP_URL} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 p-5 bg-green-500 text-white rounded-2xl hover:bg-green-600 transition-all shadow-lg font-bold"
                >
                  <Phone className="w-6 h-6" /> WhatsApp Only
                </a>
                <a 
                  href="mailto:uzairansari.pii@gmail.com" 
                  className="flex items-center gap-4 p-5 bg-pg-navy text-white rounded-2xl hover:bg-pg-dark transition-all shadow-lg font-bold"
                >
                  <Mail className="w-6 h-6" /> Send Email
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setShowContact(!showContact)}
          className="w-20 h-20 bg-pg-navy text-white rounded-[28px] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95 border-4 border-white/20"
        >
          {showContact ? <X className="w-10 h-10" /> : <MessageSquare className="w-10 h-10" />}
        </button>
      </div>
    </div>
  );
}
