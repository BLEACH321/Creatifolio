"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Laptop, Tablet, Smartphone, Code, Save, Zap, Image as ImageIcon, Video, FileText, Share2, Plus, Type, User, Layout, Wand2, Paintbrush, FileCode2, Sparkles, Send, CheckCircle2, Rocket, RefreshCw, X, ArrowRight, Play, ShieldAlert, Monitor, ArrowUpRight, Github, Twitter, Linkedin, ExternalLink, Package, Gem, Check, LayoutDashboard, Search, HelpCircle, Layers, Eye, Globe, ShieldCheck } from "lucide-react";
import { addTransaction, getUserTransactionForPlan, getUnacknowledgedApprovedTransactions, acknowledgeTransaction, Transaction } from "../services/transactionService";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TemplateCard, { TemplateThumbnail } from "../components/TemplateCard";
import { getTemplates, recommendTemplates } from "../services/templateService";
import { Template, MOCK_TEMPLATES } from "../utils/mockTemplates";
import Image from "next/image";

export default function Home() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [profession, setProfession] = useState("Developer");
  const [stylePref, setStylePref] = useState<'minimal' | 'modern' | 'creative' | 'bold' | 'glassmorphism'>("modern");
  
  // AI recommendation state
  const [recommendedList, setRecommendedList] = useState<Template[]>([]);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const professionsList = [
    "Developer",
    "Designer",
    "Photographer",
    "Freelancer",
    "Student",
    "Business",
    "UI/UX",
    "Agency",
    "Creative",
    "Personal Branding"
  ];

  const stylePills: { label: string; value: typeof stylePref }[] = [
    { label: "Modern", value: "modern" },
    { label: "Minimalist", value: "minimal" },
    { label: "Creative", value: "creative" },
    { label: "Bold & Loud", value: "bold" },
    { label: "Glassmorphism", value: "glassmorphism" }
  ];

  const handleAISearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSearching(true);
    setTimeout(() => {
      const results = recommendTemplates(name, profession, stylePref);
      setRecommendedList(results);
      setIsSearching(false);
      setShowRecommendations(true);
    }, 900);
  };

  const triggerQuickSearch = (letter: string) => {
    setName(letter + "smith");
    setIsSearching(true);
    setTimeout(() => {
      const results = recommendTemplates(letter + "smith", "Developer", "modern");
      setRecommendedList(results);
      setIsSearching(false);
      setShowRecommendations(true);
    }, 600);
  };

  // Launch editor with filled details
  const startGenerating = (template: Template) => {
    const query = new URLSearchParams({
      templateId: template.id,
      name: name || "Alex Smith",
      profession: profession || template.profession,
      style: stylePref || template.style
    });
    router.push(`/editor?${query.toString()}`);
  };

  // Static showcase templates
  const [allTemplates, setAllTemplates] = useState<Template[]>(MOCK_TEMPLATES);

  useEffect(() => {
    setAllTemplates(getTemplates());
  }, []);

  const showcaseTemplates = useMemo(() => {
    return allTemplates.slice(0, 3);
  }, [allTemplates]);

  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showPendingModal, setShowPendingModal] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [approvedTransactions, setApprovedTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const userSession = localStorage.getItem('ss_creatives_user');
    const email = userSession ? JSON.parse(userSession).email : undefined;
    const unacknowledged = getUnacknowledgedApprovedTransactions(email);
    if (unacknowledged.length > 0) {
      setApprovedTransactions(unacknowledged);
    }
  }, []);

  const handlePlanClick = (planName: string) => {
    setLoadingPlan(planName);
    setSelectedPlan(planName);
    setTimeout(() => {
      setLoadingPlan(null);
      if (planName === "Free") {
        localStorage.setItem('ss_creatives_plan', 'Free');
        router.push(`/signup?plan=free`);
      } else {
        const savedPlan = localStorage.getItem('ss_creatives_plan');
        if (savedPlan === planName || savedPlan === "Unlimited") {
          router.push(`/signup?plan=${planName.toLowerCase()}`);
          return;
        }
        
        const userSession = localStorage.getItem('ss_creatives_user');
        const email = userSession ? JSON.parse(userSession).email : undefined;
        const existingTx = getUserTransactionForPlan(planName, email);
        
        if (existingTx && existingTx.status === "approved") {
          localStorage.setItem('ss_creatives_plan', planName);
          router.push(`/signup?plan=${planName.toLowerCase()}`);
        } else if (existingTx && existingTx.status === "pending") {
          setShowPendingModal(true);
        } else {
          setShowPaymentModal(true);
        }
      }
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f8f9fc] overflow-x-hidden text-slate-800">
      
      <Navbar />
      
      {/* Drifting Glowing Blobs in Background */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-[120px] animate-blob-1 pointer-events-none"></div>
      <div className="absolute top-[30%] right-[-10%] w-[450px] h-[450px] rounded-full bg-indigo-500/5 blur-[100px] animate-blob-2 pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[110px] animate-blob-3 pointer-events-none"></div>
 
      <Navbar />
 
      {/* Hero Section */}
      <main className="flex-grow pt-32 pb-20 max-w-[1400px] mx-auto px-6 relative">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          
          {/* Left + Center Area (xl:col-span-9) */}
          <div className="xl:col-span-9 flex flex-col gap-12">
            
            {/* Hero Main: Grid of Content + Floating Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Hero Title, Subtitle, Finder Form */}
              <div className="lg:col-span-7 flex flex-col gap-6 text-left">
                
                {/* Pill Tag */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center gap-1.5 self-start px-3.5 py-1 text-xs font-semibold rounded-full border border-indigo-200 bg-indigo-50/80 text-indigo-700 backdrop-blur-md"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                  <span>1500+ Premium Portfolio Templates</span>
                </motion.div>
 
                {/* Main Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-slate-900"
                >
                  Create Your Stunning <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500">
                    Portfolio in Minutes
                  </span>
                </motion.h1>
 
                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl"
                >
                  Choose from 1500+ professionally designed templates. Personalize, customize and launch your portfolio website without any coding skills.
                </motion.p>
 
                {/* Input AI Widget */}
                <motion.form
                  onSubmit={handleAISearch}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-2 p-3 rounded-xl bg-white border border-slate-200 shadow-md flex flex-col sm:flex-row items-center gap-2 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 pointer-events-none"></div>
 
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full sm:w-2/5 px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-xs sm:text-sm z-10"
                  />
 
                  <div className="h-5 w-px bg-slate-200 hidden sm:block"></div>
 
                  <select
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    className="w-full sm:w-2/5 px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-xs sm:text-sm cursor-pointer z-10"
                  >
                    {professionsList.map((p) => (
                      <option key={p} value={p} className="bg-white text-slate-900">
                        {p}
                      </option>
                    ))}
                  </select>
 
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-600/10 transition-all cursor-pointer whitespace-nowrap z-10 shrink-0"
                  >
                    {isSearching ? (
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Find My Templates</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </motion.form>
 
                {/* Popular Searches */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center gap-2.5 mt-1"
                >
                  <span className="text-xs font-semibold text-slate-500">Popular Searches:</span>
                  <div className="flex gap-2">
                    {["A", "S", "R", "P", "D"].map((letter) => (
                      <button
                        key={letter}
                        type="button"
                        onClick={() => triggerQuickSearch(letter)}
                        className="w-7 h-7 rounded-md bg-white hover:bg-indigo-50 border border-slate-200 text-xs font-bold text-slate-700 hover:text-indigo-600 hover:border-indigo-200 flex items-center justify-center hover:scale-105 transition-all cursor-pointer shadow-sm"
                      >
                        {letter}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Center Column: Floating Cards Showcase */}
              <div className="lg:col-span-5 relative flex justify-center items-center h-[420px] select-none">
                <div className="relative w-full h-full max-w-[360px] flex items-center justify-center">
                  
                  {/* Top Card (I'm Alex UI/UX Designer) */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-2 z-30 w-[240px] aspect-[4/3] rounded-xl bg-white border border-slate-200 shadow-xl flex flex-col overflow-hidden p-4 text-slate-800"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-9 h-9 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                        <img
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                          alt="Alex"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold tracking-tight text-slate-900">I'm Alex</h4>
                        <p className="text-[9px] text-indigo-600 font-semibold">UI/UX Designer</p>
                      </div>
                    </div>
                    <p className="text-[9px] text-slate-500 line-clamp-2 leading-relaxed">
                      Designing and prototyping premium experiences that are tactile and visually breathtaking.
                    </p>
                    <div className="flex gap-1.5 mt-auto">
                      <span className="text-[8px] bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded font-bold text-indigo-600">Figma</span>
                      <span className="text-[8px] bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded font-bold text-indigo-600">UI Design</span>
                    </div>
                  </motion.div>

                  {/* Middle Left Card (Sarah Johnson) */}
                  <motion.div
                    animate={{ x: [0, -4, 0], y: [0, 4, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute left-[-20px] top-[140px] z-20 w-[180px] rounded-xl bg-white border border-slate-200 shadow-xl p-3 flex flex-col"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full bg-slate-100 overflow-hidden shrink-0">
                        <img
                          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
                          alt="Sarah"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h5 className="text-[10px] font-bold text-slate-900 leading-tight">Sarah Johnson</h5>
                        <p className="text-[8px] text-purple-600 font-semibold">Product Designer</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5 w-full mt-1">
                      <div className="h-1 bg-slate-200 rounded-full w-full"></div>
                      <div className="h-1 bg-slate-200 rounded-full w-4/5"></div>
                    </div>
                  </motion.div>

                  {/* Middle Right / Bottom Left Card (Priya Sharma) */}
                  <motion.div
                    animate={{ x: [0, 4, 0], y: [0, -4, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute left-[-10px] bottom-[15px] z-20 w-[190px] rounded-xl bg-white border border-slate-200 shadow-xl p-3 flex flex-col"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-100 overflow-hidden shrink-0">
                        <img
                          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
                          alt="Priya"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h5 className="text-[10px] font-bold text-slate-900 leading-tight">Priya Sharma</h5>
                        <p className="text-[8px] text-emerald-600 font-semibold">Product Designer</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Bottom Right Card (David Miller) */}
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                    className="absolute right-[-20px] bottom-[40px] z-10 w-[200px] aspect-[4/3] rounded-xl bg-white border border-slate-200 shadow-xl p-4 flex flex-col text-slate-800"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 overflow-hidden shrink-0">
                        <img
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                          alt="David"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h5 className="text-[10px] font-black leading-tight text-slate-900">David Miller</h5>
                        <p className="text-[8px] text-slate-500">Full Stack Developer</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-auto">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-[8px] text-slate-600 font-semibold">Deploying to Vercel...</span>
                    </div>
                  </motion.div>

                </div>
              </div>

            </div>

            {/* Bottom Stats Strip */}
            <div className="p-5 rounded-xl bg-white border border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100 shadow-sm">
              <div>
                <span className="block text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                  1500+
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                  Premium Templates
                </span>
              </div>
              <div className="pt-3 md:pt-0">
                <span className="block text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-500">
                  50K+
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                  Happy Customers
                </span>
              </div>
              <div className="pt-3 md:pt-0">
                <span className="block text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-indigo-600">
                  4.9/5
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                  Average Rating
                </span>
              </div>
              <div className="pt-3 md:pt-0">
                <span className="block text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500">
                  24/7
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                  Customer Support
                </span>
              </div>
            </div>

          </div>

          {/* Right Sidebar (xl:col-span-3) */}
          <div className="xl:col-span-3 w-full flex flex-col gap-6">
            
            {/* Find Your Perfect Template Just by Your Name Initial */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col gap-4">
              <div>
                <h3 className="text-sm font-black text-slate-900 leading-snug">
                  Find Your Perfect Template Just by Your Name Initial
                </h3>
                <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                  Enter your name and we'll suggest the best matching portfolio templates starting with your initial.
                </p>
              </div>

              {/* Sidebar Inline Name Search Input */}
              <div className="relative flex items-center p-1 rounded-lg border border-slate-200 bg-slate-50 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-none outline-none px-2 py-1.5 text-xs text-slate-900 placeholder-slate-400 font-medium"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (name.trim()) {
                      setIsSearching(true);
                      setTimeout(() => {
                        const results = recommendTemplates(name, "Developer", "modern");
                        setRecommendedList(results);
                        setIsSearching(false);
                        setShowRecommendations(true);
                      }, 700);
                    }
                  }}
                  className="w-7 h-7 shrink-0 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-sm cursor-pointer hover:scale-105 active:scale-95 transition-all"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* How It Works Card list */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                How It Works
              </h3>
              
              <div className="flex flex-col gap-4">
                {[
                  {
                    icon: (
                      <svg className="w-4 h-4 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    ),
                    title: "Enter Your Name",
                    desc: "Type your name and select your profession"
                  },
                  {
                    icon: (
                      <svg className="w-4 h-4 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <rect x="3" y="3" width="7" height="7" />
                        <rect x="14" y="3" width="7" height="7" />
                        <rect x="14" y="14" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" />
                      </svg>
                    ),
                    title: "Browse Templates",
                    desc: "Get personalized templates based on your initial"
                  },
                  {
                    icon: (
                      <svg className="w-4 h-4 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    ),
                    title: "Customize & Edit",
                    desc: "Edit content, colors, fonts and layout easily"
                  },
                  {
                    icon: (
                      <svg className="w-4 h-4 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                        <polyline points="16 6 12 2 8 6" />
                        <line x1="12" y1="2" x2="12" y2="15" />
                      </svg>
                    ),
                    title: "Publish & Share",
                    desc: "Publish your portfolio and share with the world"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 shrink-0 flex items-center justify-center shadow-inner">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-800">{item.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Featured Showcase Grid */}
        <section className="mt-24">
          <div className="text-center max-w-xl mx-auto mb-12 flex flex-col gap-3">
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Featured Portfolio Templates
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Check out some of our award-winning design layouts crafted for high readability and absolute premium experience.
            </p>
          </div>
 
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {showcaseTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onCustomize={startGenerating}
              />
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="mt-32 relative">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4 items-center">
            <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 rounded-full border border-indigo-100">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              Powerful Features <br/> Built for You
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
              Everything you need to create, customize and publish your portfolio with ease.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "1500+ Premium Templates",
                desc: "Choose from a huge collection of modern, professional templates for every profession.",
                icon: Wand2,
                color: "text-purple-600",
                bg: "bg-purple-50"
              },
              {
                title: "AI Template Finder",
                desc: "AI recommends the perfect portfolio templates based on your name, profession & style.",
                icon: Sparkles,
                color: "text-blue-500",
                bg: "bg-blue-50"
              },
              {
                title: "Resume to Portfolio",
                desc: "Upload your resume and get a fully designed portfolio in seconds with AI.",
                icon: FileText,
                color: "text-emerald-500",
                bg: "bg-emerald-50"
              },
              {
                title: "Drag & Drop Builder",
                desc: "Customize everything visually with our powerful drag & drop website editor.",
                icon: LayoutDashboard,
                color: "text-orange-500",
                bg: "bg-orange-50"
              },
              {
                title: "Live Preview",
                desc: "See changes in real-time with live preview across all devices before publishing.",
                icon: Eye,
                color: "text-rose-500",
                bg: "bg-rose-50"
              },
              {
                title: "Custom Domain",
                desc: "Connect your own domain name and make your portfolio truly yours.",
                icon: Globe,
                color: "text-indigo-600",
                bg: "bg-indigo-50"
              },
              {
                title: "One Click Publish",
                desc: "Publish your portfolio instantly with one click and share it with the world.",
                icon: Rocket,
                color: "text-cyan-500",
                bg: "bg-cyan-50"
              },
              {
                title: "SEO Optimized",
                desc: "All portfolios are SEO friendly to help you rank higher and get discovered easily.",
                icon: ShieldCheck,
                color: "text-teal-500",
                bg: "bg-teal-50"
              }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feature.bg} ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="mt-32 mb-20 relative">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-4 items-center">
            <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 rounded-full border border-indigo-100">
              Simple & Transparent
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              Pricing Plans
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
              Choose the perfect plan and start building your dream portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Free Plan */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-bold text-indigo-600">Free</h3>
                  <p className="text-[11px] text-slate-500 mt-1 max-w-[140px]">Get started and explore the basic features.</p>
                </div>
                <Send className="w-8 h-8 text-indigo-400 opacity-80" />
              </div>
              <div className="mb-6">
                <span className="text-4xl font-black text-slate-900">₹0</span>
                <span className="text-[10px] text-slate-400 font-bold ml-1 uppercase">/month</span>
              </div>
              <div className="flex flex-col gap-3 flex-grow mb-8">
                {["10+ Free Templates", "Basic Customization", "Subdomain (sscreatives.com)", "Community Support"].map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    <span className="text-[11px] font-medium text-slate-600">{f}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => handlePlanClick('Free')}
                disabled={loadingPlan === 'Free'}
                className="group w-full py-2.5 rounded-xl border-2 border-indigo-100 text-indigo-600 text-xs font-bold hover:bg-indigo-50 transition-all flex items-center justify-center gap-1.5 disabled:opacity-70 disabled:cursor-not-allowed">
                <span>{loadingPlan === 'Free' ? 'Processing...' : 'Get Started'}</span>
                {loadingPlan === 'Free' ? (
                  <div className="w-3.5 h-3.5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </div>

            {/* Starter Plan */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-bold text-blue-500">Starter</h3>
                  <p className="text-[11px] text-slate-500 mt-1 max-w-[140px]">Perfect for personal portfolio creators.</p>
                </div>
                <Package className="w-8 h-8 text-blue-400 opacity-80" />
              </div>
              <div className="mb-6">
                <span className="text-4xl font-black text-slate-900">₹499</span>
                <span className="text-[10px] text-slate-400 font-bold ml-1 uppercase">/month</span>
              </div>
              <div className="flex flex-col gap-3 flex-grow mb-8">
                {["100+ Premium Templates", "Custom Domain", "Advanced Customization", "Email Support"].map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span className="text-[11px] font-medium text-slate-600">{f}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => handlePlanClick('Starter')}
                disabled={loadingPlan === 'Starter'}
                className="group w-full py-2.5 rounded-xl border-2 border-blue-100 text-blue-600 text-xs font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-1.5 disabled:opacity-70 disabled:cursor-not-allowed">
                <span>{loadingPlan === 'Starter' ? 'Processing...' : 'Get Started'}</span>
                {loadingPlan === 'Starter' ? (
                  <div className="w-3.5 h-3.5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </div>

            {/* Pro Plan (Most Popular) */}
            <div className="p-8 rounded-3xl bg-white border-2 border-indigo-500 shadow-xl flex flex-col relative transform lg:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-[9px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md">
                Most Popular
              </div>
              <div className="flex justify-between items-start mb-6 mt-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Pro</h3>
                  <p className="text-[11px] text-slate-500 mt-1 max-w-[140px]">For professionals who want more power and features.</p>
                </div>
                <Gem className="w-8 h-8 text-indigo-500 opacity-80" />
              </div>
              <div className="mb-6">
                <span className="text-4xl font-black text-slate-900">₹999</span>
                <span className="text-[10px] text-slate-400 font-bold ml-1 uppercase">/month</span>
              </div>
              <div className="flex flex-col gap-3 flex-grow mb-8">
                {["All Premium Templates", "AI Template Finder", "Priority Support", "SEO Optimization", "Analytics"].map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    <span className="text-[11px] font-bold text-slate-700">{f}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => handlePlanClick('Pro')}
                disabled={loadingPlan === 'Pro'}
                className="group w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 disabled:opacity-70 disabled:cursor-not-allowed">
                <span>{loadingPlan === 'Pro' ? 'Processing...' : 'Get Started'}</span>
                {loadingPlan === 'Pro' ? (
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </div>

            {/* Unlimited Plan */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-bold text-orange-500">Unlimited</h3>
                  <p className="text-[11px] text-slate-500 mt-1 max-w-[140px]">Unlimited access for agencies and teams.</p>
                </div>
                <Rocket className="w-8 h-8 text-orange-400 opacity-80" />
              </div>
              <div className="mb-6">
                <span className="text-4xl font-black text-slate-900">₹2499</span>
                <span className="text-[10px] text-slate-400 font-bold ml-1 uppercase">/month</span>
              </div>
              <div className="flex flex-col gap-3 flex-grow mb-8">
                {["Everything in Pro", "Team Collaboration", "Unlimited Portfolios", "White Label (Coming Soon)", "24/7 Priority Support"].map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                    <span className="text-[11px] font-medium text-slate-600">{f}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => handlePlanClick('Unlimited')}
                disabled={loadingPlan === 'Unlimited'}
                className="group w-full py-2.5 rounded-xl border-2 border-orange-100 text-orange-600 text-xs font-bold hover:bg-orange-50 transition-all flex items-center justify-center gap-1.5 disabled:opacity-70 disabled:cursor-not-allowed">
                <span>{loadingPlan === 'Unlimited' ? 'Processing...' : 'Get Started'}</span>
                {loadingPlan === 'Unlimited' ? (
                  <div className="w-3.5 h-3.5 border-2 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </div>

          </div>
        </section>

      </main>
 
      {/* AI Recommendation Overlay Slider/Modal */}
      <AnimatePresence>
        {showRecommendations && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRecommendations(false)}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm cursor-pointer"
            ></motion.div>
 
            {/* Sidebar drawer content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-lg h-full glass border-l border-slate-200 shadow-2xl p-6 sm:p-8 flex flex-col bg-white text-slate-900 z-10 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                <div>
                  <h3 className="text-lg font-black flex items-center gap-1.5">
                    <Sparkles className="w-5 h-5 text-indigo-600 animate-pulse" />
                    <span>AI Matches for {name}</span>
                  </h3>
                  <p className="text-xs text-slate-500">Custom recommended based on initial letter "{name.charAt(0).toUpperCase()}" and profession</p>
                </div>
                <button
                  onClick={() => setShowRecommendations(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold glass border border-slate-200 hover:bg-slate-100 cursor-pointer"
                >
                  Close
                </button>
              </div>
 
              {/* Recommendation lists */}
              <div className="flex flex-col gap-6">
                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 flex flex-col gap-1.5 text-xs text-slate-600 leading-relaxed">
                  <span className="font-bold text-indigo-700 uppercase tracking-wider">Archetype Style Pick</span>
                  <p>
                    Matching names starting with <strong className="text-indigo-600">"{name.charAt(0).toUpperCase()}"</strong> are assigned to the 
                    {['A', 'C', 'E', 'G', 'I', 'K', 'M', 'O', 'Q', 'S', 'U', 'W', 'Y'].includes(name.charAt(0).toUpperCase()) ? " Modern & Creative" : " Minimalist & Clean"} portfolio archetype!
                  </p>
                </div>
 
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Top Recommended Layouts</h4>
                
                <div className="flex flex-col gap-4">
                  {recommendedList.map((template) => (
                    <div
                      key={template.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex gap-4 items-center hover:border-indigo-500 transition-all group"
                    >
                      <TemplateThumbnail
                        style={template.style}
                        title={template.title}
                        profession={template.profession}
                        size="small"
                      />
                      <div className="flex-1">
                        <span className="text-[10px] font-bold text-indigo-600 uppercase">{template.category}</span>
                        <h5 className="text-xs font-bold leading-tight text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                          {template.title}
                        </h5>
                        <div className="flex gap-1.5 mt-1.5">
                          {template.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="text-[9px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200/50">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        onClick={() => startGenerating(template)}
                        className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/10 cursor-pointer"
                        title="Generate Instantly"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-0">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPaymentModal(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-pointer"
            ></motion.div>

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-[#f4f6fa] rounded-[2.5rem] shadow-2xl overflow-hidden z-10 flex flex-col items-center p-8 pt-12 pb-10 text-center border border-white/50"
            >
              <button 
                onClick={() => setShowPaymentModal(false)}
                className="absolute top-5 right-5 p-2 bg-white rounded-full text-slate-400 hover:text-slate-600 shadow-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#a78b77] text-white rounded-full flex items-center justify-center text-xl font-medium shadow-md">
                  A
                </div>
                <h3 className="text-3xl text-slate-700 font-medium tracking-tight">Aaryan Bhoir</h3>
              </div>

              <div className="bg-white rounded-[1.5rem] shadow-sm border border-slate-200 mb-6 relative w-[220px] h-[220px] flex flex-col items-center justify-center overflow-hidden mx-auto">
                {(() => {
                  const amount = selectedPlan?.includes("2499") ? "2499" : "999";
                  const upiLink = encodeURIComponent(`upi://pay?pa=aaryanbhoir10a@okaxis&pn=Creatifolio&cu=INR&am=${amount}`);
                  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${upiLink}`;
                  return <Image src={qrUrl} alt="QR Code" fill className="object-cover object-center p-3" unoptimized />;
                })()}
              </div>

              <p className="text-[15px] text-slate-700 mb-10 tracking-wide font-medium">
                UPI ID: aaryanbhoir10a@okaxis
              </p>

              <p className="text-[13px] text-slate-500 font-medium tracking-wide">
                Scan with any UPI app to purchase the <strong>{selectedPlan}</strong> plan
              </p>

              <div className="w-full mt-6 flex flex-col gap-3">
                <input 
                  type="text" 
                  placeholder="Enter UTR / Transaction ID (12 Digits)" 
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-center font-medium placeholder:font-normal placeholder:text-slate-400 transition-all"
                />
                <button 
                  onClick={() => {
                    if (!transactionId || transactionId.length < 8) return;
                    setIsVerifying(true);
                    setTimeout(() => {
                      setIsVerifying(false);
                      const userSession = localStorage.getItem('ss_creatives_user');
                      const email = userSession ? JSON.parse(userSession).email : undefined;
                      addTransaction(transactionId, selectedPlan || "Pro", email);
                      setShowPaymentModal(false);
                      setTransactionId("");
                      setShowPendingModal(true);
                    }, 1000);
                  }}
                  disabled={isVerifying || !transactionId || transactionId.length < 8}
                  className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-bold transition-all shadow-md shadow-indigo-600/20 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isVerifying ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Verifying Payment...</span>
                    </>
                  ) : (
                    <span>Verify & Continue</span>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Pending Modal */}
      <AnimatePresence>
        {showPendingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md p-8 rounded-[2rem] bg-white shadow-2xl text-center"
            >
              <div className="py-2 flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-2">
                  <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Payment Pending Approval</h3>
                <p className="text-[13px] text-slate-500 font-medium tracking-wide max-w-[300px]">
                  Your UTR transaction is currently being verified by an admin. We will notify you once approved so you can continue.
                </p>
                <button 
                  onClick={() => setShowPendingModal(false)}
                  className="mt-6 w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center justify-center"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
