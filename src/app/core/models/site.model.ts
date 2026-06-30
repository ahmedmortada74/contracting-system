export interface Site {
  siteID: number;
  siteName: string;
  costCenterCode: string;
  partnersInfo?: string;
  startDate: string;
  endDate?: string;
  status: 'Active' | 'Closed' | 'Suspended';
  notes?: string;
}

export interface SiteCreateDto {
  siteName: string;
  costCenterCode: string;
  partnersInfo?: string;
  startDate: string;
  endDate?: string;
  status: 'Active' | 'Closed' | 'Suspended';
  notes?: string;
}
