export interface SupplierPayment {
  paymentID: number;
  supplierID: number;
  supplier?: { supplierID: number; supplierName: string };
  bankAccountID?: number;
  bankAccount?: { bankAccountID: number; bankName: string };
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  notes?: string;
}

export interface SiteReceipt {
  receiptID: number;
  siteID: number;
  site?: { siteID: number; siteName: string };
  invoiceRef?: string;
  invoiceTotalAmount: number;
  amountReceived: number;
  receiptDate: string;
  bankAccountID?: number;
  bankAccount?: { bankAccountID: number; bankName: string };
  notes?: string;
}
