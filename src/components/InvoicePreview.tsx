import React from "react";
import { Invoice } from "../types";
import { formatCurrency, cn } from "../lib/utils";
import { format } from "date-fns";
import { FileText } from "lucide-react";

interface InvoicePreviewProps {
  invoice: Invoice;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice }) => {
  const subtotal = invoice.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
  const taxAmount = subtotal * (invoice.taxRate / 100);
  const total = subtotal + taxAmount;

  return (
    <div className="invoice-container bg-white min-h-[1056px] flex flex-col">
      <div className="p-12 space-y-12 flex-grow">
        {/* Top Info */}
        <div className="flex justify-between items-start">
          <div>
            <div className="w-12 h-12 bg-slate-900 rounded-xl mb-4 flex items-center justify-center">
               <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">INVOICE</h1>
            <p className="text-xs text-slate-400 font-mono mt-1">NO. {invoice.invoiceNumber || "---"}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-slate-800">{invoice.senderName || "Your Company"}</p>
            <p className="text-xs text-slate-500 whitespace-pre-wrap">{invoice.senderAddress}</p>
            <p className="text-xs text-slate-500">{invoice.senderEmail}</p>
          </div>
        </div>

        {/* Dates and Billing */}
        <div className="grid grid-cols-2 gap-12 border-t border-slate-100 pt-10">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Billed To</p>
            <p className="text-sm font-bold text-slate-800">{invoice.clientName || "Client Name"}</p>
            <p className="text-xs text-slate-500 whitespace-pre-wrap">{invoice.clientAddress || "Client Address"}</p>
            <p className="text-xs text-slate-500">{invoice.clientEmail}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Timeline</p>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-500">Issued:</span>
              <span className="text-slate-800 font-medium">
                {invoice.date ? format(new Date(invoice.date), "MMM dd, yyyy") : "---"}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Due Date:</span>
              <span className="text-slate-800 font-medium">
                {invoice.dueDate ? format(new Date(invoice.dueDate), "MMM dd, yyyy") : "---"}
              </span>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="flex-1 mt-10">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-slate-100">
                <th className="py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</th>
                <th className="py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center w-24">Qty</th>
                <th className="py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right w-32">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td className="py-4 text-sm">
                    <p className="font-bold text-slate-800">{item.description || "No description"}</p>
                  </td>
                  <td className="py-4 text-sm text-center text-slate-600">{item.quantity}</td>
                  <td className="py-4 text-sm text-right font-mono text-slate-800">{formatCurrency(item.price, invoice.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals Section */}
        <div className="mt-10 border-t border-slate-200 pt-6 flex justify-end">
          <div className="w-48 space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Subtotal</span>
              <span className="font-mono">{formatCurrency(subtotal, invoice.currency)}</span>
            </div>
            {invoice.taxRate > 0 && (
              <div className="flex justify-between text-xs text-slate-500">
                <span>Tax ({invoice.taxRate}%)</span>
                <span className="font-mono">{formatCurrency(taxAmount, invoice.currency)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold text-slate-900 border-t border-slate-100 pt-2">
              <span>Total Due</span>
              <span className="font-mono">{formatCurrency(total, invoice.currency)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="mt-auto pt-8 border-t border-slate-100">
             <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Notes</p>
             <p className="text-xs text-slate-500 leading-relaxed max-w-lg">{invoice.notes}</p>
          </div>
        )}
      </div>

      {/* Brand Bar */}
      <div className="h-1 bg-indigo-600 w-full shrink-0" />
    </div>
  );
};
