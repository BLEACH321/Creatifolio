"use client";

import { Sparkles, Wand2, FileText, LayoutDashboard, Eye, Globe, ShieldCheck, Rocket } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function FeaturesPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f8f9fc] overflow-x-hidden text-slate-800">
      <Navbar />

      <main className="flex-grow pt-32 pb-20 max-w-[1400px] mx-auto px-6 relative w-full">
        {/* Features Section */}
        <section id="features" className="relative">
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
      </main>

      <Footer />
    </div>
  );
}
