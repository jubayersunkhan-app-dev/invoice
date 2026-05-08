export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  senderName: string;
  senderEmail: string;
  senderAddress: string;
  clientName: string;
  clientEmail: string;
  clientAddress: string;
  items: InvoiceItem[];
  notes: string;
  taxRate: number;
  currency: string;
}

export const DEFAULT_INVOICE: Invoice = {
  id: "1",
  invoiceNumber: "INV-001",
  date: new Date().toISOString().split("T")[0],
  dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
  senderName: "",
  senderEmail: "",
  senderAddress: "",
  clientName: "",
  clientEmail: "",
  clientAddress: "",
  items: [
    { id: "1", description: "Design Services", quantity: 1, price: 100 }
  ],
  notes: "Thank you for your business!",
  taxRate: 0,
  currency: "USD",
};
