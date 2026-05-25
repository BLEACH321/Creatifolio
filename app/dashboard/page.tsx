"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  FileText,
  Upload,
  Globe,
  TrendingUp,
  Settings,
  Plus,
  Eye,
  Trash2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  CloudLightning,
  Activity,
  User,
  ExternalLink,
  Laptop
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getUserPortfolios, deleteUserPortfolio, parseResumeText, UserPortfolio } from "../../services/templateService";

export default function UserDashboard() {
  const router = useRouter();
  const [savedSites, setSavedSites] = useState<UserPortfolio[]>([]);

  // Resume state
  const [resumeText, setResumeText] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [parsedData, setParsedData] = useState<any>(null);

  // Domain state
  const [customDomain, setCustomDomain] = useState("");
  const [domainStatus, setDomainStatus] = useState<"none" | "pending" | "verified">("none");

  // Selected site for domain mapping
  const [selectedSiteId, setSelectedSiteId] = useState<string>("");

  // Plan state
  const [activePlan, setActivePlan] = useState<string>("Free");

  useEffect(() => {
    setSavedSites(getUserPortfolios());
    setActivePlan(localStorage.getItem("ss_creatives_plan") || "Free");
  }, []);

  const handleDelete = (id: string) => {
    deleteUserPortfolio(id);
    setSavedSites(getUserPortfolios());
  };

  const handleResumeSimulate = () => {
    const mockResume = `ALEX SMITH
CURRICULUM VITAE
alex.smith@example.com | San Francisco, CA

PROFESSIONAL SUMMARY
Senior Cloud Systems Engineer with over 6 years of experience optimizing server structures and frontend render pipelines.

KEY TECHNOLOGIES
Next.js | AWS Cloud | TypeScript | Python | Docker | Tailwind CSS | PostgreSQL | GraphQL

PROFESSIONAL EXPERIENCE
Senior DevOps Architect, Cloudlabs (2022 - Present)
- Restructured standard web hosting configurations, reducing server responses by 40%.
- Deployed global edge CDNs for multiple high-traffic client portals.

Software Systems Analyst, DevCorp (2019 - 2022)
- Managed full-stack component library migrations to modular frameworks.
- Created micro-services to handle real-time notification streams.

EDUCATION
B.S. in Computer Engineering
University of California, Berkeley (2015 - 2019)`;

    setResumeText(mockResume);
  };

  const handleParseResume = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;

    setIsParsing(true);
    setTimeout(() => {
      const parsed = parseResumeText(resumeText);
      setParsedData(parsed);
      setIsParsing(false);
    }, 1500);
  };

  // Launch editor with parsed resume
  const startGeneratingFromResume = () => {
    if (!parsedData) return;
    const query = new URLSearchParams({
      name: parsedData.name,
      profession: parsedData.profession,
      style: "modern"
    });
    router.push(`/editor?${query.toString()}`);
  };

  const configureDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDomain.trim() || !selectedSiteId) return;

    setDomainStatus("pending");
    setTimeout(() => {
      setDomainStatus("verified");
      // Update in storage
      const list = getUserPortfolios();
      const match = list.find(s => s.id === selectedSiteId);
      if (match) {
        match.customDomain = customDomain;
        window.localStorage.setItem("ss_creatives_user_portfolios", JSON.stringify(list));
        setSavedSites(getUserPortfolios());
      }
    }, 2000);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f8fafc] text-slate-800">
      
      {/* Background gradients */}
      <div className="absolute top-[10%] left-[-5%] w-[350px] h-[350px] rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-5%] w-[350px] h-[350px] rounded-full bg-purple-500/5 blur-[100px] pointer-events-none"></div>

      <Navbar />

      <main className="flex-grow pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
        
        {/* Dashboard Welcome */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900">User Dashboard</h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage your published portfolio websites, upload resumes, and audit platform metrics.
            </p>
          </div>
          
          <button
            onClick={() => router.push("/editor")}
            className="self-start sm:self-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-lg hover:shadow-indigo-500/25 hover:scale-[1.01] text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Portfolio</span>
          </button>
        </div>

        {/* Active Plan Banner */}
        <div className="mb-10 p-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Current Plan: {activePlan}</h2>
              <p className="text-indigo-100 text-sm mt-0.5 font-medium">You have access to {activePlan === "Free" ? "limited features" : "premium features and publishing"}.</p>
            </div>
          </div>
          <button
            onClick={() => router.push("/templates")}
            className="px-5 py-2.5 rounded-xl bg-white text-indigo-600 hover:bg-slate-50 transition-colors text-sm font-bold shadow-sm cursor-pointer"
          >
            {activePlan === "Free" ? "Upgrade Plan" : activePlan === "Unlimited" ? "View Templates" : "Upgrade to Higher Tier"}
          </button>
        </div>

        {/* Analytics Summary Panels */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Box 1: Views SVG Line */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between h-44 shadow-sm relative overflow-hidden">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Weekly Total Visitors
              </span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                12,854
              </span>
            </div>
            
            {/* SVG Sparkline chart */}
            <div className="h-16 w-full mt-4">
              <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 25 Q 15 10 30 20 T 60 5 T 90 15 T 100 8 L 100 30 L 0 30 Z"
                  fill="url(#viewsGrad)"
                />
                <path
                  d="M 0 25 Q 15 10 30 20 T 60 5 T 90 15 T 100 8"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            
            <span className="text-[9px] font-extrabold text-emerald-500 absolute top-5 right-5 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+18.4%</span>
            </span>
          </div>

          {/* Box 2: Engagement SVG Line */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between h-44 shadow-sm relative overflow-hidden">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Unique Pageviews
              </span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                48,720
              </span>
            </div>

            {/* Sparkline */}
            <div className="h-16 w-full mt-4">
              <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="pvGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 20 Q 20 28 40 10 T 80 18 T 100 5 L 100 30 L 0 30 Z"
                  fill="url(#pvGrad)"
                />
                <path
                  d="M 0 20 Q 20 28 40 10 T 80 18 T 100 5"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            
            <span className="text-[9px] font-extrabold text-emerald-500 absolute top-5 right-5 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+12.2%</span>
            </span>
          </div>

          {/* Box 3: Conversions SVG Line */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between h-44 shadow-sm relative overflow-hidden">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Average Session Duration
              </span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                4m 32s
              </span>
            </div>

            {/* Sparkline */}
            <div className="h-16 w-full mt-4">
              <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="durationGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 28 Q 15 15 30 18 T 60 10 T 90 2 Q 95 10 100 15 L 100 30 L 0 30 Z"
                  fill="url(#durationGrad)"
                />
                <path
                  d="M 0 28 Q 15 15 30 18 T 60 10 T 90 2 Q 95 10 100 15"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            
            <span className="text-[9px] font-extrabold text-emerald-500 absolute top-5 right-5 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+32.1%</span>
            </span>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Grid: Portfolio Sites & Custom Domain */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            
            {/* Sites section */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-md">
              <h3 className="text-base font-bold flex items-center gap-2 mb-6 text-slate-900">
                <Laptop className="w-5 h-5 text-indigo-500" />
                <span>My Active Portfolios ({savedSites.length})</span>
              </h3>

              {savedSites.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {savedSites.map((site) => (
                    <div
                      key={site.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                          <Globe className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-900">
                            {site.portfolioData.name}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-medium">
                            Subdomain: {site.subdomain}
                          </span>
                          {site.customDomain && (
                            <span className="block text-[10px] text-emerald-500 font-bold mt-0.5">
                              Custom: {site.customDomain}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => router.push(`/editor?templateId=${site.templateId}`)}
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-bold cursor-pointer"
                        >
                          Edit Site
                        </button>
                        <a
                          href={site.customDomain ? `https://${site.customDomain}` : `https://${site.subdomain}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center cursor-pointer"
                          title="Open Live Website"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() => handleDelete(site.id)}
                          className="p-2 rounded-lg border border-slate-200 hover:border-rose-500/30 text-slate-400 hover:text-rose-500 cursor-pointer"
                          title="Delete Portfolio"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center border border-dashed border-slate-200 rounded-xl flex flex-col items-center gap-2">
                  <Globe className="w-7 h-7 text-slate-400" />
                  <h4 className="text-xs font-bold text-slate-700">No Portfolios Active</h4>
                  <p className="text-[11px] text-slate-400 max-w-xs leading-normal">
                    You haven't generated or saved any portfolio websites yet. Choose a template or try the AI resume builder.
                  </p>
                </div>
              )}
            </div>

            {/* Custom Domain mapping console */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-md">
              <h3 className="text-base font-bold flex items-center gap-2 mb-4 text-slate-900">
                <Globe className="w-5 h-5 text-indigo-500" />
                <span>Custom Domain Portal</span>
              </h3>
              <p className="text-xs text-slate-500 mb-6 leading-normal">
                Point your own personalized domain registrar name (e.g. `www.mybrand.com`) directly to our global Vercel CDN routing cluster.
              </p>

              <form onSubmit={configureDomain} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Portfolio</label>
                    <select
                      value={selectedSiteId}
                      onChange={(e) => setSelectedSiteId(e.target.value)}
                      className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:outline-none text-slate-800"
                    >
                      <option value="">-- Choose Site --</option>
                      {savedSites.map(s => (
                        <option key={s.id} value={s.id} className="text-slate-800 bg-white">{s.portfolioData.name} ({s.subdomain})</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Domain Name</label>
                    <input
                      type="text"
                      placeholder="portfolio.myname.com"
                      value={customDomain}
                      onChange={(e) => setCustomDomain(e.target.value)}
                      className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:outline-none text-slate-800"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!selectedSiteId || !customDomain.trim()}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Map Domain & Validate DNS</span>
                </button>
              </form>

              {/* DNS Verification Box */}
              {domainStatus !== "none" && (
                <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">DNS CNAME target</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      domainStatus === "pending" ? "bg-amber-500/10 text-amber-500" : "bg-emerald-500/10 text-emerald-500"
                    }`}>
                      {domainStatus === "pending" ? "Querying records..." : "DNS verified successfully"}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 text-[10px] font-mono p-2 rounded bg-slate-100">
                    <span className="font-bold text-slate-400">TYPE</span>
                    <span className="font-bold text-slate-400">HOST</span>
                    <span className="font-bold text-slate-400">VALUE</span>
                    <span className="text-slate-800">CNAME</span>
                    <span className="text-slate-800">@</span>
                    <span className="text-indigo-600 font-bold">domains.sscreatives.com</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Grid: AI Resume Parser */}
          <div className="lg:col-span-1">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-md flex flex-col gap-5 h-full">
              <div className="flex items-center gap-2 text-slate-900">
                <Sparkles className="w-5 h-5 text-purple-500 animate-pulse" />
                <h3 className="text-base font-bold">Resume-to-Portfolio</h3>
              </div>
              <p className="text-xs text-slate-500 leading-normal">
                Paste your comprehensive resume text in the box below. Our mock AI parser will automatically index your profile information!
              </p>

              <form onSubmit={handleParseResume} className="flex flex-col gap-4">
                <textarea
                  rows={8}
                  placeholder="Paste your CV here..."
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleResumeSimulate}
                    className="flex-1 py-2 text-[10px] rounded-lg border border-slate-200 text-slate-500 hover:text-slate-700 cursor-pointer font-bold"
                  >
                    Load Sample CV
                  </button>
                  <button
                    type="submit"
                    disabled={isParsing || !resumeText.trim()}
                    className="flex-1 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-[10px] flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    {isParsing ? "Parsing..." : "AI Generate"}
                  </button>
                </div>
              </form>

              {/* Parsing Results Overlay */}
              {parsedData && (
                <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 flex flex-col gap-3">
                  <h4 className="text-xs font-bold text-purple-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Parsed Metadata</span>
                  </h4>
                  <div className="text-[10px] flex flex-col gap-1.5 leading-relaxed text-slate-500">
                    <div>
                      <strong className="text-slate-700">Name:</strong> {parsedData.name}
                    </div>
                    <div>
                      <strong className="text-slate-700">Profession:</strong> {parsedData.profession}
                    </div>
                    <div>
                      <strong className="text-slate-700">Skills extracted:</strong> {parsedData.skills.slice(0, 5).join(", ")}
                    </div>
                  </div>
                  <button
                    onClick={startGeneratingFromResume}
                    className="w-full mt-1.5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-[10px] rounded-lg flex items-center justify-center gap-1 cursor-pointer shadow-md"
                  >
                    <span>Launch Custom Editor</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
