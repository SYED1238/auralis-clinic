import { useState, useEffect, useRef } from 'react'
import { 
  Sun, 
  Moon, 
  ArrowRight, 
  ArrowLeft, 
  Shield, 
  Award, 
  Activity, 
  Heart, 
  Brain, 
  User, 
  X, 
  LogIn, 
  LogOut, 
  CheckCircle, 
  Calendar, 
  Clock, 
  ChevronRight, 
  Menu, 
  FileText,
  Star
} from 'lucide-react'

// Premium Unsplash medical/architecture image placeholders
const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    title: "Advanced Diagnostics Wing",
    category: "Architecture"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    title: "Quantum Resonance Imaging",
    category: "Technology"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    title: "Consultation Suites",
    category: "Comfort"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=800",
    title: "Auralis Wellness Lounge",
    category: "Patient Care"
  }
];

const doctorsData = {
  cardiology: {
    name: "Dr. Catherine Thorne",
    role: "Chief Cardiologist & Cardiovascular Lead",
    bio: "Pioneer in non-invasive clinical diagnostics with over 15 years of surgical excellence at Johns Hopkins.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
    rating: "4.9",
    reviews: "320+",
    stats: [
      { label: "Clinical Surgery Success", val: "99.2%" },
      { label: "Cardio Procedures", val: "4,500+" }
    ]
  },
  neurology: {
    name: "Dr. Marcus Vance",
    role: "Director of Neurology & Neuroscientist",
    bio: "Renowned neuropsychologist focusing on computational neurogenetics and advanced brain mapping technologies.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
    rating: "5.0",
    reviews: "280+",
    stats: [
      { label: "Research Citations", val: "12,000+" },
      { label: "Precision Therapies", val: "1,800+" }
    ]
  },
  pediatrics: {
    name: "Dr. Evelyn Chen",
    role: "Head of Pediatric Medicine & Neonatology",
    bio: "Dedicated pediatric practitioner committed to holistic growth mapping and child development immunology.",
    image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600",
    rating: "4.8",
    reviews: "450+",
    stats: [
      { label: "Family Consultations", val: "8,200+" },
      { label: "Immunization Success", val: "100%" }
    ]
  }
};

function App() {
  // Theme Toggle State (Light by default, check localStorage if saved)
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Navigation states
  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Portal/Booking Modal State
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('cardiology');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Mock Appointment Booking State
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingReason, setBookingReason] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Gallery slider ref
  const galleryRef = useRef(null);

  // Specialists Tabs State
  const [activeTab, setActiveTab] = useState('cardiology');

  // Synchronize darkMode class on document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Gallery scroll utilities
  const scrollGallery = (direction) => {
    if (galleryRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      galleryRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Mock Login Handler
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setLoginError('Please enter both email and password.');
      return;
    }
    // Simulate any email login
    setIsLoggedIn(true);
    setLoginError('');
  };

  // Mock Booking Handler
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime) {
      alert('Please select a date and time.');
      return;
    }
    setBookingConfirmed(true);
  };

  const resetBookingForm = () => {
    setBookingDate('');
    setBookingTime('');
    setBookingReason('');
    setBookingConfirmed(false);
  };

  const openPortalWithDoctor = (docKey) => {
    setSelectedDoctor(docKey);
    setIsPortalOpen(true);
  };

  return (
    <div className="min-h-screen bg-grey-teal dark:bg-dark-bg text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 relative pb-16">
      
      {/* 1. FLOATING NAVIGATION BAR */}
      <nav className="fixed top-4 left-3 right-3 md:top-6 md:left-4 md:right-4 z-40 max-w-6xl mx-auto">
        <div className="nav-glass px-4 py-3.5 md:px-6 md:py-4 rounded-full flex items-center justify-between shadow-2xl relative transition-all duration-300">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-coral-energy flex items-center justify-center animate-pulse-glow">
              <span className="text-white font-bold text-xs tracking-widest">A</span>
            </div>
            <span className="font-display font-extrabold text-lg md:text-xl tracking-wider text-white">
              AURALIS <span className="text-ice-blue">CLINIC</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
            {['home', 'services', 'doctors', 'gallery'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setActiveNav(item)}
                className={`text-slate-200 hover:text-ice-blue capitalize transition-colors duration-200 relative ${
                  activeNav === item ? 'active-nav-link text-ice-blue font-bold' : ''
                }`}
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => setIsPortalOpen(true)}
              className={`text-slate-200 hover:text-ice-blue capitalize transition-colors duration-200 relative ${
                isPortalOpen ? 'active-nav-link text-ice-blue font-bold' : ''
              }`}
            >
              Patient Portal
            </button>
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 rounded-full bg-coral-energy hover:scale-110 active:scale-95 transition-all duration-200 shadow-coral-glow text-white"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Login Pill */}
            <button
              onClick={() => {
                setIsPortalOpen(true);
              }}
              className="hidden sm:flex items-center gap-2 bg-white dark:bg-dark-card hover:bg-ice-blue hover:text-slate-900 transition-all duration-300 text-deep-spruce dark:text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-md"
            >
              <User size={15} />
              {isLoggedIn ? 'Sarah Miller' : 'Portal Login'}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-200"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 mx-2 nav-glass rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-center text-white border border-white/10 animate-float-medium">
            {['home', 'services', 'doctors', 'gallery'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => {
                  setActiveNav(item);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 text-base font-semibold capitalize hover:text-ice-blue ${
                  activeNav === item ? 'text-ice-blue font-bold border-b border-ice-blue/30' : ''
                }`}
              >
                {item}
              </a>
            ))}
            <button
              onClick={() => {
                setIsPortalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="py-2 text-base font-semibold hover:text-ice-blue text-left mx-auto"
            >
              Patient Portal
            </button>
            <button
              onClick={() => {
                setIsPortalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="mt-2 bg-white dark:bg-dark-card text-deep-spruce dark:text-white font-bold py-3 rounded-full shadow-md text-sm flex items-center justify-center gap-2 hover:bg-ice-blue hover:text-slate-950 transition-colors"
            >
              <User size={15} />
              {isLoggedIn ? 'Go to Dashboard' : 'Portal Login'}
            </button>
          </div>
        )}
      </nav>

      {/* spacer to push hero down */}
      <div className="pt-28" id="home"></div>

      {/* 2. HERO SECTION (The Grid Breaker) */}
      <header className="max-w-6xl mx-auto px-4 mt-4 md:mt-8">
        <div className="bg-deep-spruce dark:bg-dark-container rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 md:p-16 text-white shadow-layered dark:shadow-layered-dark relative min-h-[500px] flex flex-col justify-center">
          
          {/* Background wrapper with overflow-hidden to clip gradients */}
          <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden pointer-events-none z-0">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] opacity-60"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-ice-blue/15 rounded-full filter blur-[100px]"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-coral-energy/10 rounded-full filter blur-[80px]"></div>
          </div>

          {/* Grid Layout containing left-text and right-image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
            
            {/* Left Column: Hero Text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-ice-blue font-semibold tracking-widest text-xs uppercase block">
                ✦ Tomorrow's Medicine Today
              </span>
              <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-tight tracking-tight uppercase">
                ADVANCED <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-ice-blue via-teal-300 to-coral-energy">
                  CLINICAL CARE
                </span>
              </h1>
              <p className="text-slate-300 max-w-xl text-base md:text-lg font-light leading-relaxed">
                Welcome to Auralis Clinic. Experience clinical excellence where medical design, custom bio-analytics, and immersive therapies converge to elevate human health.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button 
                  onClick={() => setIsPortalOpen(true)}
                  className="bg-coral-energy text-white hover:scale-105 transition-transform duration-200 px-8 py-4 rounded-full font-bold text-sm shadow-coral-glow flex items-center gap-2 group"
                >
                  Schedule Consultation
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <a 
                  href="#services" 
                  className="border border-white/20 hover:border-ice-blue/60 text-white hover:bg-white/5 transition-all duration-200 px-8 py-4 rounded-full font-bold text-sm flex items-center gap-2"
                >
                  Explore Services
                </a>
              </div>
            </div>

            {/* Right Column: Immersive Clinic Image Card with bobbing animation */}
            <div className="lg:col-span-5 relative hidden lg:block animate-float-slow z-10">
              <div className="relative rounded-[2rem] overflow-hidden border-2 border-white/10 shadow-2xl aspect-[4/3] bg-slate-800/50">
                <img 
                  src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800" 
                  alt="Auralis Clinic Exterior Facade" 
                  className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-ice-blue/20 text-ice-blue border border-ice-blue/30 text-xs font-bold px-3.5 py-1 rounded-full uppercase backdrop-blur-md">
                    Auralis Medical Center
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* THE OVERLAP: Floating pristine white card breaking the bottom-right grid boundary */}
          <div className="mt-12 lg:mt-0 lg:absolute lg:bottom-[-40px] lg:right-12 max-w-sm glassmorphism rounded-3xl p-6 shadow-2xl border-white/50 text-slate-900 dark:text-white group hover:scale-[1.02] transition-transform duration-300 z-20">
            <div className="flex justify-between items-start mb-4">
              <span className="bg-deep-spruce/10 dark:bg-white/10 text-deep-spruce dark:text-ice-blue font-bold text-xs uppercase px-3.5 py-1 rounded-full">
                The Future of Health
              </span>
              {/* Connected active visual pulse */}
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral-energy opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-coral-energy"></span>
              </span>
            </div>
            
            <p className="text-slate-600 dark:text-slate-200 text-sm leading-relaxed mb-4">
              Our clinic utilizes real-time biological telemetry coupled with personalized genetic modeling to diagnose and cure with unprecedented precision.
            </p>
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 dark:text-slate-400 font-mono">Telemetry Active 100%</span>
              {/* Overlapping Coral Floating Arrow button */}
              <button 
                onClick={() => openPortalWithDoctor('neurology')}
                className="p-3 bg-coral-energy text-white rounded-2xl hover:bg-coral-energy/90 hover:scale-110 active:scale-95 transition-all shadow-coral-glow"
                aria-label="View Telemetry"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Floating pill-shaped scroll down indicator */}
        <div className="flex justify-center mt-16 lg:mt-24">
          <a
            href="#services"
            className="flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-coral-energy dark:hover:text-ice-blue transition-colors duration-300 text-xs font-mono tracking-widest uppercase cursor-pointer"
          >
            Scroll Down
            <div className="w-6 h-10 rounded-full border-2 border-slate-400 dark:border-slate-600 flex justify-center p-1.5">
              <div className="w-1.5 h-1.5 bg-coral-energy dark:bg-ice-blue rounded-full animate-bounce"></div>
            </div>
          </a>
        </div>
      </header>

      {/* 3. BENTO-BOX INFO CARDS */}
      <section className="max-w-6xl mx-auto px-4 mt-20" id="services">
        <div className="space-y-4 text-center mb-12">
          <span className="text-coral-energy font-mono tracking-widest text-xs uppercase">
            ✦ Clinical Architecture & Philosophy
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl uppercase text-deep-spruce dark:text-white">
            Designed to Heal
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            Integrating advanced therapy tools, custom diagnostics, and stunning architectural layout blocks for therapeutic relaxation.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Bento Card: Our Philosophy */}
          <div className="col-span-1 md:col-span-7 bg-white dark:bg-dark-container rounded-3xl p-8 shadow-layered dark:shadow-layered-dark border border-white/50 dark:border-white/5 flex flex-col justify-between group hover:scale-[1.01] transition-transform duration-300">
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-[#0A4D4A]/10 dark:bg-white/10 flex items-center justify-center text-deep-spruce dark:text-ice-blue">
                <Shield size={22} />
              </div>
              <h3 className="font-display font-bold text-2xl text-deep-spruce dark:text-white">Our Philosophy</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                Empathetic care backed by digital telemetry. We believe that clinical treatment should not feel sterile. By wrapping high-tech treatments inside modern spaces and comfortable hospitality, we promote cellular recovery and psychological tranquility.
              </p>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button 
                onClick={() => setIsPortalOpen(true)}
                className="text-sm font-bold text-deep-spruce dark:text-ice-blue hover:text-coral-energy flex items-center gap-1 group/btn"
              >
                Learn Our Protocols
                <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
              <span className="text-xs font-mono text-slate-400">EST. 2018</span>
            </div>
          </div>

          {/* Right Bento Card: Specialized Care (Elevated higher, deeper shadows, ice blue details) */}
          <div className="col-span-1 md:col-span-5 bg-deep-spruce dark:bg-[#1E293B] rounded-3xl p-8 text-white shadow-[0_30px_60px_-15px_rgba(0,229,255,0.25)] dark:shadow-layered-dark border-t-2 border-ice-blue relative flex flex-col justify-between group md:scale-105 z-10 transition-transform duration-300">
            
            {/* Ice Blue ambient radial gradient */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-ice-blue/10 rounded-full filter blur-2xl pointer-events-none"></div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div className="w-12 h-12 rounded-2xl bg-ice-blue/20 flex items-center justify-center text-ice-blue">
                  <Activity size={22} className="animate-pulse" />
                </div>
                <span className="text-xs bg-ice-blue/15 text-ice-blue font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Accredited Lead
                </span>
              </div>
              
              <h3 className="font-display font-bold text-2xl uppercase tracking-tight">Specialized Care</h3>
              
              <p className="text-slate-300 text-sm leading-relaxed">
                Ranked #1 in patient recovery diagnostics. Offering premium access to cardiology diagnostics, structural neuro-telemetry, and children’s immunobiology.
              </p>

              {/* Success metrics */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div>
                  <span className="block text-xl font-extrabold text-ice-blue">99.4%</span>
                  <span className="text-xs text-slate-400">Diagnosis Accuracy</span>
                </div>
                <div>
                  <span className="block text-xl font-extrabold text-coral-energy">35+</span>
                  <span className="text-xs text-slate-400">Laureate Surgeons</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={() => {
                  const el = document.getElementById('doctors');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-ice-blue text-slate-900 font-extrabold py-3.5 px-6 rounded-2xl text-xs uppercase tracking-wider hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-ice-glow"
              >
                Meet Specialists
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Sub-Grid Cards */}
      <section className="max-w-6xl mx-auto px-4 mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-dark-container p-6 rounded-3xl shadow-md border border-white/50 dark:border-white/5 hover:translate-y-[-4px] transition-transform duration-300">
            <Heart className="text-coral-energy mb-4" size={32} />
            <h4 className="font-display font-bold text-lg text-deep-spruce dark:text-white mb-2">Cardiology Wing</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Complete cardiovascular mapping, custom micro-valve surgical therapies, and real-time arrhythmia telemetry.
            </p>
          </div>
          <div className="bg-white dark:bg-dark-container p-6 rounded-3xl shadow-md border border-white/50 dark:border-white/5 hover:translate-y-[-4px] transition-transform duration-300">
            <Brain className="text-ice-blue mb-4" size={32} />
            <h4 className="font-display font-bold text-lg text-deep-spruce dark:text-white mb-2">Computational Neurology</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Neurological mapping, targeted cognitive restoration programs, and genomic neuro-diagnostics.
            </p>
          </div>
          <div className="bg-white dark:bg-dark-container p-6 rounded-3xl shadow-md border border-white/50 dark:border-white/5 hover:translate-y-[-4px] transition-transform duration-300">
            <User className="text-[#00B4D8] mb-4" size={32} />
            <h4 className="font-display font-bold text-lg text-deep-spruce dark:text-white mb-2">Precision Pediatrics</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Child developmental charting, neonatal metabolic analysis, and advanced childhood immunotherapy protocols.
            </p>
          </div>
        </div>
      </section>

      {/* 4. IMMERSIVE MEDIA GALLERY */}
      <section className="max-w-6xl mx-auto px-4 mt-24" id="gallery">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="space-y-2">
            <span className="text-coral-energy font-mono tracking-widest text-xs uppercase">
              ✦ Inside Auralis Clinic
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl uppercase text-deep-spruce dark:text-white">
              Therapeutic Interiors
            </h2>
          </div>
          
          {/* Gallery navigation controls */}
          <div className="flex gap-2">
            <button
              onClick={() => scrollGallery('left')}
              className="p-3 bg-white dark:bg-dark-container text-slate-800 dark:text-slate-100 hover:bg-ice-blue hover:text-slate-900 rounded-full shadow-md border border-slate-200/50 dark:border-white/5 transition-colors"
              aria-label="Scroll Left"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => scrollGallery('right')}
              className="p-3 bg-white dark:bg-dark-container text-slate-800 dark:text-slate-100 hover:bg-ice-blue hover:text-slate-900 rounded-full shadow-md border border-slate-200/50 dark:border-white/5 transition-colors"
              aria-label="Scroll Right"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable Gallery container */}
        <div 
          ref={galleryRef}
          className="flex gap-6 overflow-x-auto no-scrollbar py-4 px-2"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {galleryImages.map((img) => (
            <div 
              key={img.id}
              className="flex-shrink-0 w-[300px] sm:w-[350px] relative rounded-[2rem] overflow-hidden shadow-layered dark:shadow-layered-dark bg-white dark:bg-dark-container p-3 group border border-white/30 dark:border-white/5"
              style={{ scrollSnapAlign: 'start' }}
            >
              {/* Image with zoom effect */}
              <div className="overflow-hidden rounded-2xl h-[260px] relative">
                <img 
                  src={img.url} 
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-80 pointer-events-none"></div>
                
                {/* Category tag */}
                <span className="absolute top-4 left-4 text-xs font-bold text-white bg-slate-900/60 px-3.5 py-1 rounded-full backdrop-blur-md">
                  {img.category}
                </span>
              </div>

              {/* Title info */}
              <div className="pt-4 pb-2 px-2 flex justify-between items-center">
                <div>
                  <h4 className="font-display font-bold text-base text-deep-spruce dark:text-white uppercase tracking-tight">
                    {img.title}
                  </h4>
                  <span className="text-xs text-slate-400 font-mono">Premium Facility Wing</span>
                </div>

                {/* Overlapping small detached floating button */}
                <button
                  onClick={() => setIsPortalOpen(true)}
                  className="p-3 bg-white hover:bg-coral-energy text-slate-900 hover:text-white rounded-full shadow-md hover:scale-105 active:scale-95 transition-all absolute bottom-5 right-5 z-20 border border-slate-100"
                  aria-label="View Details"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SPECIALIST TABS & PROFILE CARDS */}
      <section className="max-w-6xl mx-auto px-4 mt-24" id="doctors">
        <div className="space-y-4 text-center mb-12">
          <span className="text-coral-energy font-mono tracking-widest text-xs uppercase">
            ✦ Certified Clinical Staff
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl uppercase text-deep-spruce dark:text-white">
            Lead Medical Specialists
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            Connect with board-certified clinical leads practicing at the forefront of digital healthcare protocols.
          </p>
        </div>

        {/* Tab Controls (Ice Blue indicators) */}
        <div className="flex justify-center mb-12 px-2">
          <div className="bg-white dark:bg-dark-container p-1.5 rounded-full shadow-layered dark:shadow-layered-dark border border-white/55 dark:border-white/5 flex gap-1 overflow-x-auto no-scrollbar max-w-full">
            {Object.keys(doctorsData).map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`px-5 py-2 rounded-full font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 ${
                  activeTab === tabKey
                    ? 'bg-deep-spruce dark:bg-ice-blue text-white dark:text-slate-900 shadow-md scale-105'
                    : 'text-slate-600 dark:text-slate-400 hover:text-deep-spruce dark:hover:text-slate-200'
                }`}
              >
                {tabKey.charAt(0).toUpperCase() + tabKey.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content: Doctor Profile Card layout featuring custom Glassmorphism and overlaps */}
        <div className="max-w-4xl mx-auto">
          {Object.entries(doctorsData).map(([key, doc]) => {
            if (activeTab !== key) return null;
            return (
              <div 
                key={key} 
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white dark:bg-dark-container p-5 sm:p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-layered dark:shadow-layered-dark border border-white/50 dark:border-white/5 relative overflow-hidden animate-float-slow"
              >
                {/* Visual tech grid in container */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00e5ff03_1px,transparent_1px),linear-gradient(to_bottom,#00e5ff03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

                {/* Doctor Image Panel with custom border decorations */}
                <div className="col-span-1 lg:col-span-5 relative">
                  <div className="aspect-square sm:aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative border-2 border-ice-blue/20">
                    <img 
                      src={doc.image} 
                      alt={doc.name} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Glass-doctor absolute overlap tag */}
                    <div className="absolute bottom-4 left-4 right-4 glass-doctor p-3 rounded-2xl flex items-center justify-between text-white">
                      <div>
                        <span className="block text-xs uppercase text-slate-300 font-mono">Reviews Rating</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Star size={12} className="text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-bold text-white">{doc.rating} ({doc.reviews})</span>
                        </div>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-ice-blue/20 flex items-center justify-center text-ice-blue font-bold text-xs uppercase">
                        OK
                      </div>
                    </div>
                  </div>
                </div>

                {/* Doctor Bio and Interactive booking link */}
                <div className="col-span-1 lg:col-span-7 space-y-6 relative z-10 lg:pl-4">
                  <div>
                    <span className="text-coral-energy font-mono tracking-widest text-xs uppercase block mb-1">
                      {doc.role}
                    </span>
                    <h3 className="font-display font-extrabold text-3xl md:text-4xl text-deep-spruce dark:text-white uppercase tracking-tight">
                      {doc.name}
                    </h3>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed font-light">
                    {doc.bio}
                  </p>

                  {/* Dynamic stats list */}
                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100 dark:border-slate-800">
                    {doc.stats.map((stat, idx) => (
                      <div key={idx} className="space-y-1">
                        <span className="block text-2xl font-black text-deep-spruce dark:text-ice-blue">
                          {stat.val}
                        </span>
                        <span className="block text-xs text-slate-400">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Overlapping Booking trigger button */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => openPortalWithDoctor(key)}
                      className="bg-deep-spruce dark:bg-ice-blue hover:bg-coral-energy dark:hover:bg-coral-energy text-white dark:text-slate-900 hover:text-white transition-all duration-300 px-6 py-3.5 rounded-2xl font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 group w-full sm:w-auto justify-center text-center"
                    >
                      Book Consultation with {doc.name.split(' ')[1]}
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. PATIENT PORTAL INTERACTIVE MODAL */}
      {isPortalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            onClick={() => setIsPortalOpen(false)}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity duration-300"
          ></div>

          {/* Modal Container */}
          <div className="bg-white dark:bg-dark-container rounded-[2rem] md:rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl relative border border-white/40 dark:border-white/10 z-10 transition-all duration-300 animate-float-medium">
            
            {/* Header decor bar */}
            <div className="h-2 bg-gradient-to-r from-ice-blue via-teal-400 to-coral-energy w-full"></div>

            {/* Modal Content */}
            <div className="p-5 sm:p-6 md:p-8">
              
              {/* Close Button */}
              <button 
                onClick={() => setIsPortalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                aria-label="Close Portal"
              >
                <X size={16} />
              </button>

              {/* Toggle logged in state just for mocking portal features */}
              {!isLoggedIn ? (
                /* LOGIN SCREEN */
                <div className="space-y-6">
                  <div className="text-center space-y-2">
                    <span className="text-coral-energy font-mono tracking-widest text-xs uppercase">
                      Secure Authentication
                    </span>
                    <h3 className="font-display font-extrabold text-2xl uppercase text-deep-spruce dark:text-white">
                      Patient Portal
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-400">
                      Enter credentials below to view medical charts, telemetry reports, and schedule surgeries.
                    </p>
                  </div>

                  <form onSubmit={handleLoginSubmit} className="space-y-4 max-w-sm mx-auto">
                    {loginError && (
                      <div className="p-3 bg-red-100/60 dark:bg-red-950/30 text-red-600 dark:text-red-400 rounded-xl text-xs text-center font-bold">
                        {loginError}
                      </div>
                    )}
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                        Clinical Email ID
                      </label>
                      <input 
                        type="email" 
                        placeholder="patient@auralis.clinic"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-slate-700 px-4 py-3 rounded-2xl text-sm focus:outline-none focus:border-ice-blue text-slate-800 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">
                        Access Key / Password
                      </label>
                      <input 
                        type="password" 
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-slate-700 px-4 py-3 rounded-2xl text-sm focus:outline-none focus:border-ice-blue text-slate-800 dark:text-white"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-coral-energy text-white font-bold py-3.5 rounded-2xl hover:scale-105 active:scale-95 transition-all text-sm uppercase shadow-coral-glow flex items-center justify-center gap-2"
                    >
                      <LogIn size={15} />
                      Authenticate
                    </button>
                  </form>

                  <div className="text-center pt-4 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-xs text-slate-400">
                      Demo Account: Use any email and password to access the portal dashboard.
                    </p>
                  </div>
                </div>
              ) : (
                /* PATIENT PORTAL INTERACTIVE DASHBOARD */
                <div className="space-y-6">
                  
                  {/* Dashboard header info */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-ice-blue/20 flex items-center justify-center text-ice-blue font-bold">
                        SM
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-base text-deep-spruce dark:text-white">Sarah Miller</h4>
                        <span className="text-xs text-slate-400">Patient ID: AUR-2026-982</span>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setIsLoggedIn(false)}
                      className="text-xs font-bold text-slate-400 hover:text-coral-energy flex items-center gap-1"
                      title="Log Out"
                    >
                      <LogOut size={14} />
                      Exit
                    </button>
                  </div>

                  {/* Telemetry charts summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-slate-50 dark:bg-dark-card p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <span className="block text-xs text-slate-400 font-mono">HEART RATE</span>
                      <span className="block text-lg font-black text-coral-energy mt-0.5">72 BPM</span>
                      <span className="text-[10px] text-green-500 font-bold">✓ Stable / Optimal</span>
                    </div>
                    <div className="bg-slate-50 dark:bg-dark-card p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <span className="block text-xs text-slate-400 font-mono">BLOOD PRESSURE</span>
                      <span className="block text-lg font-black text-ice-blue mt-0.5">120/80 mmHg</span>
                      <span className="text-[10px] text-green-500 font-bold">✓ Optimal Range</span>
                    </div>
                    <div className="bg-slate-50 dark:bg-dark-card p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <span className="block text-xs text-slate-400 font-mono">NEXT TELEMETRY</span>
                      <span className="block text-lg font-black text-purple-400 mt-0.5">Oct 12, 2026</span>
                      <span className="text-[10px] text-slate-500 font-bold">In-person Suite</span>
                    </div>
                  </div>

                  {/* Tab-driven Booking Confirmation */}
                  {bookingConfirmed ? (
                    <div className="p-6 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800/40 rounded-3xl text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mx-auto">
                        <CheckCircle size={24} />
                      </div>
                      <div>
                        <h5 className="font-display font-bold text-lg text-green-800 dark:text-green-300">Appointment Requested</h5>
                        <p className="text-xs text-green-600 dark:text-green-400/80 mt-1 max-w-md mx-auto">
                          Your telemetry consultation request with Dr. {selectedDoctor.charAt(0).toUpperCase() + selectedDoctor.slice(1)} has been logged. Our concierge team will reach out to synchronize credentials.
                        </p>
                      </div>
                      <div className="p-3 bg-white dark:bg-dark-container rounded-2xl inline-block text-xs text-slate-500 space-x-4">
                        <span><strong>Date:</strong> {bookingDate}</span>
                        <span><strong>Time:</strong> {bookingTime}</span>
                      </div>
                      <div>
                        <button
                          onClick={resetBookingForm}
                          className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all"
                        >
                          Request Another Appointment
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* APPOINTMENT REQUEST FORM */
                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <h5 className="font-display font-bold text-sm text-deep-spruce dark:text-white uppercase tracking-wider">
                        Request Telemetry Appointment
                      </h5>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs text-slate-400 font-mono mb-1">Select Doctor</label>
                          <select
                            value={selectedDoctor}
                            onChange={(e) => setSelectedDoctor(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-slate-700 px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:border-ice-blue text-slate-800 dark:text-white"
                          >
                            <option value="cardiology">Dr. Catherine Thorne (Cardio)</option>
                            <option value="neurology">Dr. Marcus Vance (Neuro)</option>
                            <option value="pediatrics">Dr. Evelyn Chen (Pediatrics)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-slate-400 font-mono mb-1">Preferred Date</label>
                          <input
                            type="date"
                            required
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-slate-700 px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:border-ice-blue text-slate-800 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs text-slate-400 font-mono mb-1">Preferred Time</label>
                          <input
                            type="time"
                            required
                            value={bookingTime}
                            onChange={(e) => setBookingTime(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-slate-700 px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:border-ice-blue text-slate-800 dark:text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-slate-400 font-mono mb-1">Symptoms or Reason for Visit</label>
                        <textarea
                          placeholder="arrhythmia, regular checkup, genetic report check..."
                          rows={2}
                          value={bookingReason}
                          onChange={(e) => setBookingReason(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-slate-700 px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-ice-blue text-slate-800 dark:text-white"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-ice-blue hover:bg-coral-energy text-slate-900 hover:text-white font-bold py-3.5 rounded-2xl transition-all text-xs uppercase tracking-wider shadow-md"
                      >
                        Submit Telemetry Request
                      </button>
                    </form>
                  )}

                  {/* Mock Records download */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <h5 className="font-display font-bold text-xs text-deep-spruce dark:text-white uppercase tracking-wider mb-2">
                      Recent Test Telemetries
                    </h5>
                    <div className="flex flex-col gap-2">
                      <div className="bg-slate-50 dark:bg-dark-card p-3 rounded-xl flex items-center justify-between border border-slate-100 dark:border-slate-800 text-xs">
                        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                          <FileText size={14} className="text-ice-blue" />
                          <span>Cardiovascular_Telemetry_Report_05-2026.pdf</span>
                        </div>
                        <a 
                          href="#" 
                          onClick={(e) => { e.preventDefault(); alert("Telemetry report downloaded successfully (mock).") }}
                          className="text-ice-blue hover:text-coral-energy font-bold"
                        >
                          Download
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-4 mt-32 border-t border-slate-350 dark:border-slate-800 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-coral-energy flex items-center justify-center">
                <span className="text-white font-bold text-xs">A</span>
              </div>
              <span className="font-display font-extrabold text-lg tracking-wider text-deep-spruce dark:text-white">
                AURALIS <span className="text-coral-energy dark:text-ice-blue">CLINIC</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Pioneering cellular therapeutics, structural telemetry modeling, and hospital design for optimal patient healing parameters.
            </p>
          </div>

          <div>
            <h5 className="font-display font-bold text-sm text-deep-spruce dark:text-white uppercase tracking-wider mb-4">
              Quick Links
            </h5>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li><a href="#home" className="hover:text-coral-energy transition-colors">Home Navigation</a></li>
              <li><a href="#services" className="hover:text-coral-energy transition-colors">Clinical Philosophy</a></li>
              <li><a href="#doctors" className="hover:text-coral-energy transition-colors">Specialist Care</a></li>
              <li><a href="#gallery" className="hover:text-coral-energy transition-colors">Facility Interior</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-display font-bold text-sm text-deep-spruce dark:text-white uppercase tracking-wider mb-4">
              Hours of Care
            </h5>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <li>Mon - Fri: 08:00 - 20:00</li>
              <li>Saturday: 09:00 - 18:00</li>
              <li>Sunday: Emergency Only</li>
            </ul>
          </div>

          <div>
            <h5 className="font-display font-bold text-sm text-deep-spruce dark:text-white uppercase tracking-wider mb-4">
              Stay Synchronized
            </h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
              Subscribe to our advanced health newsletter.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="your@email.com" 
                className="bg-white dark:bg-dark-container border border-slate-200 dark:border-slate-800 px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:border-ice-blue text-slate-800 dark:text-white w-full"
              />
              <button 
                onClick={() => alert("Subscribed! Thank you for staying synchronized.")}
                className="bg-coral-energy hover:scale-105 active:scale-95 text-white font-bold px-4 rounded-xl text-xs uppercase transition-all"
              >
                Send
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 border-t border-slate-100 dark:border-slate-900 pt-6">
          <p>© {new Date().getFullYear()} Auralis Clinic. All rights reserved.</p>
          <div className="flex gap-4 mt-2 sm:mt-0 font-mono">
            <a href="#" className="hover:text-coral-energy transition-colors">Privacy Key</a>
            <a href="#" className="hover:text-coral-energy transition-colors">Telemetry License</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
