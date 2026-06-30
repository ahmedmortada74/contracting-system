export interface Supplier {
  supplierID: number;
  supplierName: string;
  phone?: string;
  address?: string;
  paymentTermsDays: number;
  openingBalance: number;
  currentBalance?: number;
  isActive: boolean;
}
