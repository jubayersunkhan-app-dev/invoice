import React from "react";
import { Invoice } from "../types";
import { ItemList } from "./ItemList";
import { Calendar, User, Mail, MapPin, Hash, DollarSign, Percent } from "lucide-react";

interface InvoiceFormProps {
  invoice: Invoice;
  onChange: (invoice: Invoice) => void;
}

export const InvoiceForm: React.FC<InvoiceFormProps> = ({ invoice, onChange }) => {
  const handleChange = (field: keyof Invoice, value: any) => {
    onChange({ ...invoice, [field]: value });
  };

  return (
    <div className="space-y-8 pb-32">
      {/* Header Info */}
      <section className="grid grid-cols-1 gap-6">
        <div className="space-y-4">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            General Info
          </label>
          <div className="space-y-3">
             <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Invoice Number</label>
              <input
                type="text"
                placeholder="INV-001"
                value={invoice.invoiceNumber}
                onChange={(e) => handleChange("invoiceNumber", e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Date</label>
                <input
                  type="date"
                  value={invoice.date}
                  onChange={(e) => handleChange("date", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Due Date</label>
                <input
                  type="date"
                  value={invoice.dueDate}
                  onChange={(e) => handleChange("dueDate", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Configuration
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Currency</label>
              <select
                value={invoice.currency}
                onChange={(e) => handleChange("currency", e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="JPY">JPY</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Tax (%)</label>
              <input
                type="number"
                placeholder="0"
                value={invoice.taxRate}
                onChange={(e) => handleChange("taxRate", Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* From & To */}
      <section className="space-y-8">
        <div className="space-y-4">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Sender Details
          </label>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Your Name / Business"
              value={invoice.senderName}
              onChange={(e) => handleChange("senderName", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={invoice.senderEmail}
              onChange={(e) => handleChange("senderEmail", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
            <textarea
              placeholder="Your Address"
              value={invoice.senderAddress}
              onChange={(e) => handleChange("senderAddress", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all min-h-[80px]"
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Recipient Details
          </label>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Client Name / Business"
              value={invoice.clientName}
              onChange={(e) => handleChange("clientName", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
            <input
              type="email"
              placeholder="Client Email"
              value={invoice.clientEmail}
              onChange={(e) => handleChange("clientEmail", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
            <textarea
              placeholder="Client Address"
              value={invoice.clientAddress}
              onChange={(e) => handleChange("clientAddress", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all min-h-[80px]"
            />
          </div>
        </div>
      </section>

      {/* Items */}
      <ItemList
        items={invoice.items}
        onItemsChange={(items) => handleChange("items", items)}
      />

      {/* Notes */}
      <div className="space-y-4">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
          Additional Notes
        </label>
        <textarea
          value={invoice.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          placeholder="Terms, conditions, payment info..."
          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all min-h-[100px]"
        />
      </div>
    </div>
  );
};
