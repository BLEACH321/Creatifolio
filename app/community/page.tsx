import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { MessageSquare, Users, Award, TrendingUp } from "lucide-react";

export default function CommunityPage() {
  const discussions = [
    { title: "How to customize the main navigation bar?", replies: 24, views: 342, tag: "Help", color: "bg-blue-100 text-blue-600" },
    { title: "Showcase: My new portfolio built with Creatifolio!", replies: 56, views: 1205, tag: "Showcase", color: "bg-pink-100 text-pink-600" },
    { title: "Best practices for SEO optimization", replies: 18, views: 430, tag: "Best Practices", color: "bg-emerald-100 text-emerald-600" },
    { title: "Feature Request: Dark mode toggle", replies: 89, views: 2100, tag: "Feature", color: "bg-purple-100 text-purple-600" },
    { title: "Bug in Safari when scrolling", replies: 5, views: 112, tag: "Bug", color: "bg-red-100 text-red-600" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-2/3">
            <div className="mb-10">
              <h1 className="text-4xl font-black text-slate-900 mb-4">Community Forums</h1>
              <p className="text-slate-500 text-lg">Join the conversation, ask questions, and share your creations.</p>
            </div>
            
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-500" />
                  Trending Discussions
                </h2>
                <button className="px-4 py-2 bg-indigo-50 text-indigo-600 font-semibold text-sm rounded-xl hover:bg-indigo-100 transition-colors">
                  New Post
                </button>
              </div>
              
              <div className="divide-y divide-slate-100">
                {discussions.map((post, idx) => (
                  <div key={idx} className="p-6 hover:bg-slate-50 transition-colors cursor-pointer group flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full flex-shrink-0 mt-1 overflow-hidden border border-slate-200">
                      <img src={`https://i.pravatar.cc/150?u=${idx}`} alt="User Avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${post.color}`}>
                          {post.tag}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors mb-2">
                        {post.title}
                      </h3>
                      <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
                        <div className="flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{post.replies} Replies</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          <span>{post.views} Views</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/3 flex flex-col gap-6">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-lg shadow-indigo-500/20">
              <h3 className="text-xl font-bold mb-2">Join our Discord</h3>
              <p className="text-indigo-100 text-sm mb-6">Get real-time help and connect with over 10,000 developers and designers.</p>
              <button className="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-sm hover:scale-[1.02] transition-transform">
                Join Discord Server
              </button>
            </div>
            
            <div className="bg-white rounded-3xl border border-slate-200/60 p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                Top Contributors
              </h3>
              <div className="flex flex-col gap-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200">
                        <img src={`https://i.pravatar.cc/150?u=top${i}`} alt={`User ${i}`} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-semibold text-sm text-slate-700">User {i}</span>
                    </div>
                    <span className="text-xs font-bold text-indigo-500 bg-indigo-50 px-2 py-1 rounded-md">
                      {Math.floor(1000 / i)} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
