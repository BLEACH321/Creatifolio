"use client";

import { useCart } from "../../context/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { TemplateThumbnail } from "../../components/TemplateCard";

export default function CartPage() {
  const { items, removeFromCart, totalItems } = useCart();

  const totalCost = items.length * 49; // Mock price

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-800">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h1 className="text-3xl font-black text-slate-900 mb-8 flex items-center gap-3">
          <ShoppingBag className="w-8 h-8 text-indigo-600" />
          Your Cart
        </h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200/60 p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-slate-300" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">Looks like you haven't added any templates to your cart yet. Explore our premium collection and start building.</p>
            <Link href="/templates" className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition-colors">
              Browse Templates
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-grow">
              <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                <ul className="divide-y divide-slate-100">
                  {items.map((item) => (
                    <li key={item.template.id} className="p-6 flex flex-col sm:flex-row items-center gap-6">
                      <div className="w-full sm:w-48 h-32 flex-shrink-0 rounded-xl overflow-hidden shadow-sm">
                        <TemplateThumbnail style={item.template.style} title={item.template.title} profession={item.template.profession} size="small" />
                      </div>
                      <div className="flex-grow flex flex-col items-start w-full">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600 mb-2">
                          {item.template.category}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">{item.template.title}</h3>
                        <p className="text-sm text-slate-500 mb-4">{item.template.profession} • {item.template.style} style</p>
                        
                        <div className="flex items-center justify-between w-full mt-auto">
                          <span className="font-black text-lg text-slate-900">$49.00</span>
                          <button 
                            onClick={() => removeFromCart(item.template.id)}
                            className="flex items-center gap-2 text-sm font-semibold text-rose-500 hover:text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="w-full lg:w-96 flex-shrink-0">
              <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-8 sticky top-32">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h3>
                
                <div className="flex flex-col gap-4 mb-6 text-sm">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold text-slate-900">${totalCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Discount</span>
                    <span className="font-semibold text-emerald-500">-$0.00</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Taxes</span>
                    <span className="font-semibold text-slate-900">Calculated at checkout</span>
                  </div>
                </div>
                
                <div className="border-t border-slate-100 pt-4 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="text-2xl font-black text-indigo-600">${totalCost.toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-sm shadow-indigo-600/20 hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                  <span>Checkout Securely</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                
                <p className="text-xs text-center text-slate-400 mt-4">
                  By checking out, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
