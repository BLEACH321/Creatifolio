import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { BookOpen, Code, Puzzle, LayoutTemplate, Settings, Zap } from "lucide-react";

export default function DocsPage() {
  const sections = [
    {
      title: "Getting Started",
      description: "Learn how to quickly set up and configure your first template.",
      icon: <Zap className="w-6 h-6 text-yellow-500" />
    },
    {
      title: "Core Concepts",
      description: "Understand the fundamental architecture and design patterns we use.",
      icon: <BookOpen className="w-6 h-6 text-indigo-500" />
    },
    {
      title: "Components",
      description: "A deep dive into the pre-built UI components and how to use them.",
      icon: <Puzzle className="w-6 h-6 text-purple-500" />
    },
    {
      title: "Templates",
      description: "Explore our library of premium templates and customization options.",
      icon: <LayoutTemplate className="w-6 h-6 text-pink-500" />
    },
    {
      title: "API Reference",
      description: "Detailed API documentation for advanced integrations and hooks.",
      icon: <Code className="w-6 h-6 text-emerald-500" />
    },
    {
      title: "Configuration",
      description: "Advanced settings, environment variables, and deployment guides.",
      icon: <Settings className="w-6 h-6 text-slate-500" />
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            Platform <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Documentation</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Everything you need to build, customize, and scale your next big idea using our platform.
          </p>
          
          <div className="mt-8 max-w-xl mx-auto">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search documentation..." 
                className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-slate-800"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-indigo-50 transition-colors">
                {section.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{section.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {section.description}
              </p>
            </div>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
