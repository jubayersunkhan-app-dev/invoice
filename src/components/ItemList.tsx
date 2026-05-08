import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { InvoiceItem } from "../types";
import { cn } from "../lib/utils";

interface ItemListProps {
  items: InvoiceItem[];
  onItemsChange: (items: InvoiceItem[]) => void;
}

export const ItemList: React.FC<ItemListProps> = ({ items, onItemsChange }) => {
  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Math.random().toString(36).substr(2, 9),
      description: "",
      quantity: 1,
      price: 0,
    };
    onItemsChange([...items, newItem]);
  };

  const removeItem = (id: string) => {
    onItemsChange(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    onItemsChange(
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Line Items
        </h3>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl relative group transition-all hover:border-indigo-200 hover:bg-indigo-50/30">
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="absolute -right-2 -top-2 bg-white border border-slate-200 text-slate-400 hover:text-red-500 p-1.5 rounded-full shadow-sm hover:border-red-100 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100 z-10"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <div className="space-y-3">
              <input
                type="text"
                value={item.description}
                onChange={(e) => updateItem(item.id, "description", e.target.value)}
                placeholder="Description of work or product..."
                className="w-full bg-transparent border-none p-0 focus:ring-0 text-sm font-medium placeholder:text-slate-300"
              />
              <div className="flex items-center gap-4">
                <div className="flex-1 flex gap-3">
                  <div className="flex-1 space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Qty</label>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, "quantity", Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-md px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500/30"
                    />
                  </div>
                  <div className="flex-1 space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Price</label>
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => updateItem(item.id, "price", Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-md px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500/30"
                    />
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Total</div>
                  <div className="text-xs font-mono font-bold text-indigo-600">
                    {(item.quantity * item.price).toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <button
          type="button"
          onClick={addItem}
          className="w-full py-4 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-xs font-bold uppercase tracking-widest hover:border-indigo-300 hover:text-indigo-500 hover:bg-indigo-50/50 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Line Item
        </button>
      </div>
    </div>
  );
};
