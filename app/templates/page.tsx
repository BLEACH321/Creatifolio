"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, Sparkles, Filter, Trash2 } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TemplateCard from "../../components/TemplateCard";
import { getTemplates } from "../../services/templateService";
import { Template, MOCK_TEMPLATES } from "../../utils/mockTemplates";

export default function Templates() {
  const router = useRouter();
  const [allTemplates, setAllTemplates] = useState<Template[]>(MOCK_TEMPLATES);

  useEffect(() => {
    setAllTemplates(getTemplates());
  }, []);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStyle, setSelectedStyle] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [visibleCount, setVisibleCount] = useState(24);

  const categories = [
    "All",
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

  const styles = ["All", "minimal", "modern", "creative", "bold", "glassmorphism", "3d"];

  // Reset visibleCount when filter states change
  useEffect(() => {
    setVisibleCount(24);
  }, [searchQuery, selectedCategory, selectedStyle, sortBy]);

  // Filter templates list
  const filteredTemplates = useMemo(() => {
    return allTemplates.filter(template => {
      const matchesSearch = 
        template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        template.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || template.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesStyle = selectedStyle === "All" || template.style === selectedStyle;

      return matchesSearch && matchesCategory && matchesStyle;
    }).sort((a, b) => {
      if (sortBy === "popular") return b.popularity - a.popularity;
      if (sortBy === "newest") return b.id.localeCompare(a.id); // Simple newest mock
      return a.title.localeCompare(b.title);
    });
  }, [allTemplates, searchQuery, selectedCategory, selectedStyle, sortBy]);

  // Slice templates for performance-optimized rendering
  const visibleTemplates = useMemo(() => {
    return filteredTemplates.slice(0, visibleCount);
  }, [filteredTemplates, visibleCount]);

  const handleCustomize = (template: Template) => {
    router.push(`/editor?templateId=${template.id}`);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedStyle("All");
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f8f9fc] text-slate-800">
      
      {/* Background elements */}
      <div className="absolute top-[10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[30%] right-[-5%] w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[100px] pointer-events-none"></div>

      <Navbar />

      <main className="flex-grow pt-32 pb-20 max-w-[1400px] mx-auto px-6 w-full text-left">
        
        {/* Main Grid: Sidebar Filters + Catalog grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Categories and Refinements */}
          <div className="xl:col-span-3 flex flex-col gap-6 text-left">
            
            {/* Categories Card */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/60 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Categories
              </h3>
              <div className="flex flex-col gap-1.5">
                {[
                  { name: "All Templates", value: "All" },
                  { name: "Popular", value: "Popular" },
                  { name: "Latest", value: "Latest" },
                  { name: "Developer", value: "Developer" },
                  { name: "Designer", value: "Designer" },
                  { name: "Photographer", value: "Photographer" },
                  { name: "Freelancer", value: "Freelancer" }
                ].map((cat) => {
                  const isSelected = selectedCategory.toLowerCase() === cat.value.toLowerCase() ||
                                     (cat.value === "All" && selectedCategory === "All") ||
                                     (cat.value === "Popular" && sortBy === "popular" && selectedCategory === "All") ||
                                     (cat.value === "Latest" && sortBy === "newest" && selectedCategory === "All");
                  return (
                    <button
                      key={cat.name}
                      onClick={() => {
                        if (cat.value === "Popular") {
                          setSortBy("popular");
                          setSelectedCategory("All");
                        } else if (cat.value === "Latest") {
                          setSortBy("newest");
                          setSelectedCategory("All");
                        } else {
                          setSelectedCategory(cat.value);
                          // We don't reset selectedStyle here so they can combine Developer + 3D
                        }
                      }}
                      className={`w-full px-3.5 py-2 rounded-lg text-xs font-bold text-left transition-all border cursor-pointer ${
                        isSelected
                          ? "bg-indigo-50 border-indigo-100 text-indigo-700"
                          : "border-transparent text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Styles & Themes Card */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/60 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Styles & Themes
              </h3>
              <div className="flex flex-col gap-1.5">
                {[
                  { name: "All Styles", value: "All" },
                  { name: "Kinetic Typography", value: "kinetic" },
                  { name: "Immersive 3D Depth", value: "depth" },
                  { name: "Anti-Grid Organic", value: "organic" },
                  { name: "90s Retro Maximalist", value: "retro" },
                  { name: "Earthy Editorial", value: "editorial" },
                  { name: "Code-Based (Terminal)", value: "cyberpunk" },
                  { name: "Aurora SaaS", value: "aurora" },
                  { name: "Bento Grid", value: "sawad" },
                  { name: "Classic Corporate", value: "classic" },
                  { name: "3D Interactive", value: "3d" },
                  { name: "Minimal", value: "minimal" },
                  { name: "Glassmorphism", value: "glassmorphism" },
                  { name: "Creative Bold", value: "creative" }
                ].map((styleOption) => {
                  const isSelected = selectedStyle === styleOption.value;
                  return (
                    <button
                      key={styleOption.name}
                      onClick={() => {
                        setSelectedStyle(styleOption.value);
                      }}
                      className={`w-full px-3.5 py-2 rounded-lg text-xs font-bold text-left transition-all border cursor-pointer ${
                        isSelected
                          ? "bg-purple-50 border-purple-100 text-purple-700"
                          : "border-transparent text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {styleOption.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filters Card */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/60 shadow-sm flex flex-col gap-5">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Filters
                </h3>
                {(searchQuery || selectedCategory !== "All" || selectedStyle !== "All") && (
                  <button
                    onClick={clearFilters}
                    className="text-[10px] font-bold text-rose-500 hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Color Circles Filter block */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-slate-500">Color</label>
                <div className="flex gap-2.5 items-center">
                  {[
                    { color: "bg-indigo-650", value: "blue" },
                    { color: "bg-pink-500", value: "pink" },
                    { color: "bg-purple-650", value: "purple" },
                    { color: "bg-slate-800", value: "darkgray" },
                    { color: "bg-cyan-500", value: "cyan" },
                    { color: "bg-violet-600", value: "violet" }
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (item.value === "blue") setSelectedStyle("modern");
                        else if (item.value === "pink") setSelectedStyle("creative");
                        else if (item.value === "purple") setSelectedStyle("glassmorphism");
                        else if (item.value === "darkgray") setSelectedStyle("bold");
                        else if (item.value === "cyan") setSelectedStyle("minimal");
                        else if (item.value === "violet") setSelectedStyle("3d");
                      }}
                      className={`w-4 h-4 rounded-full ${item.color} border border-white/20 hover:scale-110 active:scale-95 transition-all cursor-pointer`}
                      title={`Filter by ${item.value}`}
                    />
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Catalog Grid */}
          <div className="xl:col-span-9 flex flex-col gap-6">
            
            {/* Top Search bar block */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/60 shadow-sm">
              <div className="relative flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 placeholder-slate-400 font-semibold"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>

            {/* Results Header block */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-2">
              <div className="text-left">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                  Showing templates for "{selectedCategory === "All" ? "All Profiles" : selectedCategory}"
                </h2>
                <p className="text-xs text-slate-400 font-semibold mt-1">
                  {filteredTemplates.length} Templates Found
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-end">
                <span className="text-[11px] font-bold text-slate-400 uppercase">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="popular" className="bg-white text-slate-900">Popular</option>
                  <option value="newest" className="bg-white text-slate-900">Newest Release</option>
                  <option value="alphabetical" className="bg-white text-slate-900">Alphabetical</option>
                </select>
              </div>
            </div>

            {/* Results Grid block */}
            {visibleTemplates.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                  {visibleTemplates.map((template) => (
                    <TemplateCard
                      key={template.id}
                      template={template}
                      onCustomize={handleCustomize}
                    />
                  ))}
                </div>

                {filteredTemplates.length > visibleCount && (
                  <div className="flex justify-center mt-10">
                    <button
                      onClick={() => setVisibleCount((prev) => prev + 24)}
                      className="px-6 py-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-500 hover:text-indigo-600 transition-all font-bold text-xs text-slate-600 shadow-sm cursor-pointer hover:shadow hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
                    >
                      <span>Load More Templates</span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] text-slate-500 font-semibold group-hover:bg-indigo-50">
                        {filteredTemplates.length - visibleCount} remaining
                      </span>
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="py-20 text-center bg-white rounded-2xl border border-slate-200 flex flex-col items-center gap-3 mt-4">
                <Filter className="w-8 h-8 text-slate-400" />
                <h3 className="text-sm font-bold text-slate-900">No Templates Found</h3>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Try adjusting your search criteria or resetting the filters to explore the rest of the portfolio database.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold mt-2 cursor-pointer shadow-md"
                >
                  Clear Filters
                </button>
              </div>
            )}

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
