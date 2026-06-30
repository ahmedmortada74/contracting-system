export interface ExcavationTransaction {
  excavationID: number;
  transactionDate: string;
  site: { siteID: number; siteName: string };
  supplier?: { supplierID: number; supplierName: string } | null;
  metersExcavated: number;
  costPerMeter: number;
  priceToSitePerMeter: number;
  totalCost: number;
  totalRevenue: number;
  profit: number;
  notes?: string;
  createdAt: string;
}
