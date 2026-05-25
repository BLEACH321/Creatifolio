"use client";

import { useEffect, useState, Suspense, useRef } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ExternalLink, 
  Mail, 
  Phone, 
  Globe, 
  Music,
  Briefcase,
  GraduationCap,
  FolderGit2,
  MessageSquare,
  User,
  ArrowUpRight,
  ArrowRight
} from "lucide-react";

// Local Custom Brand Icons due to Lucide-React v1.0+ brand deprecations
const Github = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Youtube = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" fill="currentColor" />
  </svg>
);

const Dribbble = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.49-11.05 1-11.6 8.56" />
  </svg>
);
import Link from "next/link";
import { getUserPortfolios, getTemplates } from "../../services/templateService";
import { DEFAULT_PORTFOLIO_CONTENT, PortfolioData, generatePortfolioContent } from "../../utils/mockTemplates";
import { useSearchParams } from "next/navigation";

export default function PortfolioPreview() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center text-slate-800">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <PreviewMain />
    </Suspense>
  );
}

function PreviewMain() {
  const searchParams = useSearchParams();
  const paramTemplateId = searchParams.get("templateId");
  const paramStyle = searchParams.get("style");

  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [activeStyle, setActiveStyle] = useState<string>("modern");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      let data: PortfolioData | null = null;
      let styleStr = "modern";

      const portfolios = getUserPortfolios();
      const templates = getTemplates();

      // 1. If templateId is provided in URL
      if (paramTemplateId) {
        const matchTemplate = templates.find((t) => t.id === paramTemplateId);
        if (matchTemplate) {
          styleStr = matchTemplate.style;
          data = generatePortfolioContent("Alex Morgan", matchTemplate.profession, matchTemplate.style);
        }
      }

      // 2. If no data yet, try to load latest saved portfolio
      if (!data) {
        if (portfolios && portfolios.length > 0) {
          const sorted = [...portfolios].sort(
            (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
          data = sorted[0].portfolioData;
          const matchTemplate = templates.find((t) => t.id === sorted[0].templateId);
          if (matchTemplate) {
            styleStr = matchTemplate.style;
          }
        } else {
          data = DEFAULT_PORTFOLIO_CONTENT.Developer;
          styleStr = "modern";
        }
      }

      // 3. Allow URL style override
      if (paramStyle) {
        styleStr = paramStyle;
      }

      setPortfolioData(data);
      setActiveStyle(styleStr);
      setIsLoaded(true);
    }
  }, [paramTemplateId, paramStyle]);

  if (!isLoaded || !portfolioData) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center text-slate-800">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const { name, profession, theme, contact } = portfolioData;
  const isLight = true;
  const accentColor = theme.accent;

  // Custom spacings based on density settings
  const spacingClass =
    theme.spacing === "compact"
      ? "gap-12 py-10"
      : theme.spacing === "relaxed"
      ? "gap-28 py-24"
      : "gap-20 py-16"; // medium spacing

  const hexToRgba = (hex: string, alpha: number) => {
    let c = hex.substring(1);
    if (c.length === 3) {
      c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    }
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const glowAccentColor = hexToRgba(accentColor, 0.03);
  const shadowAccentColor = hexToRgba(accentColor, 0.05);

  return (
    <div
      style={{ fontFamily: theme.fontFamily }}
      className="scroll-smooth min-h-screen font-sans relative overflow-x-hidden transition-colors duration-300 bg-[#f8fafc] text-slate-800"
    >
      {/* Background Glows */}
      <div
        style={{ backgroundColor: accentColor }}
        className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none transition-all duration-500 opacity-5"
      ></div>
      <div
        style={{ backgroundColor: accentColor }}
        className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[130px] pointer-events-none transition-all duration-500 opacity-3"
      ></div>

      {/* Floating Back to Editor bar */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link
          href="/editor"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900/90 text-white font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all backdrop-blur-sm border border-white/10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Editor</span>
        </Link>
      </div>

      {/* Top Header Navbar */}
      <header className="w-full border-b border-slate-200/60 bg-[#f8fafc]/80 text-slate-800 backdrop-blur-md sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-[1100px] mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-xl font-black tracking-tight flex items-center gap-1">
            <span className="text-slate-900">
              {name.split(" ").map((w) => w[0]).join("")}
            </span>
            <span style={{ backgroundColor: accentColor }} className="w-2 h-2 rounded-full"></span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "Home", href: "#home" },
              { label: "About", href: "#about" },
              { label: "Skills", href: "#skills" },
              { label: "Experience", href: "#experience" },
              { label: "Projects", href: "#projects" }
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-bold uppercase tracking-wider transition-colors text-slate-500 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={`mailto:${contact?.email || "hello@example.com"}`}
            className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 hover:border-slate-300 text-slate-800 text-xs font-bold transition-all hover:scale-102 active:scale-98"
          >
            Hire Me
          </a>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-[1100px] mx-auto px-6 flex flex-col relative z-10">
        {activeStyle === "minimal" && (
          <MinimalTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "modern" && (
          <ModernSaaSTemplate
            data={portfolioData}
            accentColor={accentColor}
            spacingClass={spacingClass}
            glowAccentColor={glowAccentColor}
            shadowAccentColor={shadowAccentColor}
          />
        )}

        {activeStyle === "creative" && (
          <CreativeTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "bold" && (
          <NeobrutalistTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "glassmorphism" && (
          <GlassmorphismTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}
        
        {activeStyle === "3d" && (
          <ThreeDTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "classic" && (
          <ClassicTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "sawad" && (
          <SawadTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "cyberpunk" && (
          <CyberpunkTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "aurora" && (
          <AuroraTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "kinetic" && (
          <KineticTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "organic" && (
          <OrganicTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "retro" && (
          <RetroTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "depth" && (
          <DepthTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {activeStyle === "editorial" && (
          <EditorialTemplate data={portfolioData} accentColor={accentColor} spacingClass={spacingClass} />
        )}

        {/* Global Interesting Banner added to bottom of all templates */}
        <InterestingBanner accentColor={accentColor} />
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-slate-200/60 bg-slate-50 text-slate-400 mt-12 transition-colors duration-300">
        <div className="max-w-[1100px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold">
          <p>© {new Date().getFullYear()} SS Creatives. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed with <span style={{ color: accentColor }}>♥</span> by {name}
          </p>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// 1. MINIMALIST SERIF LAYOUT
// ==========================================
function MinimalTemplate({ data, accentColor, spacingClass }: { data: PortfolioData; accentColor: string; spacingClass: string }) {
  return (
    <div className={`flex flex-col ${spacingClass} max-w-2xl mx-auto text-center items-center font-serif`}>
      <section id="home" className="flex flex-col items-center gap-6 py-8">
        <div className="w-24 h-24 rounded-full overflow-hidden border border-slate-200 shadow-sm p-1.5 bg-white">
          <img src={data.avatar} alt={data.name} className="w-full h-full object-cover rounded-full grayscale" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-slate-900 mt-2">
          {data.name}
        </h1>
        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-sans font-extrabold -mt-2">
          {data.profession}
        </p>
        <p className="text-sm italic text-slate-500 max-w-lg leading-relaxed font-light px-4">
          "{data.bio}"
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 font-sans text-[10px] font-extrabold uppercase tracking-wider">
          {data.contact?.email && (
            <a href={`mailto:${data.contact.email}`} className="text-slate-800 hover:underline">
              Email
            </a>
          )}
          {data.contact?.phone && (
            <a href={`tel:${data.contact.phone}`} className="text-slate-800 hover:underline">
              Phone
            </a>
          )}
          {data.contact?.linkedin && (
            <a href={data.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:underline">
              LinkedIn
            </a>
          )}
          {data.contact?.instagram && (
            <a href={data.contact.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:underline">
              Instagram
            </a>
          )}
          {data.contact?.facebook && (
            <a href={data.contact.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:underline">
              Facebook
            </a>
          )}
          {data.contact?.github && (
            <a href={data.contact.github} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:underline">
              GitHub
            </a>
          )}
          {data.contact?.twitter && (
            <a href={data.contact.twitter} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:underline">
              Twitter
            </a>
          )}
          {data.contact?.dribbble && (
            <a href={data.contact.dribbble} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:underline">
              Dribbble
            </a>
          )}
          {data.contact?.youtube && (
            <a href={data.contact.youtube} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:underline">
              YouTube
            </a>
          )}
          {data.contact?.tiktok && (
            <a href={data.contact.tiktok} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:underline">
              TikTok
            </a>
          )}
        </div>
      </section>

      <section id="about" className="w-full border-t border-slate-100 pt-12 flex flex-col items-center gap-4 text-center">
        <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-sans">About</span>
        <p className="text-sm text-slate-650 leading-relaxed font-light max-w-xl">
          {data.about}
        </p>
        <div className="grid grid-cols-3 gap-12 mt-6 font-sans">
          {[
            { val: "5+", label: "Years" },
            { val: "50+", label: "Projects" },
            { val: "30+", label: "Clients" }
          ].map((stat, sidx) => (
            <div key={sidx} className="flex flex-col items-center">
              <span className="text-2xl font-serif text-slate-800">{stat.val}</span>
              <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {data.skills && data.skills.length > 0 && (
        <section id="skills" className="w-full border-t border-slate-100 pt-12 flex flex-col items-center gap-4">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-sans">Expertise</span>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 max-w-lg mt-2">
            {data.skills.map((skill, skidx) => (
              <span key={skidx} className="text-xs text-slate-600 italic">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {data.experience && data.experience.length > 0 && (
        <section id="experience" className="w-full border-t border-slate-100 pt-12 flex flex-col items-center gap-6">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-sans">Timeline</span>
          <div className="flex flex-col gap-8 w-full max-w-xl text-center">
            {data.experience.map((exp) => (
              <div key={exp.id} className="flex flex-col gap-1 items-center">
                <span className="text-[9px] font-mono text-slate-400 tracking-wider uppercase font-bold">{exp.duration}</span>
                <h4 className="text-sm font-bold text-slate-800">{exp.role}</h4>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-sans">{exp.company}</span>
                <p className="text-xs leading-relaxed text-slate-500 max-w-md font-light mt-1">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects && data.projects.length > 0 && (
        <section id="projects" className="w-full border-t border-slate-100 pt-12 flex flex-col items-center gap-6">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-sans">Works</span>
          <div className="flex flex-col gap-6 w-full max-w-xl text-center">
            {data.projects.map((proj) => (
              <div key={proj.id} className="group py-4 border-b border-slate-100 flex flex-col items-center gap-2">
                <h4 className="text-sm font-bold text-slate-800 group-hover:underline">
                  <a href={proj.link} target="_blank" rel="noopener noreferrer">{proj.title}</a>
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed max-w-md font-light">
                  {proj.description}
                </p>
                {proj.tech && proj.tech.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-3 text-[10px] text-slate-450 italic font-sans font-bold">
                    {proj.tech.map((t, tidx) => (
                      <span key={tidx}>#{t.toLowerCase()}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ==========================================
// 2. SLEEK MODERN SAAS LAYOUT
// ==========================================
function ModernSaaSTemplate({
  data,
  accentColor,
  spacingClass,
  glowAccentColor,
  shadowAccentColor
}: {
  data: PortfolioData;
  accentColor: string;
  spacingClass: string;
  glowAccentColor: string;
  shadowAccentColor: string;
}) {
  return (
    <div className={`flex flex-col ${spacingClass} font-sans`}>
      <section id="home" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-none text-slate-900">
              {data.name}
            </h1>
            <p style={{ color: accentColor }} className="text-xs font-extrabold uppercase tracking-widest font-mono">
              {data.profession}
            </p>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed max-w-xl font-light text-slate-650">
            {data.bio}
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-2">
            <div className="flex gap-3">
              <a
                href={`mailto:${data.contact?.email}`}
                style={{ backgroundColor: accentColor, boxShadow: `0 4px 14px ${shadowAccentColor}` }}
                className="px-5 py-2.5 rounded-xl text-white font-extrabold text-xs tracking-wider uppercase transition-all hover:scale-102 hover:brightness-110 flex items-center justify-center"
              >
                Get In Touch
              </a>
              <button className="px-5 py-2.5 rounded-xl border border-slate-200 font-extrabold text-xs tracking-wider uppercase transition-all hover:scale-102 hover:bg-slate-50 text-slate-800 bg-white">
                Download CV
              </button>
            </div>

            {/* Glowing Modern Social Badges */}
            <div className="flex flex-wrap gap-2 ml-1">
              {[
                { field: "phone", icon: Phone, color: "#10b981", href: data.contact?.phone ? `tel:${data.contact.phone}` : "" },
                { field: "linkedin", icon: Linkedin, color: "#0077b5", href: data.contact?.linkedin },
                { field: "instagram", icon: Instagram, color: "#e1306c", href: data.contact?.instagram },
                { field: "facebook", icon: Facebook, color: "#1877f2", href: data.contact?.facebook },
                { field: "github", icon: Github, color: "#333333", href: data.contact?.github },
                { field: "twitter", icon: Twitter, color: "#1da1f2", href: data.contact?.twitter },
                { field: "dribbble", icon: Dribbble, color: "#ea4c89", href: data.contact?.dribbble },
                { field: "youtube", icon: Youtube, color: "#ff0000", href: data.contact?.youtube },
                { field: "tiktok", icon: Music, color: "#00f2fe", href: data.contact?.tiktok }
              ].map((item) => {
                if (!item.href) return null;
                return (
                  <a
                    key={item.field}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-500 hover:text-white transition-all duration-300 shadow-sm hover:-translate-y-0.5"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = item.color;
                      e.currentTarget.style.borderColor = item.color;
                      e.currentTarget.style.color = "#fff";
                      e.currentTarget.style.boxShadow = `0 4px 10px ${item.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "";
                      e.currentTarget.style.borderColor = "";
                      e.currentTarget.style.color = "";
                      e.currentTarget.style.boxShadow = "";
                    }}
                  >
                    <item.icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 flex justify-center items-center">
          <div className="relative w-full max-w-[280px] aspect-square rounded-[2rem] overflow-hidden border border-slate-200/80 shadow-lg">
            <img src={data.avatar} alt={data.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6 text-left border-t border-slate-100">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <span style={{ backgroundColor: accentColor }} className="w-1.5 h-1.5 rounded-full animate-pulse"></span>
            About Me
          </h2>
          <h3 className="text-2xl font-black tracking-tight leading-tight text-slate-900">
            My Journey & Mission
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed font-light text-slate-600">
            {data.about}
          </p>
        </div>
        <div className="lg:col-span-7 flex flex-col justify-center gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { val: "5+", label: "Years Experience" },
              { val: "50+", label: "Projects Completed" },
              { val: "30+", label: "Happy Clients" }
            ].map((stat, sidx) => (
              <div
                key={sidx}
                className="p-5 rounded-2xl border border-slate-200 bg-white flex flex-col text-left transition-all duration-300 shadow-sm hover:border-slate-350"
              >
                <span style={{ color: accentColor }} className="text-2xl font-black block tracking-tight">
                  {stat.val}
                </span>
                <span className="text-[9px] font-bold uppercase tracking-wider block mt-1.5 text-slate-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {data.skills && data.skills.length > 0 && (
        <section id="skills" className="flex flex-col gap-6 text-left border-t border-slate-100 pt-12">
          <h2 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <span style={{ backgroundColor: accentColor }} className="w-1.5 h-1.5 rounded-full"></span>
            Expertise
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, skidx) => (
              <span
                key={skidx}
                className="px-3.5 py-1.5 text-xs font-bold rounded-xl border border-slate-200 bg-white transition-all hover:scale-102 text-slate-700 hover:border-slate-350 shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {data.experience && data.experience.length > 0 && (
        <section id="experience" className="flex flex-col gap-8 text-left border-t border-slate-100 pt-12">
          <h2 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <span style={{ backgroundColor: accentColor }} className="w-1.5 h-1.5 rounded-full animate-pulse"></span>
            Timeline
          </h2>
          <div className="flex flex-col gap-6 pl-2 border-l border-slate-200 ml-2.5">
            {data.experience.map((exp) => (
              <div key={exp.id} className="relative pl-6 flex flex-col gap-1.5">
                <span
                  style={{ backgroundColor: accentColor, boxShadow: "0 0 0 4px #f8fafc" }}
                  className="absolute w-2.5 h-2.5 rounded-full -left-[14px] top-1.5"
                />
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">{exp.role}</h4>
                  <span className="text-[10px] font-mono tracking-wider text-slate-400">{exp.duration}</span>
                </div>
                <span style={{ color: accentColor }} className="text-[10px] font-extrabold tracking-wide uppercase font-mono">
                  {exp.company}
                </span>
                <p className="text-xs leading-relaxed max-w-2xl font-light mt-0.5 text-slate-550">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects && data.projects.length > 0 && (
        <section id="projects" className="flex flex-col gap-8 text-left border-t border-slate-100 pt-12">
          <h2 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <span style={{ backgroundColor: accentColor }} className="w-1.5 h-1.5 rounded-full animate-ping"></span>
            Featured Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.projects.map((proj) => (
              <div
                key={proj.id}
                className="p-5 rounded-2xl border border-slate-200 bg-white flex flex-col gap-4 text-left shadow-sm hover:scale-[1.01] hover:border-slate-350 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">{proj.title}</h4>
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ color: accentColor }} className="hover:scale-110 transition-transform">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-xs leading-normal font-light flex-grow text-slate-500">
                  {proj.description}
                </p>
                {proj.tech && proj.tech.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {proj.tech.map((t, tidx) => (
                      <span
                        key={tidx}
                        className="px-2 py-0.5 rounded-lg text-[9px] font-bold bg-slate-50 text-slate-600 border border-slate-200/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ==========================================
// 3. CREATIVE SPLIT-SCREEN LAYOUT
// ==========================================
function CreativeTemplate({ data, accentColor, spacingClass }: { data: PortfolioData; accentColor: string; spacingClass: string }) {
  return (
    <div className={`flex flex-col ${spacingClass} font-sans`}>
      <section id="home" className="flex flex-col lg:flex-row items-center gap-12 py-6 text-left">
        <div className="flex-grow flex flex-col gap-6">
          <div className="inline-flex self-start px-3 py-1 rounded-full bg-pink-100 text-pink-600 text-[9px] font-black uppercase tracking-wider">
            ⚡ WELCOME TO MY PORTFOLIO
          </div>
          <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-[0.95] text-slate-950">
            {data.name}
          </h1>
          <p style={{ color: accentColor }} className="text-xs font-black uppercase tracking-widest font-mono">
            {data.profession}
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-650 max-w-md font-medium">
            {data.bio}
          </p>
          <div className="flex flex-wrap gap-2.5 mt-2">
            <a
              href={`mailto:${data.contact?.email}`}
              className="px-5 py-2.5 rounded-full text-white font-extrabold text-xs uppercase tracking-wider transition-all hover:scale-105 active:scale-95 flex items-center justify-center shadow-md"
              style={{ background: `linear-gradient(135deg, ${accentColor}, #ec4899)` }}
            >
              Hire Me
            </a>
            
            {/* Playful & Energetic 3D Cascading Social Badges */}
            {[
              { field: "phone", icon: Phone, label: "Phone", bg: "bg-emerald-500", href: data.contact?.phone ? `tel:${data.contact.phone}` : "" },
              { field: "linkedin", icon: Linkedin, label: "LinkedIn", bg: "bg-blue-600", href: data.contact?.linkedin },
              { field: "instagram", icon: Instagram, label: "Instagram", bg: "bg-pink-600", href: data.contact?.instagram },
              { field: "facebook", icon: Facebook, label: "Facebook", bg: "bg-indigo-600", href: data.contact?.facebook },
              { field: "github", icon: Github, label: "GitHub", bg: "bg-slate-900", href: data.contact?.github },
              { field: "twitter", icon: Twitter, label: "Twitter", bg: "bg-cyan-500", href: data.contact?.twitter },
              { field: "dribbble", icon: Dribbble, label: "Dribbble", bg: "bg-rose-500", href: data.contact?.dribbble },
              { field: "youtube", icon: Youtube, label: "YouTube", bg: "bg-red-600", href: data.contact?.youtube },
              { field: "tiktok", icon: Music, label: "TikTok", bg: "bg-teal-500", href: data.contact?.tiktok }
            ].map((item) => {
              if (!item.href) return null;
              return (
                <a
                  key={item.field}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2.5 rounded-full text-white ${item.bg} font-extrabold text-[10px] uppercase tracking-wider transition-all hover:scale-105 hover:-rotate-1 active:scale-95 flex items-center gap-1.5 shadow hover:shadow-md`}
                >
                  <item.icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
        <div className="shrink-0 flex justify-center items-center">
          <div className="relative w-72 h-72 rounded-[2.5rem] overflow-hidden border-4 border-slate-900 shadow-xl bg-pink-50 rotate-3 hover:rotate-0 transition-transform duration-500 p-2">
            <img src={data.avatar} alt={data.name} className="w-full h-full object-cover rounded-[2rem]" />
          </div>
        </div>
      </section>

      <section id="about" className="flex flex-col lg:flex-row gap-10 items-stretch border-t-2 border-dashed border-slate-200 pt-16 text-left">
        <div className="flex-1 flex flex-col justify-center gap-4">
          <span className="text-[9px] font-black tracking-wider uppercase text-pink-500 font-mono">01 // HELLO WORLD</span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-950">Creative Philosophy</h3>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">
            {data.about}
          </p>
        </div>
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { val: "5+", label: "Years Exp", bg: "bg-indigo-50/50" },
            { val: "50+", label: "Projects Done", bg: "bg-pink-50/50" },
            { val: "30+", label: "Clients Served", bg: "bg-amber-50/50" }
          ].map((stat, sidx) => (
            <div
              key={sidx}
              className={`p-5 rounded-3xl border border-slate-200 flex flex-col text-left justify-center ${stat.bg}`}
            >
              <span className="text-3xl font-black tracking-tight text-slate-900">{stat.val}</span>
              <span className="text-[8px] font-bold uppercase tracking-wider block mt-2 text-slate-400 font-mono leading-tight">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {data.skills && data.skills.length > 0 && (
        <section id="skills" className="flex flex-col gap-6 text-left border-t-2 border-dashed border-slate-200 pt-16">
          <div>
            <span className="text-[9px] font-black tracking-wider uppercase text-pink-500 font-mono">02 // ARSENAL</span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">Technological Spells</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, skidx) => (
              <span
                key={skidx}
                className="px-4 py-2 text-xs font-black rounded-2xl border border-slate-250 bg-white hover:scale-105 active:scale-95 transition-transform text-slate-800 shadow-sm"
              >
                🔮 {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {data.experience && data.experience.length > 0 && (
        <section id="experience" className="flex flex-col gap-8 text-left border-t-2 border-dashed border-slate-200 pt-16">
          <div>
            <span className="text-[9px] font-black tracking-wider uppercase text-pink-500 font-mono">03 // PATHWAY</span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">Epic Journey</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.experience.map((exp) => (
              <div key={exp.id} className="p-5 rounded-3xl border border-slate-200 bg-slate-50/50 flex flex-col gap-3 relative hover:scale-[1.01] transition-transform">
                <span className="absolute top-4 right-4 text-[9px] font-mono font-black text-pink-500 bg-pink-50 px-2.5 py-1 rounded-full uppercase tracking-wider">{exp.duration}</span>
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400">Company {exp.company}</span>
                  <h4 className="text-sm font-black text-slate-900 mt-1">{exp.role}</h4>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 font-medium">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects && data.projects.length > 0 && (
        <section id="projects" className="flex flex-col gap-8 text-left border-t-2 border-dashed border-slate-200 pt-16">
          <div>
            <span className="text-[9px] font-black tracking-wider uppercase text-pink-500 font-mono">04 // ARTIFACTS</span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1">Crafted Projects</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.projects.map((proj) => (
              <div
                key={proj.id}
                className="p-6 rounded-[2rem] border-2 border-slate-900 bg-white flex flex-col gap-4 text-left shadow-[6px_6px_0px_#1e293b] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm sm:text-base font-black text-slate-900">{proj.title}</h4>
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-slate-900 hover:scale-105 transition-transform text-white">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-xs leading-normal text-slate-600 font-medium">
                  {proj.description}
                </p>
                {proj.tech && proj.tech.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {proj.tech.map((t, tidx) => (
                      <span
                        key={tidx}
                        className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wide bg-indigo-50 border border-indigo-200 text-indigo-700 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ==========================================
// 4. NEOBRUTALIST BOLD & LOUD LAYOUT
// ==========================================
function NeobrutalistTemplate({ data, accentColor, spacingClass }: { data: PortfolioData; accentColor: string; spacingClass: string }) {
  return (
    <div className={`flex flex-col ${spacingClass} font-sans`}>
      <section id="home" className="p-8 border-3 border-slate-900 rounded-none bg-[#ffffff] shadow-[8px_8px_0px_#000000] text-left flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-grow flex flex-col gap-4">
          <span className="self-start px-3 py-1 bg-yellow-300 border-2 border-slate-900 text-slate-900 font-black text-[10px] uppercase tracking-wider">
            ATTENTION FOLKS!
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-slate-900 leading-none">
            {data.name}
          </h1>
          <p className="text-[10px] font-black uppercase tracking-widest py-1 px-3 bg-slate-900 text-yellow-300 self-start font-mono">
            {data.profession}
          </p>
          <p className="text-xs sm:text-sm font-bold text-slate-700 max-w-xl leading-relaxed mt-2">
            {data.bio}
          </p>
          <div className="flex flex-wrap gap-2.5 mt-2 font-black">
            <a
              href={`mailto:${data.contact?.email}`}
              className="px-4 py-2 bg-red-400 border-2 border-slate-900 text-slate-900 text-[10px] uppercase tracking-wider shadow-[3px_3px_0px_#000000] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] active:scale-95 transition-all flex items-center justify-center font-mono"
            >
              HIRE ME
            </a>
            
            {/* Neobrutalist 3D Extruded Social Badges */}
            {[
              { field: "phone", icon: Phone, label: "PHONE", bg: "bg-emerald-300", href: data.contact?.phone ? `tel:${data.contact.phone}` : "" },
              { field: "linkedin", icon: Linkedin, label: "LINKEDIN", bg: "bg-blue-300", href: data.contact?.linkedin },
              { field: "instagram", icon: Instagram, label: "INSTAGRAM", bg: "bg-pink-300", href: data.contact?.instagram },
              { field: "facebook", icon: Facebook, label: "FACEBOOK", bg: "bg-indigo-300", href: data.contact?.facebook },
              { field: "github", icon: Github, label: "GITHUB", bg: "bg-slate-300", href: data.contact?.github },
              { field: "twitter", icon: Twitter, label: "TWITTER", bg: "bg-cyan-300", href: data.contact?.twitter },
              { field: "dribbble", icon: Dribbble, label: "DRIBBBLE", bg: "bg-rose-300", href: data.contact?.dribbble },
              { field: "youtube", icon: Youtube, label: "YOUTUBE", bg: "bg-orange-300", href: data.contact?.youtube },
              { field: "tiktok", icon: Music, label: "TIKTOK", bg: "bg-teal-300", href: data.contact?.tiktok }
            ].map((item) => {
              if (!item.href) return null;
              return (
                <a
                  key={item.field}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-3 py-2 ${item.bg} border-2 border-slate-900 text-slate-900 text-[9px] uppercase tracking-wider shadow-[3px_3px_0px_#000000] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] active:scale-95 transition-all flex items-center gap-1.5 font-mono`}
                >
                  <item.icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
        <div className="shrink-0 flex justify-center">
          <div className="w-40 h-40 border-3 border-slate-900 shadow-[6px_6px_0px_#000000] rounded-none overflow-hidden p-1.5 bg-[#f8fafc]">
            <img src={data.avatar} alt={data.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 text-left">
        <div className="lg:col-span-5 p-6 border-3 border-slate-900 bg-teal-100 shadow-[6px_6px_0px_#000000] flex flex-col gap-4">
          <h3 className="text-2xl font-black uppercase text-slate-900 tracking-tight font-mono">MISSION RECORD</h3>
          <p className="text-xs sm:text-sm font-bold leading-relaxed text-slate-800">
            {data.about}
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { val: "5+", label: "Years Exp", bg: "bg-cyan-200" },
            { val: "50+", label: "Projects Completed", bg: "bg-yellow-250" },
            { val: "30+", label: "Happy Clients", bg: "bg-lime-200" }
          ].map((stat, sidx) => (
            <div
              key={sidx}
              className={`p-5 border-3 border-slate-900 shadow-[4px_4px_0px_#000000] flex flex-col text-left justify-center ${stat.bg}`}
            >
              <span className="text-3xl font-black text-slate-900 tracking-tight">{stat.val}</span>
              <span className="text-[9px] font-black uppercase tracking-wider block mt-1 text-slate-800">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {data.skills && data.skills.length > 0 && (
        <section id="skills" className="p-6 border-3 border-slate-900 bg-white shadow-[6px_6px_0px_#000000] flex flex-col gap-4 text-left">
          <h3 className="text-2xl font-black uppercase text-slate-900 tracking-tight">EXPERTISE INDEX</h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, skidx) => (
              <span
                key={skidx}
                className="px-4 py-2 text-xs font-black uppercase border-2 border-slate-900 bg-yellow-100 text-slate-900 shadow-[2px_2px_0px_#000000]"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {data.experience && data.experience.length > 0 && (
        <section id="experience" className="flex flex-col gap-6 text-left">
          <h3 className="text-2xl font-black uppercase text-slate-900 tracking-tight font-mono">TIMELINE MATRIX</h3>
          <div className="flex flex-col gap-6">
            {data.experience.map((exp) => (
              <div key={exp.id} className="p-6 border-3 border-slate-900 bg-white shadow-[6px_6px_0px_#000000] flex flex-col sm:flex-row justify-between gap-4 relative">
                <span className="px-2.5 py-1 bg-yellow-250 border-2 border-slate-900 text-[9px] font-black uppercase tracking-wider self-start sm:self-center font-mono shadow-[2px_2px_0px_#000000]">
                  {exp.duration}
                </span>
                <div className="flex-grow flex flex-col gap-1 text-left sm:pl-4">
                  <h4 className="text-sm font-black text-slate-900">{exp.role}</h4>
                  <span className="text-xs font-black text-red-500 uppercase">{exp.company}</span>
                  <p className="text-xs font-bold text-slate-600 leading-relaxed mt-1">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects && data.projects.length > 0 && (
        <section id="projects" className="flex flex-col gap-6 text-left">
          <h3 className="text-2xl font-black uppercase text-slate-900 tracking-tight">WORKS REGISTRY</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.projects.map((proj) => (
              <div
                key={proj.id}
                className="p-5 border-3 border-slate-900 bg-white shadow-[6px_6px_0px_#000000] flex flex-col gap-4 text-left hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-black text-slate-900">{proj.title}</h4>
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" className="p-1 border-2 border-slate-900 bg-yellow-300 shadow-[2px_2px_0px_#000000] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-slate-900 flex items-center justify-center">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-xs leading-normal font-bold text-slate-650 flex-grow">
                  {proj.description}
                </p>
                {proj.tech && proj.tech.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {proj.tech.map((t, tidx) => (
                      <span
                        key={tidx}
                        className="px-2 py-0.5 rounded-none text-[8px] font-black uppercase border border-slate-900 bg-red-100 text-slate-800 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ==========================================
// 5. GLASSMORPHISM PREMIUM GRID LAYOUT
// ==========================================
function GlassmorphismTemplate({ data, accentColor, spacingClass }: { data: PortfolioData; accentColor: string; spacingClass: string }) {
  return (
    <div className={`flex flex-col ${spacingClass} font-sans relative`}>
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-cyan-400/10 blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-40 right-10 w-80 h-80 rounded-full bg-purple-400/10 blur-[100px] pointer-events-none"></div>

      <section id="home" className="p-8 rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-md shadow-xl text-left flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
        <div className="flex-grow flex flex-col gap-4 relative z-10">
          <span className="self-start px-2.5 py-0.5 rounded-full bg-cyan-50 border border-cyan-200/50 text-[9px] font-black uppercase tracking-wider text-cyan-600 font-mono">
            🪄 DIGITAL SANCTUARY
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 mt-1 leading-none">
            {data.name}
          </h1>
          <p style={{ color: accentColor }} className="text-xs font-black uppercase tracking-widest font-mono">
            {data.profession}
          </p>
          <p className="text-xs sm:text-sm font-light text-slate-650 max-w-xl leading-relaxed mt-1">
            {data.bio}
          </p>
          <div className="flex flex-wrap gap-2.5 mt-2">
            <a
              href={`mailto:${data.contact?.email}`}
              className="px-4 py-1.5 rounded-xl text-white font-extrabold text-[10px] uppercase tracking-wider transition-all hover:scale-102 hover:brightness-105 shadow-md flex items-center justify-center font-mono"
              style={{ background: `linear-gradient(135deg, ${accentColor}, #06b6d4)` }}
            >
              Connect
            </a>
            
            {/* Frosted Translucent Glass Social Capsules */}
            {[
              { field: "phone", icon: Phone, label: "Phone", href: data.contact?.phone ? `tel:${data.contact.phone}` : "" },
              { field: "linkedin", icon: Linkedin, label: "LinkedIn", href: data.contact?.linkedin },
              { field: "instagram", icon: Instagram, label: "Instagram", href: data.contact?.instagram },
              { field: "facebook", icon: Facebook, label: "Facebook", href: data.contact?.facebook },
              { field: "github", icon: Github, label: "GitHub", href: data.contact?.github },
              { field: "twitter", icon: Twitter, label: "Twitter", href: data.contact?.twitter },
              { field: "dribbble", icon: Dribbble, label: "Dribbble", href: data.contact?.dribbble },
              { field: "youtube", icon: Youtube, label: "YouTube", href: data.contact?.youtube },
              { field: "tiktok", icon: Music, label: "TikTok", href: data.contact?.tiktok }
            ].map((item) => {
              if (!item.href) return null;
              return (
                <a
                  key={item.field}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl border border-white/60 bg-white/30 backdrop-blur-sm text-slate-800 font-extrabold text-[9px] uppercase tracking-wider transition-all hover:scale-102 hover:bg-white/60 shadow-sm flex items-center gap-1.5 font-mono"
                  style={{
                    boxShadow: "inset 0 1px 1px rgba(255,255,255,0.4)"
                  }}
                >
                  <item.icon className="w-3 h-3 text-slate-650" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
        <div className="shrink-0 flex justify-center relative z-10">
          <div className="w-36 h-36 rounded-[2rem] border border-white/70 shadow-lg overflow-hidden bg-white/20 p-2 backdrop-blur-sm">
            <img src={data.avatar} alt={data.name} className="w-full h-full object-cover rounded-[1.5rem]" />
          </div>
        </div>
      </section>

      <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 text-left">
        <div className="lg:col-span-5 p-6 rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-md shadow-xl flex flex-col gap-4">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-mono">ABOUT ME</span>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-light">
            {data.about}
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { val: "5+", label: "Years Experience" },
            { val: "50+", label: "Projects Completed" },
            { val: "30+", label: "Clients Satisfied" }
          ].map((stat, sidx) => (
            <div
              key={sidx}
              className="p-5 rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-md shadow-md flex flex-col text-left justify-center hover:scale-[1.02] transition-transform"
            >
              <span className="text-2xl font-black block tracking-tight text-slate-900">{stat.val}</span>
              <span className="text-[8px] font-bold uppercase tracking-wider block mt-1.5 text-slate-400 font-mono leading-tight">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {data.skills && data.skills.length > 0 && (
        <section id="skills" className="p-6 rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-md shadow-xl flex flex-col gap-4 text-left">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-mono">Expertise Matrix</span>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, skidx) => (
              <span
                key={skidx}
                className="px-3.5 py-1.5 text-xs font-bold rounded-xl border border-white/70 bg-white/60 text-slate-700 shadow-sm hover:bg-white/85 transition-colors"
              >
                ✦ {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {data.experience && data.experience.length > 0 && (
        <section id="experience" className="flex flex-col gap-4 text-left">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-mono pl-4">Career Timeline</span>
          <div className="flex flex-col gap-4">
            {data.experience.map((exp) => (
              <div key={exp.id} className="p-5 rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-md shadow-lg flex flex-col sm:flex-row justify-between gap-4">
                <span className="px-3 py-1 rounded-xl bg-white/70 border border-white text-[9px] font-extrabold tracking-wider text-slate-600 self-start sm:self-center font-mono shadow-sm">
                  {exp.duration}
                </span>
                <div className="flex-grow flex flex-col gap-1 text-left sm:pl-4">
                  <h4 className="text-sm font-black text-slate-900">{exp.role}</h4>
                  <span className="text-xs font-mono font-bold text-cyan-600 uppercase">{exp.company}</span>
                  <p className="text-xs font-light text-slate-600 leading-relaxed mt-1">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects && data.projects.length > 0 && (
        <section id="projects" className="flex flex-col gap-4 text-left">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 font-mono pl-4">Selected Works</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.projects.map((proj) => (
              <div
                key={proj.id}
                className="p-5 rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-md shadow-lg flex flex-col gap-4 text-left hover:scale-[1.01] hover:bg-white/50 transition-all duration-350"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">{proj.title}</h4>
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ color: accentColor }} className="p-1.5 rounded-xl border border-white bg-white/80 shadow-sm hover:scale-105 transition-transform">
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-xs leading-normal font-light text-slate-600 flex-grow">
                  {proj.description}
                </p>
                {proj.tech && proj.tech.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {proj.tech.map((t, tidx) => (
                      <span
                        key={tidx}
                        className="px-2 py-0.5 rounded-lg text-[9px] font-extrabold bg-white/70 border border-white/60 text-slate-500 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ==========================================
// 7. CLASSIC PROFESSIONAL LAYOUT
// ==========================================
function ClassicTemplate({ data, accentColor, spacingClass }: { data: PortfolioData; accentColor: string; spacingClass: string }) {
  return (
    <div className={`flex flex-col bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden font-sans`}>
      {/* Hero Section */}
      <section id="home" className="flex flex-col md:flex-row items-center justify-between p-10 md:p-16 bg-slate-50 border-b border-slate-200">
        <div className="flex-1 flex flex-col gap-4 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{data.profession}</span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            Hi, I'm {data.name}
          </h1>
          <p className="text-sm text-slate-600 max-w-lg leading-relaxed mt-2">
            {data.bio}
          </p>
          <div className="flex gap-4 mt-6">
             <button style={{ backgroundColor: accentColor }} className="px-6 py-2.5 rounded text-white font-bold text-sm shadow hover:opacity-90 transition">
               View Portfolio
             </button>
             <button className="px-6 py-2.5 rounded border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-100 transition">
               Contact Me
             </button>
          </div>
        </div>
        <div className="flex-1 flex justify-end mt-10 md:mt-0">
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-8 border-white shadow-xl">
             <img src={data.avatar} alt={data.name} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`p-10 md:p-16 ${spacingClass}`}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">About Me</h2>
          <div className="w-16 h-1 mx-auto mb-8 rounded" style={{ backgroundColor: accentColor }}></div>
          <p className="text-sm text-slate-600 leading-relaxed">
            {data.about}
          </p>
        </div>
      </section>

      {/* Experience Section */}
      {data.experience && data.experience.length > 0 && (
        <section id="experience" className={`p-10 md:p-16 bg-slate-50 border-y border-slate-200 ${spacingClass}`}>
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Professional Experience</h2>
          <div className="w-16 h-1 mx-auto mb-10 rounded" style={{ backgroundColor: accentColor }}></div>
          <div className="max-w-4xl mx-auto flex flex-col gap-6">
            {data.experience.map((exp) => (
              <div key={exp.id} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6">
                <div className="shrink-0 md:w-1/4">
                  <span className="text-sm font-bold text-slate-500 block">{exp.duration}</span>
                  {exp.logo && <img src={exp.logo} alt={exp.company} className="w-12 h-12 object-cover rounded mt-3 border border-slate-100" />}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-lg font-bold text-slate-900">{exp.role}</h3>
                  <span style={{ color: accentColor }} className="text-sm font-bold block mb-3">{exp.company}</span>
                  <p className="text-sm text-slate-600 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects Section */}
      {data.projects && data.projects.length > 0 && (
        <section id="projects" className={`p-10 md:p-16 ${spacingClass}`}>
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Featured Projects</h2>
          <div className="w-16 h-1 mx-auto mb-10 rounded" style={{ backgroundColor: accentColor }}></div>
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {data.projects.map((proj) => (
               <div key={proj.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow hover:shadow-lg transition flex flex-col text-left">
                 {proj.image ? (
                   <img src={proj.image} alt={proj.title} className="w-full h-48 object-cover border-b border-slate-100" />
                 ) : (
                   <div className="w-full h-48 bg-slate-100 border-b border-slate-100 flex items-center justify-center">
                     <span className="text-slate-400 font-bold text-xs uppercase">No Image</span>
                   </div>
                 )}
                 <div className="p-5 flex-1 flex flex-col">
                   <h3 className="text-base font-bold text-slate-900 mb-2">{proj.title}</h3>
                   <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-1">{proj.description}</p>
                   {proj.tech && proj.tech.length > 0 && (
                     <div className="flex flex-wrap gap-2 mb-4">
                       {proj.tech.map(t => <span key={t} className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-1 rounded">{t}</span>)}
                     </div>
                   )}
                   <a href={proj.link} target="_blank" rel="noopener noreferrer" style={{ color: accentColor }} className="text-xs font-bold hover:underline">
                     View Project &rarr;
                   </a>
                 </div>
               </div>
             ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ==========================================
// 8. SAWAD / BENTO GRID LAYOUT
// ==========================================
function SawadTemplate({ data, accentColor, spacingClass }: { data: PortfolioData; accentColor: string; spacingClass: string }) {
  return (
    <div className={`flex flex-col bg-[#050505] text-white rounded-[2.5rem] overflow-hidden font-sans border border-white/[0.08] p-3 md:p-5 gap-3 md:gap-5 shadow-2xl relative bg-[url('https://framerusercontent.com/images/rR6HYXBrMmX4cTwEXZHNm5fTkw.png')] bg-repeat opacity-100`}>
      {/* Background ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 opacity-15 pointer-events-none blur-[120px]" style={{ backgroundColor: accentColor }}></div>

      {/* Top Section - Hero & About Grid */}
      <section id="home" className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5 relative z-10">
        {/* Main Hero Card */}
        <div className="md:col-span-2 bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-10 md:p-14 flex flex-col justify-between group hover:border-white/[0.1] transition-all relative overflow-hidden backdrop-blur-xl">
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
           <div className="relative z-10">
             <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.05] text-[11px] font-medium text-white/60 mb-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md">
               <span className="w-2 h-2 rounded-full animate-pulse shadow-[0_0_8px_currentColor]" style={{ backgroundColor: accentColor, color: accentColor }}></span>
               Available for work
             </span>
             <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tighter text-white leading-[1.1] mb-6 max-w-2xl">
               I'm {data.name}, a <span style={{ color: accentColor }} className="italic font-light">{data.profession}</span> crafting digital experiences.
             </h1>
           </div>
           <p className="text-white/40 text-sm md:text-base leading-relaxed max-w-md relative z-10 font-normal">
             {data.bio}
           </p>
        </div>

        {/* Profile Card */}
        <div className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-3 flex flex-col items-center justify-center group hover:border-white/[0.1] transition-all aspect-square md:aspect-auto backdrop-blur-xl">
          <div className="w-full h-full rounded-[1.25rem] overflow-hidden grayscale-[0.8] hover:grayscale-0 transition-all duration-700 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10"></div>
            <img src={data.avatar} alt={data.name} className="w-full h-full object-cover transform scale-[1.02] group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute bottom-6 left-6 z-20">
          <span className="text-white font-medium block text-xl tracking-tight">{data.name}</span>
              <span className="text-white/40 text-xs font-mono mt-1 block">{data.profession}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Middle Section - Stats & Skills Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-5 relative z-10">
        {/* About / Text Box */}
        <div className="md:col-span-2 bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-10 group hover:border-white/[0.1] transition-all backdrop-blur-xl">
          <h3 className="text-white/50 text-[11px] font-medium tracking-widest mb-6 uppercase">About Me</h3>
          <p className="text-white/80 text-sm md:text-base leading-relaxed font-normal">
            {data.about}
          </p>
        </div>

        {/* Location Card */}
        <div className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-8 flex flex-col justify-between group hover:border-white/[0.1] transition-all backdrop-blur-xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 opacity-5 translate-x-4 -translate-y-4">
              <Globe className="w-full h-full" />
           </div>
           <h3 className="text-white/50 text-[11px] font-medium tracking-widest uppercase mb-auto relative z-10">Base</h3>
           <div className="relative z-10 mt-10">
             <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center mb-3">
               <Globe className="w-4 h-4 text-white" />
             </div>
             <p className="text-white font-medium text-lg tracking-tight">{data.contact?.location || "Global"}</p>
             <p className="text-white/40 text-xs mt-1">Available worldwide</p>
           </div>
        </div>

        {/* Status/Music Card */}
        <div className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-8 flex flex-col justify-between group hover:border-white/[0.1] transition-all backdrop-blur-xl relative overflow-hidden">
           <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500" style={{ backgroundColor: accentColor }}></div>
           <h3 className="text-white/50 text-[11px] font-medium tracking-widest uppercase mb-auto relative z-10">Vibe</h3>
           <div className="relative z-10 mt-10">
             <div className="w-8 h-8 rounded-full bg-[#1db954]/20 border border-[#1db954]/30 flex items-center justify-center mb-3 animate-pulse">
               <Music className="w-4 h-4 text-[#1db954]" />
             </div>
             <p className="text-white font-medium text-lg tracking-tight">Focus Flow</p>
             <p className="text-white/40 text-xs mt-1">Currently building</p>
           </div>
        </div>

        {/* Social Links Row */}
        <div className="md:col-span-2 grid grid-cols-2 gap-3 md:gap-5">
           <a href={data.contact?.linkedin || "#"} target="_blank" rel="noopener noreferrer" className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-6 flex items-center justify-between group hover:border-white/[0.1] transition-all backdrop-blur-xl">
             <div className="flex items-center gap-3">
               <Linkedin className="w-5 h-5 text-white/50 group-hover:text-[#0a66c2] transition-colors" />
               <span className="text-white/80 font-medium text-sm">LinkedIn</span>
             </div>
             <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white transition-colors" />
           </a>
           <a href={data.contact?.github || "#"} target="_blank" rel="noopener noreferrer" className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-6 flex items-center justify-between group hover:border-white/[0.1] transition-all backdrop-blur-xl">
             <div className="flex items-center gap-3">
               <Github className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
               <span className="text-white/80 font-medium text-sm">GitHub</span>
             </div>
             <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white transition-colors" />
           </a>
        </div>

        {/* Experience Stats */}
        <div className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-6 flex flex-col justify-center items-center text-center group hover:border-white/[0.1] transition-all backdrop-blur-xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500" style={{ backgroundColor: accentColor }}></div>
          <span className="text-5xl font-light tracking-tighter text-white mb-1 relative z-10">{data.experience?.length || 0}</span>
          <span className="text-white/50 text-[10px] font-medium tracking-widest uppercase relative z-10">Roles</span>
        </div>

        {/* Projects Stats */}
        <div className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-6 flex flex-col justify-center items-center text-center group hover:border-white/[0.1] transition-all backdrop-blur-xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500" style={{ backgroundColor: accentColor }}></div>
          <span className="text-5xl font-light tracking-tighter text-white mb-1 relative z-10">{data.projects?.length || 0}</span>
          <span className="text-white/50 text-[10px] font-medium tracking-widest uppercase relative z-10">Projects</span>
        </div>
      </section>

      {/* Projects Grid */}
      {data.projects && data.projects.length > 0 && (
        <section id="projects" className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
             {data.projects.map((proj) => (
               <div key={proj.id} className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-3 group hover:border-white/[0.1] transition-all flex flex-col backdrop-blur-xl">
                 <div className="w-full h-56 md:h-80 rounded-2xl overflow-hidden relative mb-5 border border-white/5">
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000" />
                    ) : (
                      <div className="w-full h-full bg-white/[0.02] flex items-center justify-center">
                        <span className="text-white/20 text-xs">No image</span>
                      </div>
                    )}
                 </div>
                 <div className="px-5 pb-5 flex flex-col flex-1">
                   <div className="flex items-start justify-between mb-2">
                     <h4 className="text-white font-medium text-2xl tracking-tight leading-tight">{proj.title}</h4>
                     <a href={proj.link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-white/50 hover:bg-white hover:text-black hover:border-white transition-all shrink-0 -mt-1 group/btn">
                       <ArrowUpRight className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                     </a>
                   </div>
                   <p className="text-white/40 text-sm leading-relaxed mb-8 flex-1 font-normal">{proj.description}</p>
                   {proj.tech && proj.tech.length > 0 && (
                     <div className="flex flex-wrap gap-2 mt-auto">
                       {proj.tech.map((t) => (
                         <span key={t} className="px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.05] text-white/40 text-[11px] font-medium tracking-wide">
                           {t}
                         </span>
                       ))}
                     </div>
                   )}
                 </div>
               </div>
             ))}
          </div>
        </section>
      )}
      
      {/* Experience Timeline */}
      {data.experience && data.experience.length > 0 && (
        <section id="experience" className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-10 md:p-14 group hover:border-white/[0.1] transition-all backdrop-blur-xl relative z-10">
          <h3 className="text-white/30 text-[11px] font-medium uppercase tracking-widest mb-10">Experience</h3>
          <div className="flex flex-col gap-10">
            {data.experience.map((exp) => (
              <div key={exp.id} className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/[0.03] pb-10 last:border-0 last:pb-0 gap-6">
                <div className="flex items-center gap-6">
                   {exp.logo ? (
                     <div className="w-16 h-16 rounded-[1.25rem] overflow-hidden bg-white/[0.02] shrink-0 border border-white/[0.05] p-2 shadow-inner">
                       <img src={exp.logo} alt={exp.company} className="w-full h-full object-cover rounded-[0.75rem]" />
                     </div>
                   ) : (
                     <div className="w-16 h-16 rounded-[1.25rem] bg-white/[0.02] shrink-0 border border-white/[0.05] flex items-center justify-center text-white/30 font-light text-xl shadow-inner">
                       {exp.company.charAt(0)}
                     </div>
                   )}
                   <div>
                     <h4 className="text-white font-medium text-xl mb-1 tracking-tight">{exp.role}</h4>
                     <span className="text-white/40 text-sm font-normal">{exp.company}</span>
                   </div>
                </div>
                <div className="text-white/30 text-xs font-mono px-4 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05] inline-block w-fit">
                  {exp.duration}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer / Connect */}
      <footer className="bg-[#0f0f0f]/90 border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] rounded-3xl p-10 md:p-16 flex flex-col items-center justify-center text-center group hover:border-white/[0.1] transition-all gap-8 backdrop-blur-xl relative z-10 overflow-hidden">
         <div className="absolute inset-0 opacity-[0.08] pointer-events-none" style={{ background: `radial-gradient(circle at 50% 120%, ${accentColor}, transparent 70%)` }}></div>
         <h2 className="text-4xl md:text-5xl font-normal tracking-tight text-white relative z-10">Let's build something.</h2>
         <a href={`mailto:${data.contact?.email}`} style={{ backgroundColor: accentColor }} className="px-8 py-4 rounded-full text-black font-medium text-sm hover:scale-105 active:scale-95 transition-transform shadow-[0_0_40px_rgba(0,0,0,0.4)] shadow-current relative z-10 flex items-center gap-3">
           Get in touch <ArrowRight className="w-4 h-4" />
         </a>
      </footer>
    </div>
  );
}

// ==========================================
// 9. INTERESTING BANNER COMPONENT
// ==========================================
function InterestingBanner({ accentColor }: { accentColor: string }) {
  return (
    <section className="w-full mt-4 mb-4">
      <div className="relative w-full rounded-[2rem] overflow-hidden border border-slate-200/60 bg-white shadow-lg p-10 md:p-14 text-center group transition-all duration-300 hover:shadow-xl">
        {/* Background Gradients and Effects */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none"></div>
        <div 
          className="absolute inset-0 opacity-[0.15] pointer-events-none transition-all duration-700 group-hover:scale-110"
          style={{ background: `radial-gradient(circle at 50% 120%, ${accentColor}, transparent 60%)` }}
        ></div>
        
        <div className="relative z-10 flex flex-col items-center justify-center gap-4">
          <div className="px-3 py-1 bg-slate-50 text-slate-500 rounded-full border border-slate-100 text-[9px] font-black uppercase tracking-widest shadow-sm inline-flex items-center gap-1.5">
            <span style={{ backgroundColor: accentColor }} className="w-1.5 h-1.5 rounded-full animate-pulse"></span>
            Currently Exploring
          </div>
          
          <h3 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            Ideas & <span style={{ color: accentColor }}>Interests</span>
          </h3>
          
          <p className="text-sm text-slate-500 font-medium max-w-lg mx-auto mb-4">
            Constantly learning and experimenting with modern paradigms to build the future of the web.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-3xl">
            {["Blockchains & Web3", "AI & Machine Learning", "Cafe Ideas & Concepts", "Creative Coding", "Sustainable Tech", "Future Interfaces"].map((idea, i) => (
              <span 
                key={i}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-sm hover:-translate-y-1 transition-all cursor-default relative overflow-hidden group/badge"
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover/badge:opacity-10 transition-opacity duration-300"
                  style={{ backgroundColor: accentColor }}
                ></div>
                <span className="relative z-10 flex items-center gap-1.5">
                  <span style={{ color: accentColor }}>#</span>
                  {idea}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 10. CYBERPUNK HACKER LAYOUT
// ==========================================
function CyberpunkTemplate({ data, accentColor, spacingClass }: { data: PortfolioData; accentColor: string; spacingClass: string }) {
  const neonColor = accentColor !== "#3b82f6" ? accentColor : "#00ff41";
  
  return (
    <div className={`flex flex-col bg-[#050505] text-[#00ff41] font-mono border border-[${neonColor}]/30 rounded-xl overflow-hidden shadow-[0_0_20px_rgba(0,255,65,0.1)] relative`}>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none"></div>
      
      {/* Header */}
      <header className="p-8 border-b border-[#00ff41]/20 bg-[#00ff41]/[0.02]">
        <div className="flex flex-col md:flex-row items-center gap-8">
           <div className="w-32 h-32 rounded-none border-2 border-[#00ff41] overflow-hidden p-1 shadow-[0_0_15px_rgba(0,255,65,0.3)] shrink-0">
             <img src={data.avatar} alt={data.name} className="w-full h-full object-cover grayscale contrast-150" />
           </div>
           <div className="text-left flex-1">
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-[#00ff41] drop-shadow-[0_0_8px_rgba(0,255,65,0.5)]">
                {data.name}_
              </h1>
              <span className="text-[#00ff41]/70 text-lg uppercase mt-2 block">{data.profession}</span>
              <p className="text-[#00ff41]/50 text-sm mt-4 max-w-xl leading-relaxed">{data.bio}</p>
           </div>
        </div>
      </header>

      {/* Grid Layout */}
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Experience */}
        <section className="border border-[#00ff41]/20 bg-[#00ff41]/[0.02] p-6 shadow-[inset_0_0_20px_rgba(0,255,65,0.02)]">
          <h2 className="text-xl uppercase font-bold border-b border-[#00ff41]/30 pb-3 mb-6 flex items-center gap-3">
             <span className="w-3 h-3 bg-[#00ff41] animate-pulse"></span> SYS.EXPERIENCE
          </h2>
          <div className="flex flex-col gap-6">
            {data.experience?.map(exp => (
              <div key={exp.id} className="text-left border-l-2 border-[#00ff41]/40 pl-4">
                <span className="text-xs text-[#00ff41]/50 bg-[#00ff41]/10 px-2 py-1 uppercase">{exp.duration}</span>
                <h3 className="text-lg font-bold mt-2 uppercase">{exp.role}</h3>
                <span className="text-[#00ff41]/70 text-sm block mb-2">@ {exp.company}</span>
                <p className="text-xs text-[#00ff41]/50">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="border border-[#00ff41]/20 bg-[#00ff41]/[0.02] p-6 shadow-[inset_0_0_20px_rgba(0,255,65,0.02)]">
          <h2 className="text-xl uppercase font-bold border-b border-[#00ff41]/30 pb-3 mb-6 flex items-center gap-3">
             <span className="w-3 h-3 bg-[#00ff41] animate-pulse"></span> SYS.PROJECTS
          </h2>
          <div className="flex flex-col gap-6">
            {data.projects?.map(proj => (
              <div key={proj.id} className="text-left group relative">
                <div className="border border-[#00ff41]/20 p-4 hover:bg-[#00ff41]/10 transition-colors">
                  <h3 className="text-lg font-bold uppercase mb-2">&gt; {proj.title}</h3>
                  <p className="text-xs text-[#00ff41]/60 mb-4">{proj.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {proj.tech?.map(t => <span key={t} className="text-[10px] bg-[#00ff41]/20 px-1 py-0.5 uppercase">{t}</span>)}
                  </div>
                  <a href={proj.link} className="text-xs uppercase border border-[#00ff41]/50 px-3 py-1 hover:bg-[#00ff41] hover:text-black transition-colors inline-block">INITIATE_LINK</a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

// ==========================================
// 11. AURORA SAAS LAYOUT
// ==========================================
function AuroraTemplate({ data, accentColor, spacingClass }: { data: PortfolioData; accentColor: string; spacingClass: string }) {
  return (
    <div className={`flex flex-col bg-[#020617] text-white rounded-[2rem] overflow-hidden font-sans relative shadow-2xl`}>
      {/* Animated Aurora Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full opacity-30 blur-[100px] animate-pulse" style={{ backgroundColor: accentColor }}></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full opacity-20 blur-[100px]"></div>
      
      {/* Hero Section */}
      <section className="relative z-10 p-12 md:p-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/70 mb-8 backdrop-blur-md">
           <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: accentColor }}></span>
           {data.profession}
        </div>
        <div className="w-32 h-32 rounded-full overflow-hidden border border-white/20 p-1 mb-8 shadow-2xl shrink-0">
          <img src={data.avatar} alt={data.name} className="w-full h-full object-cover rounded-full" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
          {data.name}
        </h1>
        <p className="text-lg md:text-xl text-white/50 max-w-2xl font-light leading-relaxed mb-10">
          {data.bio}
        </p>
        <div className="flex gap-4">
           <button style={{ backgroundColor: accentColor }} className="px-8 py-3.5 rounded-full text-white font-medium text-sm shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:opacity-90 transition-opacity">
             View Works
           </button>
           <button className="px-8 py-3.5 rounded-full bg-white/5 border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-colors">
             Contact Me
           </button>
        </div>
      </section>

      {/* Grid Layout */}
      <div className="relative z-10 p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Experience */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
          <h2 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-8">Career Timeline</h2>
          <div className="flex flex-col gap-8">
            {data.experience?.map(exp => (
              <div key={exp.id} className="text-left flex gap-4">
                 {exp.logo ? (
                   <img src={exp.logo} alt={exp.company} className="w-12 h-12 rounded-xl object-cover border border-white/10 shrink-0" />
                 ) : (
                   <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 font-bold shrink-0">{exp.company.charAt(0)}</div>
                 )}
                 <div>
                   <h3 className="text-lg font-medium text-white/90">{exp.role}</h3>
                   <span style={{ color: accentColor }} className="text-sm block mb-1">{exp.company}</span>
                   <span className="text-xs text-white/30 block mb-3 font-mono">{exp.duration}</span>
                   <p className="text-sm text-white/50 leading-relaxed font-light">{exp.description}</p>
                 </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col gap-6">
          <h2 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-2">Selected Works</h2>
          {data.projects?.map(proj => (
            <div key={proj.id} className="group flex flex-col gap-4 text-left p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
              <div className="w-full h-48 rounded-xl overflow-hidden border border-white/10">
                 {proj.image ? (
                   <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 ) : (
                   <div className="w-full h-full bg-white/5 flex items-center justify-center text-white/20 text-xs">No image</div>
                 )}
              </div>
              <div>
                <h3 className="text-xl font-medium text-white mb-2">{proj.title}</h3>
                <p className="text-sm text-white/50 font-light mb-4">{proj.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {proj.tech?.map(t => <span key={t} className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded-md text-white/40">{t}</span>)}
                </div>
                <a href={proj.link} style={{ color: accentColor }} className="text-sm font-medium hover:underline inline-flex items-center gap-1">
                  Explore <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}

// ==========================================
// 11. KINETIC TYPOGRAPHY LAYOUT
// ==========================================
function KineticTemplate({ data, accentColor, spacingClass }: any) {
  return (
    <div id="home" className={`w-full bg-[#0a0a0a] min-h-screen text-white font-sans overflow-x-hidden ${spacingClass}`}>
      {/* Kinetic Navbar */}
      <nav className="w-full px-8 py-6 flex justify-between items-center fixed top-0 z-50 mix-blend-difference">
         <div className="text-xl font-black uppercase tracking-widest">{data.name.split(" ")[0]}</div>
         <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-wider text-white/50">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
         </div>
      </nav>

      <div className="relative w-full h-screen flex flex-col items-center justify-center border-b-[20px] border-black">
        {/* Giant background text */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-20">
           <h1 className="text-[20vw] font-black italic tracking-tighter text-white whitespace-nowrap rotate-[-10deg] mix-blend-overlay uppercase animate-pulse">
             {data.name.split(" ")[0]}
           </h1>
        </div>
        
        <div className="z-10 bg-black px-8 py-4 border-[4px] border-white/10 rotate-[-2deg] shadow-[10px_10px_0_white] hover:rotate-0 transition-transform duration-300">
           <h2 className="text-6xl font-black uppercase text-white tracking-widest">{data.name}</h2>
        </div>
        <div className="z-10 mt-6 bg-white text-black px-6 py-2 text-2xl font-bold uppercase rotate-[2deg] shadow-[5px_5px_0_#ef4444]">
           {data.profession}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-32 grid grid-cols-1 md:grid-cols-2 gap-20">
         <div id="about" className="text-left flex flex-col gap-8">
            <h3 className="text-4xl font-black uppercase tracking-tighter" style={{ color: accentColor }}>Mission</h3>
            <p className="text-2xl font-medium leading-relaxed bg-white/5 p-8 border-l-8" style={{ borderColor: accentColor }}>{data.about}</p>
         </div>
         
         <div id="skills" className="flex flex-col gap-8">
            <h3 className="text-4xl font-black uppercase tracking-tighter" style={{ color: accentColor }}>Arsenal</h3>
            <div className="flex flex-wrap gap-4">
              {data.skills?.map((s: string) => (
                <span key={s} className="px-6 py-3 bg-white/10 text-xl font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors">{s}</span>
              ))}
            </div>
         </div>
      </div>

      {data.experience && data.experience.length > 0 && (
         <div id="experience" className="max-w-7xl mx-auto px-8 py-20">
            <h3 className="text-6xl font-black uppercase tracking-tighter mb-16" style={{ color: accentColor }}>Experience</h3>
            <div className="flex flex-col gap-12">
               {data.experience.map((exp: any) => (
                  <div key={exp.id} className="border-t-[4px] border-white/20 pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 hover:border-white transition-colors">
                     <div>
                        <h4 className="text-3xl font-black uppercase">{exp.company}</h4>
                        <p className="text-xl text-white/50 font-bold mt-2">{exp.duration}</p>
                     </div>
                     <div className="md:col-span-2">
                        <h5 className="text-3xl font-bold uppercase mb-4">{exp.role}</h5>
                        <p className="text-xl font-medium text-white/70 leading-relaxed">{exp.description}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      )}

      {data.projects && data.projects.length > 0 && (
         <div id="projects" className="max-w-7xl mx-auto px-8 py-20 mb-32">
            <h3 className="text-6xl font-black uppercase tracking-tighter mb-16" style={{ color: accentColor }}>Deployments</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {data.projects.map((proj: any) => (
                  <a key={proj.id} href={proj.link} className="group block">
                     <div className="w-full h-80 bg-white/5 border-[4px] border-transparent group-hover:border-white transition-all overflow-hidden relative">
                        {proj.image ? (
                           <img src={proj.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                        ) : (
                           <div className="w-full h-full flex items-center justify-center font-black text-4xl text-white/20">NO VISUAL</div>
                        )}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <span className="text-3xl font-black uppercase tracking-widest text-white border-2 border-white px-6 py-3">Access</span>
                        </div>
                     </div>
                     <h4 className="text-3xl font-black uppercase mt-6 mb-2">{proj.title}</h4>
                     <p className="text-lg text-white/50 font-bold">{proj.description}</p>
                  </a>
               ))}
            </div>
         </div>
      )}
    </div>
  );
}

// ==========================================
// 12. ANTI-GRID ORGANIC LAYOUT
// ==========================================
function OrganicTemplate({ data, accentColor, spacingClass }: any) {
  return (
    <div id="home" className={`w-full bg-[#f4f1ea] min-h-screen text-[#3e3932] font-serif overflow-hidden ${spacingClass}`}>
       {/* Organic Navbar */}
       <nav className="w-full max-w-6xl mx-auto px-10 py-8 flex justify-between items-center relative z-20">
          <div className="text-2xl tracking-tighter text-[#2d2925]">{data.name.split(" ")[0]}</div>
          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-[#8a8174]">
             <a href="#home" className="hover:text-[#84cc16] transition-colors">Home</a>
             <a href="#about" className="hover:text-[#84cc16] transition-colors">About</a>
             <a href="#skills" className="hover:text-[#84cc16] transition-colors">Skills</a>
             <a href="#experience" className="hover:text-[#84cc16] transition-colors">Experience</a>
             <a href="#projects" className="hover:text-[#84cc16] transition-colors">Projects</a>
          </div>
       </nav>

       <div className="max-w-6xl mx-auto px-10 py-16 relative">
          {/* Organic Blob Backgrounds */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#e2d5c3] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] opacity-40 blur-3xl -z-10" />
          <div className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-[#d5e2c3] rounded-[70%_30%_30%_70%/60%_40%_60%_40%] opacity-30 blur-3xl -z-10" />
          
          <div className="flex flex-col md:flex-row items-center gap-20">
             <div className="relative w-72 h-80 shrink-0">
                <div className="absolute inset-0 bg-[#84cc16] rounded-[30%_70%_70%_30%/30%_30%_70%_70%] opacity-20 transform -rotate-12 blur-sm" />
                {data.avatar ? (
                  <img src={data.avatar} alt="Avatar" className="w-full h-full object-cover rounded-[30%_70%_70%_30%/30%_30%_70%_70%] shadow-lg" />
                ) : (
                  <div className="w-full h-full bg-[#e2d5c3] rounded-[30%_70%_70%_30%/30%_30%_70%_70%] shadow-lg flex items-center justify-center font-bold text-4xl">
                     {data.name.charAt(0)}
                  </div>
                )}
             </div>

             <div className="flex-1 text-left space-y-8">
                <h1 className="text-7xl font-normal tracking-tight leading-none text-[#2d2925]">{data.name}</h1>
                <p className="text-2xl italic text-[#84cc16] font-light">{data.profession}</p>
                <div id="about">
                  <p className="text-xl leading-relaxed text-[#5a544a] max-w-2xl">{data.about}</p>
                </div>
                
                <div id="skills" className="pt-8 flex flex-wrap gap-4">
                   {data.skills?.map((s: string) => (
                      <span key={s} className="px-5 py-2 border border-[#d5cbbd] rounded-full text-sm font-sans tracking-widest uppercase hover:bg-[#84cc16] hover:text-white hover:border-[#84cc16] transition-all cursor-default">
                         {s}
                      </span>
                   ))}
                </div>
             </div>
          </div>
       </div>

       {data.experience && data.experience.length > 0 && (
         <div id="experience" className="max-w-4xl mx-auto px-10 py-20 relative">
            <h3 className="text-4xl italic text-[#2d2925] mb-12 text-center">My Journey</h3>
            <div className="relative border-l border-[#d5cbbd] ml-6 space-y-16">
               {data.experience.map((exp: any) => (
                  <div key={exp.id} className="relative pl-10 text-left">
                     <div className="absolute w-4 h-4 bg-[#84cc16] rounded-full -left-[8.5px] top-2" />
                     <p className="text-sm font-sans uppercase tracking-widest text-[#a89f91] mb-2">{exp.duration}</p>
                     <h4 className="text-2xl text-[#2d2925] mb-1">{exp.role} <span className="italic text-[#a89f91]">at</span> {exp.company}</h4>
                     <p className="text-[#5a544a] leading-relaxed mt-4 text-lg">{exp.description}</p>
                  </div>
               ))}
            </div>
         </div>
       )}

       {data.projects && data.projects.length > 0 && (
         <div id="projects" className="max-w-6xl mx-auto px-10 py-20 relative mb-20">
            <h3 className="text-4xl italic text-[#2d2925] mb-16 text-center">Selected Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
               {data.projects.map((proj: any, idx: number) => (
                  <div key={proj.id} className={`flex flex-col gap-6 ${idx % 2 !== 0 ? 'md:mt-24' : ''}`}>
                     <a href={proj.link} className="block overflow-hidden rounded-[40%_60%_70%_30%/40%_50%_60%_50%] hover:rounded-[50%_50%_50%_50%/50%_50%_50%_50%] transition-all duration-700 w-full h-80 relative group">
                        {proj.image ? (
                           <img src={proj.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        ) : (
                           <div className="w-full h-full bg-[#e2d5c3] flex items-center justify-center italic text-xl text-[#a89f91]">View Details</div>
                        )}
                     </a>
                     <div className="text-center">
                        <h4 className="text-2xl text-[#2d2925] mb-2">{proj.title}</h4>
                        <p className="text-[#5a544a] font-sans text-sm">{proj.description}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
       )}
    </div>
  );
}

// ==========================================
// 13. 90s RETRO MAXIMALIST LAYOUT
// ==========================================
function RetroTemplate({ data, accentColor, spacingClass }: any) {
  return (
    <div id="home" className={`w-full bg-[#ffeb3b] min-h-screen text-black font-mono overflow-x-hidden ${spacingClass} p-4 md:p-10`}>
       <div className="max-w-5xl mx-auto border-[4px] border-black bg-white shadow-[12px_12px_0_#000] relative">
          
          {/* Top Window Bar */}
          <div className="w-full h-10 border-b-[4px] border-black bg-pink-500 flex items-center px-4 gap-2">
             <div className="w-4 h-4 rounded-full border-2 border-black bg-white" />
             <div className="w-4 h-4 rounded-full border-2 border-black bg-white" />
             <div className="w-4 h-4 rounded-full border-2 border-black bg-white" />
             <div className="ml-auto font-black uppercase text-sm">Welcome.exe</div>
          </div>

          {/* Retro Navbar */}
          <nav className="w-full border-b-[4px] border-black bg-cyan-400 p-2 flex flex-wrap gap-2 justify-center">
             <a href="#home" className="px-4 py-1 bg-white border-[2px] border-black font-black uppercase text-xs hover:bg-yellow-400 transition-colors shadow-[2px_2px_0_#000]">Home</a>
             <a href="#about" className="px-4 py-1 bg-white border-[2px] border-black font-black uppercase text-xs hover:bg-yellow-400 transition-colors shadow-[2px_2px_0_#000]">About</a>
             <a href="#skills" className="px-4 py-1 bg-white border-[2px] border-black font-black uppercase text-xs hover:bg-yellow-400 transition-colors shadow-[2px_2px_0_#000]">Skills</a>
             <a href="#experience" className="px-4 py-1 bg-white border-[2px] border-black font-black uppercase text-xs hover:bg-yellow-400 transition-colors shadow-[2px_2px_0_#000]">Experience</a>
             <a href="#projects" className="px-4 py-1 bg-white border-[2px] border-black font-black uppercase text-xs hover:bg-yellow-400 transition-colors shadow-[2px_2px_0_#000]">Projects</a>
          </nav>

          <div className="p-8 md:p-16 flex flex-col items-center text-center space-y-10 relative">
             <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000)] bg-[size:20px_20px] bg-[position:0_0,10px_10px]" />
             
             <div className="relative z-10 w-40 h-40 border-[4px] border-black shadow-[6px_6px_0_#000] bg-cyan-400 rotate-3 flex items-center justify-center overflow-hidden">
                {data.avatar ? (
                  <img src={data.avatar} className="w-full h-full object-cover filter contrast-125 saturate-150" />
                ) : (
                  <span className="text-6xl font-black text-white" style={{ textShadow: "3px 3px 0 #000" }}>{data.name.charAt(0)}</span>
                )}
             </div>

             <div className="relative z-10 bg-black text-white p-4 inline-block -rotate-2">
                 <h1 className="text-5xl font-black uppercase tracking-tight text-yellow-400">{data.name}</h1>
             </div>
             
             <div className="relative z-10 bg-cyan-400 border-[3px] border-black p-3 inline-block shadow-[4px_4px_0_#000] rotate-1">
                 <h2 className="text-xl font-black uppercase">{data.profession}</h2>
             </div>

             <div id="about" className="relative z-10 bg-white border-[3px] border-black p-6 shadow-[6px_6px_0_#000] max-w-2xl text-left mt-8">
                 <h3 className="text-xl font-black uppercase mb-4 border-b-4 border-black inline-block">About_Me.txt</h3>
                 <p className="text-lg font-bold leading-relaxed">{data.about}</p>
             </div>

             <div id="skills" className="relative z-10 w-full max-w-2xl text-left mt-8">
                 <h3 className="text-xl font-black uppercase mb-4 bg-yellow-400 border-[3px] border-black p-2 inline-block shadow-[4px_4px_0_#000]">Skills.dat</h3>
                 <div className="flex flex-wrap gap-4">
                   {data.skills?.map((s: string) => (
                     <span key={s} className="px-4 py-2 bg-pink-500 text-white font-black uppercase border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-y-1 hover:shadow-[0_0_0_#000] transition-all cursor-pointer">
                       {s}
                     </span>
                   ))}
                 </div>
             </div>

             {data.experience && data.experience.length > 0 && (
                <div id="experience" className="relative z-10 w-full max-w-2xl text-left mt-12">
                   <h3 className="text-xl font-black uppercase mb-6 bg-cyan-400 border-[3px] border-black p-2 inline-block shadow-[4px_4px_0_#000]">Experience.log</h3>
                   <div className="flex flex-col gap-6">
                     {data.experience.map((exp: any) => (
                       <div key={exp.id} className="bg-white border-[3px] border-black p-4 shadow-[4px_4px_0_#000]">
                         <h4 className="font-black text-xl">{exp.role}</h4>
                         <div className="flex justify-between items-center mt-1 border-b-[2px] border-dashed border-black pb-2 mb-2">
                           <span className="font-bold text-pink-600">{exp.company}</span>
                           <span className="text-sm font-bold bg-black text-white px-2 py-1">{exp.duration}</span>
                         </div>
                         <p className="font-bold text-sm mt-2">{exp.description}</p>
                       </div>
                     ))}
                   </div>
                </div>
             )}

             {data.projects && data.projects.length > 0 && (
                <div id="projects" className="relative z-10 w-full max-w-2xl text-left mt-12">
                   <h3 className="text-xl font-black uppercase mb-6 bg-pink-500 text-white border-[3px] border-black p-2 inline-block shadow-[4px_4px_0_#000]">Projects.exe</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {data.projects.map((proj: any) => (
                       <div key={proj.id} className="bg-white border-[3px] border-black shadow-[6px_6px_0_#000] overflow-hidden">
                         {proj.image ? (
                            <img src={proj.image} alt={proj.title} className="w-full h-32 object-cover border-b-[3px] border-black" />
                         ) : (
                            <div className="w-full h-32 bg-yellow-400 border-b-[3px] border-black flex items-center justify-center font-black">NO IMAGE</div>
                         )}
                         <div className="p-4">
                            <h4 className="font-black text-lg truncate">{proj.title}</h4>
                            <p className="text-xs font-bold mt-2 line-clamp-2">{proj.description}</p>
                            <a href={proj.link} className="inline-block mt-4 bg-black text-white px-3 py-1 font-bold text-xs uppercase hover:bg-pink-500 transition-colors">Run</a>
                         </div>
                       </div>
                     ))}
                   </div>
                </div>
             )}

          </div>
       </div>
    </div>
  );
}

// ==========================================
// 14. IMMERSIVE 3D DEPTH LAYOUT
// ==========================================
function DepthTemplate({ data, accentColor, spacingClass }: any) {
  return (
    <div id="home" className={`w-full bg-[#030712] min-h-screen text-white font-sans overflow-x-hidden ${spacingClass} perspective-[2000px]`}>
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/30 via-slate-900 to-black fixed -z-10" />
       
       {/* Depth Navbar */}
       <nav className="w-full max-w-6xl mx-auto px-8 py-6 flex justify-center z-50">
          <div className="flex gap-4 md:gap-8 px-8 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm font-medium text-white/50 shadow-2xl">
             <a href="#home" className="hover:text-white transition-colors">Home</a>
             <a href="#about" className="hover:text-white transition-colors">About</a>
             <a href="#skills" className="hover:text-white transition-colors">Skills</a>
             <a href="#experience" className="hover:text-white transition-colors">Experience</a>
             <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          </div>
       </nav>

       <div className="max-w-6xl mx-auto px-8 py-10 flex flex-col items-center justify-center min-h-[80vh]">
          <div className="w-full max-w-3xl aspect-[16/9] rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_30px_100px_rgba(79,_70,_229,_0.3)] rotate-x-[15deg] rotate-y-[-10deg] p-12 flex flex-col justify-between group hover:rotate-0 hover:scale-[1.02] transition-all duration-700 ease-out preserve-3d">
             <div className="flex flex-col md:flex-row items-center gap-6 transform-translate-z-50 text-center md:text-left">
                {data.avatar ? (
                  <img src={data.avatar} className="w-24 h-24 rounded-2xl object-cover border border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.5)] shrink-0" />
                ) : (
                  <div className="w-24 h-24 shrink-0 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-3xl font-bold shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
                     {data.name.charAt(0)}
                  </div>
                )}
                <div>
                   <h1 className="text-5xl font-black tracking-tight text-white/90 drop-shadow-lg">{data.name}</h1>
                   <h2 className="text-xl font-medium text-indigo-400 mt-2">{data.profession}</h2>
                </div>
             </div>
             <div id="about" className="transform-translate-z-30 max-w-xl text-center md:text-left mt-8 md:mt-0">
                <p className="text-lg leading-relaxed text-white/60 font-light">{data.about}</p>
             </div>
             <div id="skills" className="flex flex-wrap justify-center md:justify-start gap-4 transform-translate-z-40 mt-8">
                {data.skills?.map((s: string) => (
                  <span key={s} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-white/70 shadow-lg">
                    {s}
                  </span>
                ))}
             </div>
          </div>
       </div>

       {data.experience && data.experience.length > 0 && (
         <div id="experience" className="max-w-6xl mx-auto px-8 py-20 flex flex-col items-center">
           <h3 className="text-4xl font-black tracking-tight text-white/90 mb-12">Experience</h3>
           <div className="w-full max-w-3xl space-y-8">
             {data.experience.map((exp: any) => (
                <div key={exp.id} className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-8 hover:bg-white/10 transition-colors shadow-lg">
                  <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
                     <h4 className="text-2xl font-bold text-white/90">{exp.role}</h4>
                     <span className="text-sm font-medium text-indigo-400">{exp.duration}</span>
                  </div>
                  <h5 className="text-lg text-white/70 mb-4">{exp.company}</h5>
                  <p className="text-white/50 leading-relaxed font-light">{exp.description}</p>
                </div>
             ))}
           </div>
         </div>
       )}

       {data.projects && data.projects.length > 0 && (
         <div id="projects" className="max-w-6xl mx-auto px-8 py-20 mb-20 flex flex-col items-center">
           <h3 className="text-4xl font-black tracking-tight text-white/90 mb-12">Projects</h3>
           <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
             {data.projects.map((proj: any) => (
                <div key={proj.id} className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden hover:scale-105 transition-transform duration-500 shadow-xl flex flex-col">
                  <div className="h-48 overflow-hidden relative">
                     {proj.image ? (
                        <img src={proj.image} className="w-full h-full object-cover" />
                     ) : (
                        <div className="w-full h-full bg-white/5 flex items-center justify-center font-bold text-white/30">No Image</div>
                     )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow text-left">
                     <h4 className="text-xl font-bold text-white/90 mb-2">{proj.title}</h4>
                     <p className="text-sm text-white/50 leading-relaxed mb-6 flex-grow">{proj.description}</p>
                     <a href={proj.link} className="self-start px-6 py-2 rounded-lg bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-medium hover:bg-indigo-500/40 transition-colors">View Project</a>
                  </div>
                </div>
             ))}
           </div>
         </div>
       )}
    </div>
  );
}

// ==========================================
// 15. EARTHY EDITORIAL LAYOUT
// ==========================================
function EditorialTemplate({ data, accentColor, spacingClass }: any) {
  return (
    <div id="home" className={`w-full bg-[#fcfbf9] min-h-screen text-[#3e3932] font-serif overflow-x-hidden ${spacingClass}`}>
       {/* Editorial Navbar */}
       <nav className="w-full border-b border-[#e5e0d8] bg-[#fcfbf9] relative z-20">
          <div className="max-w-7xl mx-auto px-10 py-4 flex justify-between items-center border-x border-[#e5e0d8]">
             <div className="font-sans text-xs uppercase tracking-[0.3em] font-bold">{data.name.split(" ")[0]}</div>
             <div className="hidden md:flex gap-10 font-sans text-xs uppercase tracking-widest text-[#8a8174]">
                <a href="#home" className="hover:text-[#b45309] transition-colors">Home</a>
                <a href="#about" className="hover:text-[#b45309] transition-colors">About</a>
                <a href="#skills" className="hover:text-[#b45309] transition-colors">Skills</a>
                <a href="#experience" className="hover:text-[#b45309] transition-colors">Experience</a>
                <a href="#projects" className="hover:text-[#b45309] transition-colors">Works</a>
             </div>
          </div>
       </nav>

       <div className="max-w-7xl mx-auto border-x border-[#e5e0d8] relative">
          
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[90vh] border-b border-[#e5e0d8]">
             {/* Left Column - Large Image */}
             <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-[#e5e0d8] p-10 flex flex-col">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#a89f91] mb-8">Vol. 1 — Portfolio</div>
                {data.avatar ? (
                  <img src={data.avatar} className="w-full flex-grow object-cover grayscale opacity-90 mix-blend-multiply" />
                ) : (
                  <div className="w-full flex-grow bg-[#e5e0d8]/30 flex items-center justify-center text-[#a89f91]">No Image</div>
                )}
             </div>

             {/* Right Column - Typography Content */}
             <div className="md:col-span-7 p-12 md:p-20 flex flex-col justify-center">
                <h1 className="text-7xl md:text-8xl font-normal tracking-tighter leading-[0.9] text-[#2d2925] mb-6">
                   {data.name.split(" ").map((part: string, i: number) => (
                      <span key={i} className="block">{part}</span>
                   ))}
                </h1>
                
                <h2 className="text-2xl italic text-[#b45309] mb-12 font-light">The {data.profession}</h2>
                
                <div className="w-16 h-px bg-[#b45309] mb-12" />
                
                <div id="about">
                  <p className="text-lg leading-loose text-[#5a544a] font-light max-w-xl text-justify">
                     {data.about}
                  </p>
                </div>

                <div className="mt-16 grid grid-cols-2 gap-8">
                   <div id="skills">
                     <h3 className="text-xs uppercase tracking-widest text-[#a89f91] font-sans mb-4">Expertise</h3>
                     <ul className="space-y-2">
                       {data.skills?.map((s: string) => (
                         <li key={s} className="text-sm text-[#5a544a]">{s}</li>
                       ))}
                     </ul>
                   </div>
                   <div>
                     <h3 className="text-xs uppercase tracking-widest text-[#a89f91] font-sans mb-4">Contact</h3>
                     <p className="text-sm text-[#5a544a]">{data.contact?.email}</p>
                   </div>
                </div>
             </div>
          </div>

          {data.experience && data.experience.length > 0 && (
             <div id="experience" className="p-12 md:p-20 border-b border-[#e5e0d8]">
                <h3 className="text-3xl italic text-[#2d2925] mb-12">Experience</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                   {data.experience.map((exp: any) => (
                      <div key={exp.id} className="text-left">
                         <h4 className="text-xl text-[#2d2925] mb-1">{exp.role}</h4>
                         <div className="flex gap-4 items-center mb-6">
                           <span className="text-[#b45309] font-sans text-sm font-semibold uppercase tracking-wider">{exp.company}</span>
                           <span className="w-1 h-1 rounded-full bg-[#a89f91]"></span>
                           <span className="text-[#a89f91] font-sans text-xs uppercase tracking-wider">{exp.duration}</span>
                         </div>
                         <p className="text-[#5a544a] leading-relaxed font-light text-sm">{exp.description}</p>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {data.projects && data.projects.length > 0 && (
             <div id="projects" className="p-12 md:p-20">
                <h3 className="text-3xl italic text-[#2d2925] mb-12">Selected Works</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {data.projects.map((proj: any) => (
                      <div key={proj.id} className="flex flex-col gap-4">
                         <div className="w-full aspect-[4/5] bg-[#e5e0d8]/30 overflow-hidden relative">
                            {proj.image ? (
                               <img src={proj.image} className="w-full h-full object-cover grayscale mix-blend-multiply hover:grayscale-0 hover:mix-blend-normal transition-all duration-700" />
                            ) : (
                               <div className="w-full h-full flex items-center justify-center text-[#a89f91] italic">No Visual</div>
                            )}
                         </div>
                         <h4 className="text-lg text-[#2d2925]">{proj.title}</h4>
                         <p className="text-sm text-[#5a544a] font-light">{proj.description}</p>
                         <a href={proj.link} className="text-xs uppercase tracking-widest text-[#b45309] font-sans mt-2 hover:underline">View Project</a>
                      </div>
                   ))}
                </div>
             </div>
          )}

       </div>
    </div>
  );
}
function ThreeDInteractiveCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotateX = -(y - yc) / 10;
    const rotateY = (x - xc) / 10;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.01, 1.01, 1.01)`,
        transition: "transform 0.1s ease-out, box-shadow 0.2s ease",
        transformStyle: "preserve-3d"
      }}
      className={`transition-shadow duration-300 ${className}`}
    >
      <div style={{ transform: "translateZ(15px)" }} className="w-full h-full">
        {children}
      </div>
    </div>
  );
}

function ThreeDTemplate({ data, accentColor, spacingClass, onUpdate }: any) {
  return (
    <div className={`flex flex-col ${spacingClass} font-sans relative w-full text-left bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,#000_85%,transparent_100%)] p-2`}>
      <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-violet-400/10 blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-cyan-400/10 blur-[90px] pointer-events-none"></div>

      {/* Hero Section */}
      <section id="home" className="p-6 md:p-8 rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-left flex flex-wrap gap-8 items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-violet-500/10 to-transparent pointer-events-none"></div>
        <div className="flex-grow flex flex-col gap-4 relative z-10 min-w-[280px]">
          <span className="self-start px-2.5 py-0.5 rounded-full border border-violet-200 bg-violet-50/50 text-[9px] font-black uppercase tracking-wider text-violet-600 font-mono flex items-center gap-1.5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-ping"></span>
            Immersive 3D Space
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mt-1 leading-tight">
            <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('name', e.currentTarget.textContent)} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{data.name}</span>
          </h1>
          <p style={{ color: accentColor }} className="text-xs font-black uppercase tracking-widest font-mono">
            <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('profession', e.currentTarget.textContent)} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{data.profession}</span>
          </p>
          <p className="text-xs font-medium text-slate-500 max-w-lg leading-relaxed">
            <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('bio', e.currentTarget.textContent)} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{data.bio}</span>
          </p>
          <div className="flex flex-wrap gap-2.5 mt-2">
            <a
              href={`mailto:${data.contact?.email}`}
              className="px-5 py-2 rounded-xl text-white font-extrabold text-[10px] uppercase tracking-wider transition-all hover:scale-105 hover:shadow-lg shadow-md flex items-center justify-center font-mono"
              style={{ background: `linear-gradient(135deg, ${accentColor}, #8b5cf6)`, boxShadow: `0 4px 14px ${accentColor}30` }}
            >
              Get In Touch
            </a>
            
            {/* Social media capsules */}
            {[
              { field: "phone", icon: Phone, label: "Phone", href: data.contact?.phone ? `tel:${data.contact.phone}` : "" },
              { field: "linkedin", icon: Linkedin, label: "LinkedIn", href: data.contact?.linkedin },
              { field: "instagram", icon: Instagram, label: "Instagram", href: data.contact?.instagram },
              { field: "facebook", icon: Facebook, label: "Facebook", href: data.contact?.facebook },
              { field: "github", icon: Github, label: "GitHub", href: data.contact?.github },
              { field: "twitter", icon: Twitter, label: "Twitter", href: data.contact?.twitter }
            ].map((item) => {
              if (!item.href) return null;
              return (
                <a
                  key={item.field}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white/90 text-slate-700 font-extrabold text-[9px] uppercase tracking-wider transition-all hover:scale-105 hover:bg-slate-50 shadow-sm flex items-center gap-1.5 font-mono"
                >
                  <item.icon className="w-3.5 h-3.5 text-slate-500" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
        
        {/* Right side: 3D interactive mesh view */}
        <div className="shrink-0 flex flex-col items-center gap-4 relative z-10">
          <ThreeDInteractiveCard className="rounded-3xl shadow-xl bg-white p-1">
            <div className="w-40 h-40 rounded-2xl overflow-hidden border border-slate-100 shadow-inner bg-slate-50">
              <img src={data.avatar} alt={data.name} className="w-full h-full object-cover" />
            </div>
          </ThreeDInteractiveCard>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-4">
        <div className="lg:col-span-5 p-5 rounded-3xl border border-slate-200 bg-white/95 shadow-sm flex flex-col gap-3">
          <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('templateContent', { ...(data.templateContent || {}), classic_about_label: e.currentTarget.textContent })} className="text-[8px] font-black uppercase tracking-widest text-slate-400 font-mono outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">
            {data.templateContent?.classic_about_label || "Mission Control"}
          </span>
          <h3 contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('templateContent', { ...(data.templateContent || {}), classic_about_title: e.currentTarget.textContent })} className="text-sm font-black text-slate-900 leading-none outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">
            {data.templateContent?.classic_about_title || "Who I Am"}
          </h3>
          <p className="text-xs leading-relaxed text-slate-500 font-medium">
            <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('about', e.currentTarget.textContent)} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{data.about}</span>
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-3 gap-3">
          {[
            { key: "1", defaultVal: "3D Perspective", defaultLabel: "Camera Engine" },
            { key: "2", defaultVal: "60 FPS", defaultLabel: "Render Grid" },
            { key: "3", defaultVal: "Interactive", defaultLabel: "Interaction Hub" }
          ].map((stat, sidx) => (
            <ThreeDInteractiveCard
              key={sidx}
              className="p-4 rounded-3xl border border-slate-200 bg-white/95 shadow-sm flex flex-col justify-center items-start text-left"
            >
              <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('templateContent', { ...(data.templateContent || {}), [`classic_stat_${stat.key}_label`]: e.currentTarget.textContent })} style={{ color: accentColor }} className="text-[9px] font-black uppercase tracking-wider font-mono block leading-none outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">
                {data.templateContent?.[`classic_stat_${stat.key}_label`] || stat.defaultLabel}
              </span>
              <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('templateContent', { ...(data.templateContent || {}), [`classic_stat_${stat.key}_val`]: e.currentTarget.textContent })} className="text-base font-black tracking-tight text-slate-800 mt-2 block outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">
                {data.templateContent?.[`classic_stat_${stat.key}_val`] || stat.defaultVal}
              </span>
            </ThreeDInteractiveCard>
          ))}
        </div>
      </section>

      {/* Skills Matrix */}
      {((data.skills && data.skills.length > 0) || onUpdate) && (
        <section id="skills" className="p-5 rounded-3xl border border-slate-200 bg-white/95 shadow-sm flex flex-col gap-3">
          <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('templateContent', { ...(data.templateContent || {}), classic_skills_label: e.currentTarget.textContent })} className="text-[8px] font-black uppercase tracking-widest text-slate-400 font-mono outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text block w-fit">
            {data.templateContent?.classic_skills_label || "Hyperdrive Core"}
          </span>
          <h3 contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('templateContent', { ...(data.templateContent || {}), classic_skills_title: e.currentTarget.textContent })} className="text-sm font-black text-slate-900 leading-none outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text block w-fit">
            {data.templateContent?.classic_skills_title || "Skills Matrix"}
          </h3>
          <div className="flex flex-wrap gap-2">
            {(data.skills || []).map((skill: any, skidx: number) => (
              <span
                key={skidx}
                className="px-3 py-1.5 text-[10px] font-extrabold rounded-xl border border-slate-150 bg-slate-50/50 hover:bg-white text-slate-600 transition-all hover:scale-105 shadow-sm font-mono flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }}></span>
                <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
                  if (onUpdate) {
                    const newSkills = [...data.skills];
                    newSkills[skidx] = e.currentTarget.textContent || "";
                    onUpdate('skills', newSkills); // Empty ones could be filtered or just left as empty
                  }
                }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text w-full block">
                  {skill}
                </span>
                {onUpdate && (
                  <button onClick={() => {
                    const newSkills = data.skills.filter((_: any, i: number) => i !== skidx);
                    onUpdate('skills', newSkills);
                  }} className="ml-1 text-slate-300 hover:text-red-500 transition-colors">
                    ×
                  </button>
                )}
              </span>
            ))}
            {onUpdate && (
              <button 
                onClick={() => onUpdate('skills', [...(data.skills || []), "New Skill"])}
                className="px-3 py-1.5 text-[10px] font-extrabold rounded-xl border border-dashed border-slate-300 bg-slate-50/30 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all shadow-sm font-mono flex items-center gap-1.5 cursor-pointer"
              >
                + Add Skill
              </button>
            )}
          </div>
        </section>
      )}

      {/* Experience Timeline */}
      {data.experience && data.experience.length > 0 && (
        <section id="experience" className="p-5 rounded-3xl border border-slate-200 bg-white/95 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 font-mono">Trajectory Path</span>
              <h3 className="text-sm font-black text-slate-900 leading-none mt-1">Professional Experience</h3>
            </div>
            <Briefcase className="w-4 h-4 text-slate-400" />
          </div>

          <div className="flex flex-col gap-4 relative pl-4 border-l border-slate-150 ml-2 text-left">
            {data.experience.map((exp: any, idx: number) => (
              <ThreeDInteractiveCard key={exp.id} className="p-4 rounded-2xl border border-slate-100 bg-white shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center relative">
                {/* Node Dot */}
                <div
                  className="absolute -left-[23px] top-5 w-3 h-3 rounded-full border border-white shadow-sm"
                  style={{ backgroundColor: accentColor }}
                />
                
                {/* Company Logo or Fallback */}
                {exp.logo ? (
                  <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-slate-100 bg-slate-50 shadow-inner flex items-center justify-center p-1">
                    <img src={exp.logo} alt={exp.company} className="w-full h-full object-cover rounded-lg" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center shrink-0 shadow-inner">
                    <Briefcase className="w-4.5 h-4.5 text-slate-400" />
                  </div>
                )}

                <div className="flex-grow text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-slate-900"><span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
    if (onUpdate) {
      const newList = [...data.experience];
      newList[idx].role = e.currentTarget.textContent;
      onUpdate('experience', newList);
    }
  }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{exp.role}</span></h4>
                    <span className="text-[9px] font-extrabold uppercase font-mono text-slate-400"><span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
    if (onUpdate) {
      const newList = [...data.experience];
      newList[idx].duration = e.currentTarget.textContent;
      onUpdate('experience', newList);
    }
  }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{exp.duration}</span></span>
                  </div>
                  <p style={{ color: accentColor }} className="text-[9px] font-extrabold uppercase tracking-wide font-mono mt-0.5"><span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
    if (onUpdate) {
      const newList = [...data.experience];
      newList[idx].company = e.currentTarget.textContent;
      onUpdate('experience', newList);
    }
  }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{exp.company}</span></p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed"><span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
    if (onUpdate) {
      const newList = [...data.experience];
      newList[idx].description = e.currentTarget.textContent;
      onUpdate('experience', newList);
    }
  }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{exp.description}</span></p>
                </div>
              </ThreeDInteractiveCard>
            ))}
          </div>
        </section>
      )}

      {/* Projects Showcase */}
      {data.projects && data.projects.length > 0 && (
        <section id="projects" className="p-5 rounded-3xl border border-slate-200 bg-white/95 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('templateContent', { ...(data.templateContent || {}), classic_projects_label: e.currentTarget.textContent })} className="text-[8px] font-black uppercase tracking-widest text-slate-400 font-mono outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text block w-fit">
                {data.templateContent?.classic_projects_label || "Render Nodes"}
              </span>
              <h3 contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => onUpdate && onUpdate('templateContent', { ...(data.templateContent || {}), classic_projects_title: e.currentTarget.textContent })} className="text-sm font-black text-slate-900 leading-none mt-1 outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text block w-fit">
                {data.templateContent?.classic_projects_title || "Interactive Projects"}
              </h3>
            </div>
            <FolderGit2 className="w-4 h-4 text-slate-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.projects.map((proj: any, pidx: number) => (
              <ThreeDInteractiveCard
                key={proj.id}
                className="rounded-2xl border border-slate-150 bg-white shadow-sm flex flex-col overflow-hidden group cursor-pointer transition-shadow"
              >
                {proj.image && (
                  <label className="h-28 overflow-hidden relative border-b border-slate-100 bg-slate-50 block cursor-pointer group/img">
                    {onUpdate && (
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file && onUpdate) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            const newList = [...data.projects];
                            newList[pidx].image = reader.result as string;
                            onUpdate('projects', newList);
                          };
                          reader.readAsDataURL(file);
                        }
                      }} />
                    )}
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none"></div>
                    {onUpdate && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
                        <span className="text-white text-xs font-bold px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md">Change Image</span>
                      </div>
                    )}
                  </label>
                )}
                
                <div className="p-4 flex flex-col flex-grow text-left">
                  <h4 className="text-xs font-bold text-slate-900">
                    <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
                      if (onUpdate) {
                        const newList = [...data.projects];
                        newList[pidx].title = e.currentTarget.textContent || "";
                        onUpdate('projects', newList);
                      }
                    }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{proj.title}</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed flex-grow">
                    <span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
                      if (onUpdate) {
                        const newList = [...data.projects];
                        newList[pidx].description = e.currentTarget.textContent || "";
                        onUpdate('projects', newList);
                      }
                    }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{proj.description}</span>
                  </p>
                  
                  {proj.tech && proj.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {proj.tech.map((t: any, idx: number) => (
                        <span key={idx} className="text-[8px] font-extrabold uppercase font-mono px-2 py-0.5 rounded bg-slate-50 border border-slate-100 text-slate-455">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1">
                      <span>View Node</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    </span>
                    <div className="flex gap-2">
                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 rounded-lg text-slate-600 bg-slate-100 border border-slate-200 font-extrabold text-[9px] uppercase tracking-wider font-mono hover:scale-105 transition-transform flex items-center gap-1"
                        >
                          <Github className="w-3 h-3" />
                          Code
                        </a>
                      )}
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 rounded-lg text-white font-extrabold text-[9px] uppercase tracking-wider font-mono hover:scale-105 transition-transform"
                          style={{ backgroundColor: accentColor }}
                        >
                          Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </ThreeDInteractiveCard>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <section id="education" className="p-5 rounded-3xl border border-slate-200 bg-white/95 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 font-mono">Academic Vectors</span>
              <h3 className="text-sm font-black text-slate-900 leading-none mt-1">Education</h3>
            </div>
            <GraduationCap className="w-4 h-4 text-slate-400" />
          </div>

          <div className="flex flex-col gap-3">
            {data.education.map((edu: any, idx: number) => (
              <ThreeDInteractiveCard key={edu.id} className="p-4 rounded-2xl border border-slate-100 bg-white shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                {edu.logo ? (
                  <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-slate-100 bg-slate-50 shadow-inner flex items-center justify-center p-1">
                    <img src={edu.logo} alt={edu.school} className="w-full h-full object-cover rounded-lg" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center shrink-0 shadow-inner">
                    <GraduationCap className="w-4.5 h-4.5 text-slate-400" />
                  </div>
                )}
                
                <div className="flex-grow text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-slate-900"><span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
    if (onUpdate) {
      const newList = [...data.education];
      newList[idx].degree = e.currentTarget.textContent;
      onUpdate('education', newList);
    }
  }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{edu.degree}</span></h4>
                    <span className="text-[9px] font-extrabold uppercase font-mono text-slate-400"><span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
    if (onUpdate) {
      const newList = [...data.education];
      newList[idx].year = e.currentTarget.textContent;
      onUpdate('education', newList);
    }
  }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{edu.year}</span></span>
                  </div>
                  <p className="text-[9px] font-extrabold uppercase tracking-wide font-mono mt-0.5" style={{ color: accentColor }}><span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
    if (onUpdate) {
      const newList = [...data.education];
      newList[idx].school = e.currentTarget.textContent;
      onUpdate('education', newList);
    }
  }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{edu.school}</span></p>
                </div>
              </ThreeDInteractiveCard>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {data.testimonials && data.testimonials.length > 0 && (
        <section id="testimonials" className="p-5 rounded-3xl border border-slate-200 bg-white/95 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 font-mono">Endorsements</span>
              <h3 className="text-sm font-black text-slate-900 leading-none mt-1">Recommendations</h3>
            </div>
            <MessageSquare className="w-4 h-4 text-slate-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.testimonials.map((test: any, idx: number) => (
              <ThreeDInteractiveCard key={test.id} className="p-4 rounded-2xl border border-slate-150 bg-white shadow-sm flex flex-col gap-3 relative">
                <span className="absolute top-2 right-4 text-3xl font-black text-slate-100 select-none">“</span>
                <p className="text-[11px] italic text-slate-500 leading-relaxed font-medium relative z-10">"<span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
    if (onUpdate) {
      const newList = [...data.testimonials];
      newList[idx].content = e.currentTarget.textContent;
      onUpdate('testimonials', newList);
    }
  }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{test.content}</span>"</p>
                
                <div className="flex items-center gap-3 border-t border-slate-100 pt-3 mt-1">
                  {test.avatar ? (
                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-slate-100 bg-slate-50 shadow-inner">
                      <img src={test.avatar} alt={test.name} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-150 flex items-center justify-center shrink-0 shadow-inner">
                      <User className="w-4 h-4 text-slate-400" />
                    </div>
                  )}
                  
                  <div className="text-left">
                    <h4 className="text-[11px] font-bold text-slate-800"><span contentEditable={!!onUpdate} suppressContentEditableWarning onBlur={e => {
    if (onUpdate) {
      const newList = [...data.testimonials];
      newList[idx].name = e.currentTarget.textContent;
      onUpdate('testimonials', newList);
    }
  }} className="outline-none hover:ring-2 focus:ring-2 ring-indigo-500/50 rounded px-1 -mx-1 transition-all cursor-text">{test.name}</span></h4>
                    <p className="text-[9px] font-extrabold uppercase font-mono text-slate-400">
                      {test.role} {test.company && `at ${test.company}`}
                    </p>
                  </div>
                </div>
              </ThreeDInteractiveCard>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
