export interface Equipment {
  equipmentID: number;
  equipmentType: string;
  equipmentCode?: string;
  supplierID: number;
  supplier?: { supplierID: number; supplierName: string };
  defaultRentalCostFromSupplier: number;
  isActive: boolean;
}

export interface EquipmentDailyLog {
  logID: number;
  logDate: string;
  equipment: { equipmentID: number; equipmentType: string; equipmentCode?: string };
  supplier: { supplierID: number; supplierName: string };
  site: { siteID: number; siteName: string };
  quantity: number;
  unitType: string;
  costFromSupplier: number;
  priceToSite: number;
  profit: number;
  notes?: string;
  createdAt: string;
}
