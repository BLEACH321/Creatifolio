"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import {
  ShieldAlert,
  Plus,
  Trash2,
  CheckCircle2,
  TrendingUp,
  Star,
  Layers,
  Database,
  ExternalLink,
  Edit2,
  Sparkles,
  ToggleLeft,
  ToggleRight
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getTemplates, addTemplate, deleteTemplate, updateTemplate } from "../../services/templateService";
import { Template } from "../../utils/mockTemplates";
import { TemplateThumbnail } from "../../components/TemplateCard";
import { getTransactions, updateTransactionStatus, Transaction } from "../../services/transactionService";

export default function AdminDashboard() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/signin");
    }
  }, [user, isLoading, router]);

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Developer");
  const [websiteLink, setWebsiteLink] = useState("");
  const [thumbnail, setThumbnail] = useState("https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80");
  const [style, setStyle] = useState<'minimal' | 'modern' | 'creative' | 'bold' | 'glassmorphism'>("modern");
  const [tags, setTags] = useState("");
  const [profession, setProfession] = useState("Developer");
  const [firstLetter, setFirstLetter] = useState("A");

  // Notifications
  const [message, setMessage] = useState("");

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

  useEffect(() => {
    setTemplates(getTemplates());
    setTransactions(getTransactions());
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !websiteLink.trim()) return;

    const tagsArray = tags.split(",").map(t => t.trim().toLowerCase()).filter(t => t.length > 0);

    const payload = {
      title,
      category,
      website_link: websiteLink,
      thumbnail,
      style,
      tags: tagsArray.length > 0 ? tagsArray : ["custom", "portfolio"],
      profession,
      first_letter_match: firstLetter.toUpperCase(),
      price: 1500
    };

    addTemplate(payload);
    setTemplates(getTemplates());
    
    // Clear
    setTitle("");
    setWebsiteLink("");
    setTags("");
    setMessage("Template added successfully!");
    
    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const handleDelete = (id: string) => {
    deleteTemplate(id);
    setTemplates(getTemplates());
  };

  const toggleTrending = (template: Template) => {
    const updated = {
      ...template,
      is_trending: !template.is_trending
    };
    updateTemplate(updated);
    setTemplates(getTemplates());
  };

  const handleApproveTransaction = (id: string) => {
    updateTransactionStatus(id, 'approved');
    setTransactions(getTransactions());
  };

  const handleRejectTransaction = (id: string) => {
    updateTransactionStatus(id, 'rejected');
    setTransactions(getTransactions());
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f8fafc] text-slate-800">
      
      {/* Background gradients */}
      <div className="absolute top-[10%] left-[-5%] w-[350px] h-[350px] rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-5%] w-[350px] h-[350px] rounded-full bg-purple-500/5 blur-[100px] pointer-events-none"></div>

      <Navbar />

      <main className="flex-grow pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
        
        {/* Admin Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-8 h-8 text-indigo-500" />
              <span>Admin Control Panel</span>
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Add new links, register portfolio templates, toggle trends, and view globally aggregated metrics.
            </p>
          </div>
        </div>

        {/* Platform aggregates */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Total Templates In Registry", val: "1,524", detail: "+12 this week", icon: Database },
            { label: "Total Active Users", val: "54,821", detail: "+18.4% growth", icon: TrendingUp },
            { label: "Active Custom Domains", val: "8,952", detail: "82% conversion", icon: Star },
            { label: "Platform Uptime Rate", val: "99.98%", detail: "Optimal status", icon: CheckCircle2 }
          ].map((stat, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200/80 flex items-center gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{stat.label}</span>
                <span className="text-lg font-black text-slate-900 mt-0.5 block">{stat.val}</span>
                <span className="text-[9px] font-bold text-slate-400 mt-0.5 block">{stat.detail}</span>
              </div>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Add Template Panel */}
          <div className="lg:col-span-1">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-md flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-500" />
                <h3 className="text-base font-bold text-slate-900">Register Design Template</h3>
              </div>
              <p className="text-xs text-slate-500 leading-normal">
                Paste the original developer portfolio links, categorize by profession, and configure design style matches.
              </p>

              {message && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{message}</span>
                </div>
              )}

              <form onSubmit={handleCreate} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Template Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Modern Developer Portfolio"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Website URL Link</label>
                  <input
                    type="url"
                    required
                    placeholder="https://github.com/..."
                    value={websiteLink}
                    onChange={(e) => setWebsiteLink(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Thumbnail Image Path</label>
                  <input
                    type="text"
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none cursor-pointer"
                    >
                      {professionsList.map(p => (
                        <option key={p} value={p} className="text-slate-800 bg-white">{p}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Style Archetype</label>
                    <select
                      value={style}
                      onChange={(e) => setStyle(e.target.value as any)}
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none cursor-pointer"
                    >
                      <option value="modern" className="text-slate-800 bg-white">Modern</option>
                      <option value="minimal" className="text-slate-800 bg-white">Minimalist</option>
                      <option value="creative" className="text-slate-800 bg-white">Creative</option>
                      <option value="bold" className="text-slate-800 bg-white">Bold</option>
                      <option value="glassmorphism" className="text-slate-800 bg-white">Glassmorphic</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Profession Target</label>
                    <select
                      value={profession}
                      onChange={(e) => setProfession(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none cursor-pointer"
                    >
                      {professionsList.map(p => (
                        <option key={p} value={p} className="text-slate-800 bg-white">{p}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Letter Recommendation</label>
                    <select
                      value={firstLetter}
                      onChange={(e) => setFirstLetter(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none cursor-pointer"
                    >
                      {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(l => (
                        <option key={l} value={l} className="text-slate-800 bg-white">{l}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Search Tags (Comma separated)</label>
                  <input
                    type="text"
                    placeholder="modern, dark, clean"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/10 cursor-pointer mt-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Register Template</span>
                </button>
              </form>
            </div>
          </div>

          {/* Table list grid */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-md overflow-x-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-base font-bold flex items-center gap-2 text-slate-900">
                  <Layers className="w-5 h-5 text-indigo-500" />
                  <span>Global Registered Library ({templates.length})</span>
                </h3>
              </div>

              <div className="min-w-full inline-block align-middle">
                <table className="min-w-full divide-y divide-slate-200 text-xs text-left">
                  <thead>
                    <tr className="text-slate-400">
                      <th className="py-3 font-semibold uppercase">Template Info</th>
                      <th className="py-3 font-semibold uppercase">Details</th>
                      <th className="py-3 font-semibold uppercase">Trending</th>
                      <th className="py-3 font-semibold uppercase text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {templates.map((template) => (
                      <tr key={template.id} className="hover:bg-slate-50 transition-colors text-slate-700">
                        <td className="py-4 flex gap-3 items-center">
                          <TemplateThumbnail
                            style={template.style}
                            title={template.title}
                            profession={template.profession}
                            size="table"
                          />
                          <div>
                            <span className="font-bold block text-slate-800">{template.title}</span>
                            <span className="text-[10px] text-slate-400 block max-w-[150px] truncate">{template.website_link}</span>
                          </div>
                        </td>
                        <td className="py-4">
                          <span className="font-semibold block text-slate-800">{template.category}</span>
                          <span className="text-[10px] text-indigo-500 block capitalize">{template.style} style</span>
                        </td>
                        <td className="py-4">
                          <button
                            onClick={() => toggleTrending(template)}
                            className="p-1 rounded text-slate-500 hover:text-indigo-500 cursor-pointer"
                          >
                            {template.is_trending ? (
                              <ToggleRight className="w-6 h-6 text-indigo-500" />
                            ) : (
                              <ToggleLeft className="w-6 h-6 text-slate-400" />
                            )}
                          </button>
                        </td>
                        <td className="py-4 text-right">
                          <div className="inline-flex gap-2">
                            <a
                              href={template.website_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-500 hover:text-slate-700 cursor-pointer"
                              title="Visit Template Site"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <button
                              onClick={() => handleDelete(template.id)}
                              className="p-2 bg-slate-100 hover:bg-rose-500/10 rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                              title="Delete Template"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions list */}
        <div className="mt-8">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-md overflow-x-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-bold flex items-center gap-2 text-slate-900">
                <Database className="w-5 h-5 text-indigo-500" />
                <span>Transactions Management ({transactions.length})</span>
              </h3>
            </div>

            <div className="min-w-full inline-block align-middle">
              <table className="min-w-full divide-y divide-slate-200 text-xs text-left">
                <thead>
                  <tr className="text-slate-400">
                    <th className="py-3 font-semibold uppercase">ID & Date</th>
                    <th className="py-3 font-semibold uppercase">Plan & UTR</th>
                    <th className="py-3 font-semibold uppercase">User Email</th>
                    <th className="py-3 font-semibold uppercase">Status</th>
                    <th className="py-3 font-semibold uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50 transition-colors text-slate-700">
                      <td className="py-4">
                        <span className="font-bold block text-slate-800">{tx.id}</span>
                        <span className="text-[10px] text-slate-400 block">{new Date(tx.createdAt).toLocaleString()}</span>
                      </td>
                      <td className="py-4">
                        <span className="font-bold block text-indigo-600">{tx.plan}</span>
                        <span className="text-[11px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600 inline-block mt-1">UTR: {tx.utr}</span>
                      </td>
                      <td className="py-4">
                        <span className="font-semibold block text-slate-700">{tx.userEmail || "Anonymous"}</span>
                      </td>
                      <td className="py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          tx.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                          tx.status === 'rejected' ? 'bg-rose-100 text-rose-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        {tx.status === 'pending' && (
                          <div className="inline-flex gap-2">
                            <button
                              onClick={() => handleApproveTransaction(tx.id)}
                              className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 rounded text-white font-bold transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleRejectTransaction(tx.id)}
                              className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 rounded text-white font-bold transition-colors"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                        {tx.status !== 'pending' && (
                          <span className="text-slate-400 font-medium italic">Processed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {transactions.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500 italic">
                        No transactions found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
