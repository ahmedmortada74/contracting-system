export interface SuppliesTransaction {
  transactionID: number;
  transactionDate: string;
  site: { siteID: number; siteName: string };
  supplier: { supplierID: number; supplierName: string };
  materialType: string;
  unit: string;
  quantity: number;
  purchasePrice: number;
  sellingPrice: number;
  totalCost: number;
  totalRevenue: number;
  profit: number;
  invoiceRef?: string;
  notes?: string;
  createdAt: string;
}
