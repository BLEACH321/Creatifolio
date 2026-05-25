import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Calendar, Clock, ArrowRight, User } from "lucide-react";

export default function BlogPage() {
  const posts = [
    {
      title: "The Future of Web Design: Glassmorphism and Beyond",
      excerpt: "Explore the emerging trends in web design for 2026, focusing on how glassmorphism is evolving to create more immersive digital experiences.",
      category: "Design",
      author: "Alex Morgan",
      date: "May 24, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Optimizing Next.js 16 Applications for Maximum Speed",
      excerpt: "Learn the core techniques and hidden configurations in Next.js 16 to achieve 100/100 Lighthouse scores and seamless user interactions.",
      category: "Engineering",
      author: "Sarah Chen",
      date: "May 22, 2026",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Building Trust Through UI: A Psychological Approach",
      excerpt: "Why do certain interfaces feel safer than others? We dive deep into the psychology of colors, typography, and spacing in SaaS applications.",
      category: "UX Research",
      author: "Marcus Doe",
      date: "May 18, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800">
      {/* Background gradients */}
      <div className="absolute top-[10%] left-[-5%] w-[350px] h-[350px] rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none"></div>
      
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            Insights & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Ideas</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Discover the latest trends in design, engineering, and digital creation. Read by over 50,000 creators every month.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="group flex flex-col bg-white rounded-3xl border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300">
              <div className="relative h-56 overflow-hidden">
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-xs font-bold text-indigo-600 rounded-full shadow-sm">
                    {post.category}
                  </span>
                </div>
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-indigo-600 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-sm text-slate-500 mb-6 flex-grow leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                      <User className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">{post.author}</span>
                  </div>
                  <button className="p-2 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
