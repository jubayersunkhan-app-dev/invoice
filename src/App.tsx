/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Printer, 
  Download, 
  FileText, 
  Settings, 
  Eye, 
  Edit3,
  Moon,
  Sun,
  ChevronRight,
  ArrowLeft
} from "lucide-react";
import { Invoice, DEFAULT_INVOICE } from "./types";
import { InvoiceForm } from "./components/InvoiceForm";
import { InvoicePreview } from "./components/InvoicePreview";
import { cn } from "./lib/utils";

export default function App() {
  const [invoice, setInvoice] = useState<Invoice>(DEFAULT_INVOICE);
  const [view, setView] = useState<"edit" | "preview">("edit");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const downloadJSON = useCallback(() => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(invoice));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `invoice-${invoice.invoiceNumber || 'draft'}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  }, [invoice]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col h-screen overflow-hidden">
      {/* Navigation / Actions Bar */}
      <nav className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-sm z-50 no-print shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-100">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">
            InvoiceCraft<span className="text-indigo-600">.io</span>
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-4 text-sm font-medium text-slate-500">
            <button 
              onClick={() => setView("edit")} 
              className={cn("transition-colors", view === "edit" ? "text-indigo-600" : "hover:text-slate-800")}
            >
              Editor
            </button>
            <button 
              onClick={() => setView("preview")} 
              className={cn("transition-colors", view === "preview" ? "text-indigo-600" : "hover:text-slate-800")}
            >
              Preview
            </button>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden md:block"></div>
          <button 
            onClick={handlePrint}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-md shadow-indigo-100 active:scale-95 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden no-print">
        {/* Sidebar: Form Controls */}
        <aside className={cn(
          "w-full lg:w-96 bg-white border-r border-slate-200 p-6 flex flex-col gap-8 shadow-[4px_0_15px_rgba(0,0,0,0.02)] z-10 overflow-y-auto scrollbar-hide transition-all duration-300",
          view === "preview" ? "hidden lg:flex" : "flex"
        )}>
          <div className="space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Invoice Details</h2>
            <p className="text-sm text-slate-500">Customize your professional invoice.</p>
          </div>

          <InvoiceForm invoice={invoice} onChange={setInvoice} />

          <div className="mt-auto pt-6 border-t border-slate-100 space-y-4">
             <div className="bg-slate-900 rounded-xl p-5 text-white shadow-xl">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] uppercase tracking-widest text-slate-400">Grand Total</span>
                  <span className="text-[10px] bg-indigo-500 px-2 py-0.5 rounded font-bold uppercase">Draft</span>
                </div>
                <div className="text-3xl font-bold font-mono text-indigo-100">
                   {new Intl.NumberFormat('en-US', { style: 'currency', currency: invoice.currency }).format(
                     invoice.items.reduce((acc, item) => acc + item.quantity * item.price, 0) * (1 + invoice.taxRate / 100)
                   )}
                </div>
             </div>
             
             <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-slate-400 font-bold px-2">
                <button onClick={downloadJSON} className="hover:text-indigo-600 transition-colors flex items-center gap-1">
                   <Download className="w-3 h-3" />
                   Export Config
                </button>
                <span>2024 Edition</span>
             </div>
          </div>
        </aside>

        {/* Preview Pane */}
        <section className={cn(
          "flex-1 bg-slate-100 p-8 lg:p-12 overflow-y-auto flex flex-col items-center transition-all duration-300",
          view === "edit" ? "hidden lg:flex" : "flex"
        )}>
          {/* Realistic Invoice Paper Shadow Effect */}
          <div className="w-full max-w-[800px] bg-white shadow-2xl shadow-slate-300/60 rounded-sm overflow-hidden flex flex-col">
            <InvoicePreview invoice={invoice} />
          </div>

          {/* Mobile Back Button */}
          <button 
            onClick={() => setView("edit")}
            className="lg:hidden mt-8 flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-full text-slate-600 font-semibold shadow-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Editor
          </button>
        </section>
      </main>

      {/* Actual Printable Area (Hidden during browsing) */}
      <div className="print-only">
        <InvoicePreview invoice={invoice} />
      </div>
    </div>
  );
}

