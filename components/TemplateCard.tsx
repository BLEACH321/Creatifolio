"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Edit3, Heart, Rocket } from "lucide-react";
import { Template } from "../utils/mockTemplates";
import { useState } from "react";

interface TemplateThumbnailProps {
  style: string;
  title: string;
  profession: string;
  size?: 'small' | 'large' | 'table';
}

// ... skipped rendering logic for brevity, just replacing the imports and the TemplateCard function

export function TemplateThumbnail({ style, title, profession, size = 'large' }: TemplateThumbnailProps) {
  const initial = title ? title.trim().charAt(0).toUpperCase() : 'A';
  
  if (size === 'table') {
    return (
      <div className={`w-12 h-8 rounded relative overflow-hidden flex items-center justify-center font-black text-[10px] shrink-0 shadow-sm border border-slate-200 ${
        style === 'minimal' ? 'bg-[#fafaf9] text-zinc-800 font-serif' :
        style === 'modern' ? 'bg-indigo-50 text-indigo-700' :
        style === 'creative' ? 'bg-pink-50 text-pink-700' :
        style === 'bold' ? 'bg-yellow-100 text-slate-950 border border-slate-950' :
        style === 'kinetic' ? 'bg-red-600 text-white italic' :
        style === 'organic' ? 'bg-[#f4f1ea] text-[#84cc16]' :
        style === 'retro' ? 'bg-yellow-400 text-black border-black' :
        style === 'depth' ? 'bg-slate-900 text-white' :
        style === 'editorial' ? 'bg-[#fcfbf9] text-[#3e3932] font-serif' :
        'bg-slate-900 text-cyan-400 border border-slate-800'
      }`}>
        <span>{initial}</span>
      </div>
    );
  }

  if (size === 'small') {
    return (
      <div className={`w-20 aspect-video rounded-lg relative overflow-hidden flex items-center justify-center font-black text-xs shrink-0 shadow-sm border border-slate-200 ${
        style === 'minimal' ? 'bg-[#fafaf9] text-zinc-700 font-serif' :
        style === 'modern' ? 'bg-indigo-50 text-indigo-600' :
        style === 'creative' ? 'bg-pink-50 text-pink-600' :
        style === 'bold' ? 'bg-yellow-100 text-slate-950 border border-slate-950' :
        style === 'kinetic' ? 'bg-red-600 text-white italic' :
        style === 'organic' ? 'bg-[#f4f1ea] text-[#84cc16]' :
        style === 'retro' ? 'bg-yellow-400 text-black border-black' :
        style === 'depth' ? 'bg-slate-900 text-white' :
        style === 'editorial' ? 'bg-[#fcfbf9] text-[#3e3932] font-serif' :
        'bg-slate-900 text-cyan-400 border border-slate-850'
      }`}>
        {style === 'glassmorphism' && (
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-cyan-500/10 to-pink-500/10 backdrop-blur-[0.5px]"></div>
        )}
        <span className="relative z-10">{initial}</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative overflow-hidden select-none flex flex-col items-center justify-center transition-all duration-300">
      
      {/* 1. MINIMALIST SERIF */}
      {style === 'minimal' && (
        <div className="absolute inset-0 bg-[#fafaf9] flex flex-col items-center justify-center p-6 text-zinc-800 font-serif border-b border-zinc-150">
          <div className="absolute w-[82%] h-[82%] border border-zinc-200/50 rounded-full flex items-center justify-center pointer-events-none">
            <div className="w-[94%] h-[94%] border border-dashed border-zinc-200/30 rounded-full"></div>
          </div>
          
          <span className="text-8xl font-light leading-none tracking-tight text-zinc-400 select-none opacity-40">
            {initial}
          </span>
          
          <div className="absolute bottom-4 flex flex-col items-center gap-1 font-sans text-[7px] font-extrabold uppercase tracking-widest text-zinc-400">
            <span>SERIF STUDIO COLLECTION</span>
            <div className="w-6 h-px bg-zinc-300"></div>
          </div>
        </div>
      )}

      {/* 2. SLEEK MODERN SAAS */}
      {style === 'modern' && (
        <div className="absolute inset-0 bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-800 font-sans">
          <div className="absolute w-36 h-36 rounded-full bg-indigo-500/10 blur-xl top-4 left-6 animate-pulse"></div>
          
          <div className="absolute inset-4 border border-slate-200/60 rounded-xl bg-white/60 backdrop-blur-sm p-4 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                <div className="w-8 h-1.5 bg-slate-200 rounded"></div>
              </div>
              <div className="w-6 h-1.5 bg-indigo-100 rounded"></div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-xs font-black text-indigo-600">
                {initial}
              </div>
              <div className="flex-1 flex flex-col gap-1.5">
                <div className="w-16 h-2 bg-slate-900/10 rounded"></div>
                <div className="w-24 h-1.5 bg-slate-400/20 rounded"></div>
              </div>
            </div>

            <div className="mt-1 flex flex-col gap-1.5">
              <div className="w-full h-1.5 bg-slate-200/50 rounded"></div>
              <div className="w-[85%] h-1.5 bg-slate-200/50 rounded"></div>
            </div>
          </div>
        </div>
      )}

      {/* 3. CREATIVE SPLIT-SCREEN */}
      {style === 'creative' && (
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 flex flex-col items-center justify-center p-6">
          <div className="absolute w-24 h-24 rounded-full bg-pink-500/10 blur-lg top-2 right-2"></div>
          <div className="absolute w-28 h-28 rounded-full bg-purple-500/10 blur-xl bottom-2 left-2"></div>
          
          <div className="relative flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-[1.25rem] bg-gradient-to-tr from-pink-500 to-rose-400 p-1 rotate-3 shadow-md group-hover:rotate-6 transition-all duration-300">
              <div className="w-full h-full bg-white rounded-[1rem] flex items-center justify-center text-xl font-black text-pink-600">
                {initial}
              </div>
            </div>

            <div className="px-3 py-1 rounded-full bg-pink-100/80 border border-pink-200/50 text-[8px] font-black text-pink-600 uppercase tracking-wider shadow-sm">
              ✨ Creative Portfolio
            </div>
          </div>
        </div>
      )}

      {/* 4. NEOBRUTALIST BOLD */}
      {style === 'bold' && (
        <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6 border-b border-slate-900">
          <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:16px_16px]"></div>
          
          <div className="relative p-4 rounded-lg bg-yellow-300 border-2 border-slate-900 shadow-[4px_4px_0px_#0f172a] flex flex-col gap-2 -rotate-2 group-hover:rotate-0 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[2px_2px_0px_#0f172a] transition-all duration-200">
            <div className="flex gap-2 items-center">
              <div className="w-7 h-7 bg-white border-2 border-slate-900 rounded-none flex items-center justify-center text-sm font-black text-slate-900">
                {initial}
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-900">
                HELLO!
              </span>
            </div>
            
            <div className="w-28 h-px bg-slate-900"></div>
            
            <span className="text-[8px] font-bold uppercase tracking-wider text-slate-800 bg-white border border-slate-900 px-2 py-0.5 self-start">
              {profession.split(" ")[0]}
            </span>
          </div>
        </div>
      )}

      {/* 5. GLASSMORPHISM */}
      {style === 'glassmorphism' && (
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950 flex flex-col items-center justify-center p-6">
          <div className="absolute w-20 h-20 rounded-full bg-cyan-400/20 blur-xl top-4 left-6 animate-pulse"></div>
          <div className="absolute w-24 h-24 rounded-full bg-purple-500/20 blur-2xl bottom-4 right-6"></div>
          <div className="absolute w-16 h-16 rounded-full bg-pink-500/10 blur-xl top-1/2 left-1/3"></div>

          <div className="w-[85%] h-[80%] rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none"></div>
            
            <div className="flex items-center justify-between z-10">
              <div className="w-7 h-7 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-xs font-black text-white shadow-sm">
                {initial}
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></div>
            </div>

            <div className="flex flex-col gap-1.5 z-10">
              <div className="w-12 h-1 bg-white/30 rounded"></div>
              <div className="w-24 h-2 bg-white/15 rounded"></div>
              <div className="w-16 h-1.5 bg-white/15 rounded"></div>
            </div>
          </div>
        </div>
      )}
      {/* 6. KINETIC TYPOGRAPHY */}
      {style === 'kinetic' && (
        <div className="absolute inset-0 bg-red-600 flex flex-col items-center justify-center p-6 overflow-hidden">
          <span className="text-9xl font-black italic tracking-tighter text-white/20 scale-150 rotate-[-10deg] absolute mix-blend-overlay animate-pulse">{title || "KINETIC"}</span>
          <div className="z-10 bg-black text-white px-4 py-2 text-xl font-bold uppercase rotate-[-5deg] shadow-[4px_4px_0_white]">
            {initial}
          </div>
        </div>
      )}

      {/* 7. ANTI-GRID ORGANIC */}
      {style === 'organic' && (
        <div className="absolute inset-0 bg-[#f4f1ea] flex flex-col items-center justify-center p-6">
          <div className="absolute w-[120%] h-[120%] bg-[#e2d5c3] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] opacity-50 blur-lg animate-pulse" />
          <div className="relative w-16 h-16 bg-[#84cc16] rounded-[30%_70%_70%_30%/30%_30%_70%_70%] flex items-center justify-center text-white font-serif text-2xl shadow-sm z-10">
            {initial}
          </div>
        </div>
      )}

      {/* 8. 90s RETRO MAXIMALIST */}
      {style === 'retro' && (
        <div className="absolute inset-0 bg-yellow-400 flex flex-col items-center justify-center p-6 border-[3px] border-black">
          <div className="absolute top-2 left-2 right-2 h-4 bg-pink-500 border-[2px] border-black border-dashed opacity-50" />
          <div className="bg-cyan-400 border-[3px] border-black shadow-[4px_4px_0_0_#000] p-4 z-10 rotate-3 flex items-center justify-center">
            <span className="text-3xl font-black text-white" style={{ textShadow: "2px 2px 0 #000" }}>{initial}</span>
          </div>
        </div>
      )}

      {/* 9. IMMERSIVE 3D DEPTH */}
      {style === 'depth' && (
        <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center p-6 perspective-[1000px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900 via-slate-900 to-black"></div>
          <div className="w-16 h-20 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)] rotate-y-[20deg] rotate-x-[10deg] flex items-center justify-center relative z-10 group-hover:rotate-0 transition-transform duration-500">
            <span className="text-2xl font-bold text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">{initial}</span>
          </div>
        </div>
      )}

      {/* 10. EARTHY EDITORIAL */}
      {style === 'editorial' && (
        <div className="absolute inset-0 bg-[#fcfbf9] flex flex-col items-center justify-center p-6 border border-[#e5e0d8]">
          <div className="absolute left-4 top-4 bottom-4 w-px bg-[#d5cbbd]"></div>
          <div className="absolute top-4 right-4 text-[8px] uppercase tracking-widest text-[#a89f91] font-serif">N° 01</div>
          <span className="font-serif text-5xl text-[#3e3932] tracking-tighter mix-blend-multiply opacity-80">{initial}</span>
          <span className="text-[6px] uppercase tracking-[0.3em] text-[#8c8273] mt-2 font-serif">Editorial</span>
        </div>
      )}

      {/* FALLBACK FOR OTHERS (Aurora, Cyberpunk, Classic, 3D, Sawad) */}
      {['classic', 'sawad', 'cyberpunk', 'aurora', '3d'].includes(style) && (
        <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center p-6">
          <div className="w-16 h-16 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-xl font-black text-cyan-400">
            {initial}
          </div>
        </div>
      )}
    </div>
  );
}

interface TemplateCardProps {
  template: Template;
  onCustomize?: (template: Template) => void;
}

export default function TemplateCard({ template, onCustomize }: TemplateCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Dynamic CSS Generator-based Premium Thumbnail */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <TemplateThumbnail
          style={template.style}
          title={template.title}
          profession={template.profession}
        />
        
        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          {onCustomize && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onCustomize(template);
              }}
              className="p-2 rounded-lg bg-white/95 hover:bg-white text-slate-800 transition-transform hover:scale-105 active:scale-95 flex items-center gap-1.5 text-xs font-bold shadow-sm"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Customize</span>
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              alert("Deployment workflow starting...");
            }}
            className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-transform hover:scale-105 active:scale-95 flex items-center gap-1.5 text-xs font-bold shadow-sm cursor-pointer"
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>Deploy</span>
          </button>
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/90 hover:bg-white border border-slate-200/50 transition-all opacity-0 group-hover:opacity-100 shadow-sm z-10 cursor-pointer"
        >
          <Heart className={`w-3.5 h-3.5 transition-colors ${liked ? "text-rose-500 fill-rose-500" : "text-slate-600"}`} />
        </button>

        {/* Style Badge */}
        <span className="absolute top-3 left-3 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider rounded bg-indigo-600 text-white shadow-sm z-10">
          {template.style}
        </span>
      </div>

      {/* Card Metadata Footer */}
      <div className="p-4 flex flex-col bg-white border-t border-slate-100">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-extrabold text-slate-900 leading-tight line-clamp-1 mr-2">
            {template.title}
          </h4>
        </div>
        <p className="text-[10px] text-slate-400 font-semibold mt-1">
          {template.profession}
        </p>
      </div>
    </motion.div>
  );
}
