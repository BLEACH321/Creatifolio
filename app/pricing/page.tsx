"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Package, CheckCircle2, Gem, Rocket, Send, Tag, ArrowRight } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function PricingPage() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [promoCode, setPromoCode] = useState("");
  const [promoStatus, setPromoStatus] = useState<{ text: string; type: 'success' | 'error' | '' }>({ text: '', type: '' });
  const [showPromoInput, setShowPromoInput] = useState(false);

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    const code = promoCode.toUpperCase();
    if (code === "FREEACCESS" || code === "SWAYFREE" || code === "DEPLOY3") {
      setPromoStatus({ text: "Promo code applied! You have free access for your next 3 deploys.", type: 'success' });
      localStorage.setItem('ss_creatives_plan', 'Promo Plan (3 Deploys Left)');
      localStorage.setItem('ss_creatives_promo_deploys', '3');
    } else {
      setPromoStatus({ text: "Invalid promo code. Please try again.", type: 'error' });
    }
  };

  const plans = [
    {
      id: "free",
      name: "Free",
      price: "₹0",
      desc: "Get started and explore the basic features.",
      icon: Send,
      color: "indigo",
      features: ["10+ Free Templates", "Basic Customization", "Subdomain (sscreatives.com)", "Community Support"],
    },
    {
      id: "starter",
      name: "Starter",
      price: "₹749",
      desc: "Perfect for personal portfolio creators.",
      icon: Package,
      color: "blue",
      features: ["100+ Premium Templates", "Custom Domain", "Advanced Customization", "Email Support"],
    },
    {
      id: "pro",
      name: "Pro",
      price: "₹1499",
      desc: "For professionals who want more power and features.",
      icon: Gem,
      color: "indigo",
      isPopular: true,
      features: ["All Premium Templates", "AI Template Finder", "Priority Support", "SEO Optimization", "Analytics"],
    },
    {
      id: "unlimited",
      name: "Unlimited",
      price: "₹3199",
      desc: "Unlimited access for agencies and teams.",
      icon: Rocket,
      color: "orange",
      features: ["Everything in Pro", "Team Collaboration", "Unlimited Portfolios", "White Label (Coming Soon)", "24/7 Priority Support"],
    }
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f8f9fc] overflow-x-hidden text-slate-800">
      <Navbar />

      <main className="flex-grow pt-32 pb-20 max-w-[1400px] mx-auto px-6 relative w-full">
        {/* Promo Ribbon Banner */}
        <div className="max-w-2xl mx-auto mb-10 w-full">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 text-white text-center py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 rounded-2xl shadow-sm border border-indigo-400/10">
            <span>🎉 Have a special launch coupon or promo code?</span>
            <button 
              onClick={() => setShowPromoInput(true)} 
              className="underline font-black hover:text-indigo-100 cursor-pointer"
            >
              Redeem free access
            </button>
          </div>
        </div>
        {/* Pricing Section */}
        <section id="pricing" className="relative">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const isSelected = selectedPlan === plan.id;
              
              let baseColorClass = "";
              let buttonClass = "";
              let iconClass = "";
              let borderClass = "";
              
              if (plan.color === "indigo") {
                baseColorClass = "text-indigo-600";
                buttonClass = plan.isPopular 
                  ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md border-transparent" 
                  : "border-indigo-100 text-indigo-600 hover:bg-indigo-50 bg-white";
                iconClass = "text-indigo-400";
                borderClass = plan.isPopular ? "border-indigo-500 border-2" : "border-slate-200 border";
              } else if (plan.color === "blue") {
                baseColorClass = "text-blue-500";
                buttonClass = "border-blue-100 text-blue-600 hover:bg-blue-50 bg-white";
                iconClass = "text-blue-400";
                borderClass = "border-slate-200 border";
              } else if (plan.color === "orange") {
                baseColorClass = "text-orange-500";
                buttonClass = "border-orange-100 text-orange-600 hover:bg-orange-50 bg-white";
                iconClass = "text-orange-400";
                borderClass = "border-slate-200 border";
              }

              return (
                <div 
                  key={plan.id}
                  className={`relative cursor-pointer transition-all duration-300 ${plan.isPopular ? 'lg:-translate-y-4' : ''} ${isSelected ? 'z-10' : 'z-0'}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {/* Animated Background Highlight when selected */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        layoutId="active-plan-bg"
                        className={`absolute -inset-2 rounded-[2rem] opacity-20 pointer-events-none ${plan.color === 'orange' ? 'bg-orange-400' : plan.color === 'blue' ? 'bg-blue-400' : 'bg-indigo-500'}`}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 0.15, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      />
                    )}
                  </AnimatePresence>
                  
                  <motion.div 
                    animate={isSelected ? { scale: 1.02, y: -5 } : { scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={`p-8 rounded-3xl bg-white flex flex-col h-full w-full relative shadow-sm hover:shadow-xl ${borderClass} ${isSelected ? 'shadow-2xl ring-4 ring-indigo-500/20' : ''}`}
                  >
                    {plan.isPopular && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-[9px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md z-10">
                        Most Popular
                      </div>
                    )}
                    
                    <div className={`flex justify-between items-start mb-6 ${plan.isPopular ? 'mt-2' : ''}`}>
                      <div>
                        <h3 className={`text-lg font-bold ${plan.isPopular ? 'text-slate-900' : baseColorClass}`}>{plan.name}</h3>
                        <p className="text-[11px] text-slate-500 mt-1 max-w-[140px]">{plan.desc}</p>
                      </div>
                      <Icon className={`w-8 h-8 opacity-80 ${iconClass}`} />
                    </div>
                    
                    <div className="mb-6">
                      <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                      <span className="text-[10px] text-slate-400 font-bold ml-1 uppercase">/month</span>
                    </div>
                    
                    <div className="flex flex-col gap-3 flex-grow mb-8">
                      {plan.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2">
                          {plan.isPopular ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                          ) : (
                            <Check className={`w-3.5 h-3.5 ${baseColorClass} shrink-0`} />
                          )}
                          <span className={`text-[11px] ${plan.isPopular ? 'font-bold text-slate-700' : 'font-medium text-slate-600'}`}>{f}</span>
                        </div>
                      ))}
                    </div>
                    
                    <button className={`w-full py-2.5 rounded-xl border-2 text-xs font-bold transition-all hover:scale-105 ${buttonClass} ${isSelected ? 'ring-2 ring-offset-2 ring-indigo-400' : ''}`}>
                      Get Started
                    </button>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </section>
      </main>

      {/* Promo Code Redemption Modal Overlay */}
      <AnimatePresence>
        {showPromoInput && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
              onClick={() => {
                setShowPromoInput(false);
                setPromoCode("");
                setPromoStatus({ text: '', type: '' });
              }}
            ></div>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white w-full max-w-md p-6 rounded-3xl border border-slate-100 shadow-2xl z-10 text-center flex flex-col gap-4 text-slate-800"
            >
              <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mx-auto">
                <Tag className="w-5 h-5 text-indigo-600 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">Redeem Promo Code</h3>
                <p className="text-xs text-slate-500 mt-1">Enter your special code below to unlock premium access.</p>
              </div>
              
              <div className="relative flex items-center w-full mt-2">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e.target.value);
                    if (promoStatus.type === 'error') setPromoStatus({ text: '', type: '' });
                  }}
                  placeholder="Enter code" 
                  className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-slate-50 font-semibold text-slate-850 text-center placeholder:text-slate-400 uppercase tracking-widest"
                />
              </div>

              {promoStatus.text && (
                <p className={`text-xs font-bold ${promoStatus.type === 'success' ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {promoStatus.text}
                </p>
              )}

              <div className="flex flex-col gap-2 mt-2">
                <button 
                  onClick={handleApplyPromo}
                  className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold transition-all shadow-lg hover:shadow-indigo-200 active:scale-98"
                >
                  Apply & Claim Access
                </button>
                <button 
                  onClick={() => {
                    setShowPromoInput(false);
                    setPromoCode("");
                    setPromoStatus({ text: '', type: '' });
                  }}
                  className="w-full py-3 hover:bg-slate-50 text-slate-400 hover:text-slate-650 rounded-2xl text-xs font-bold transition-all"
                >
                  Cancel
                </button>
              </div>

              {promoStatus.type === 'success' && (
                <motion.button 
                  onClick={() => router.push('/dashboard')}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full mt-2 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  Access Dashboard Now
                </motion.button>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
