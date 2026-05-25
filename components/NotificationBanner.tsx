"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { Transaction, getUnacknowledgedApprovedTransactions, acknowledgeTransaction } from "../services/transactionService";
import { usePathname } from "next/navigation";

export default function NotificationBanner() {
  const [approvedTransactions, setApprovedTransactions] = useState<Transaction[]>([]);
  const pathname = usePathname();

  // We re-check when the path changes or component mounts
  useEffect(() => {
    const checkTransactions = () => {
      const userSession = localStorage.getItem('ss_creatives_user');
      const email = userSession ? JSON.parse(userSession).email : undefined;
      const unacknowledged = getUnacknowledgedApprovedTransactions(email);
      if (unacknowledged.length > 0) {
        setApprovedTransactions(unacknowledged);
      } else {
        setApprovedTransactions([]);
      }
    };

    checkTransactions();
    
    // Periodically check in case of admin approval in another tab
    const interval = setInterval(checkTransactions, 2000);
    return () => clearInterval(interval);
  }, [pathname]);

  if (approvedTransactions.length === 0) return null;

  // Don't show in admin panel
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-11/12 max-w-lg bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
        <div className="text-left">
          <p className="font-bold text-sm">Payment Approved!</p>
          <p className="text-xs text-emerald-100 font-medium mt-0.5">Your {approvedTransactions[0].plan} plan is now active.</p>
        </div>
      </div>
      <button 
        onClick={() => {
          acknowledgeTransaction(approvedTransactions[0].id);
          setApprovedTransactions([]);
        }}
        className="p-2 bg-emerald-600/50 hover:bg-emerald-600 rounded-lg transition-colors flex-shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
