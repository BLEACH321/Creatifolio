import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full glass border-t border-slate-200/50 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-800">
                SS <span className="text-indigo-600 font-extrabold">Creatives</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 max-w-sm">
              Discover, customize, and deploy premium portfolio websites in minutes. Powered by mock AI engines and state-of-the-art layout customizers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                  Home Landing
                </Link>
              </li>
              <li>
                <Link href="/templates" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                  Browse Templates
                </Link>
              </li>
              <li>
                <Link href="/editor" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                  Live Editor
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Console */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Control Panel
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/dashboard" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                  User Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} SS Creatives Inc. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 flex items-center justify-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for creators everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
