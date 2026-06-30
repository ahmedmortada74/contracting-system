export interface BankAccount {
  bankAccountID: number;
  bankName: string;
  accountNumber?: string;
  openingBalance: number;
  currentBalance?: number;
  isActive: boolean;
}

export interface BankTransaction {
  bankTransactionID: number;
  bankAccountID: number;
  bankAccount?: BankAccount;
  amount: number;
  transactionType: string;
  transactionDate: string;
  description?: string;
  allocations: BankTransactionAllocation[];
}

export interface BankTransactionAllocation {
  allocationID?: number;
  bankTransactionID?: number;
  siteID: number;
  site?: { siteID: number; siteName: string };
  allocatedAmount: number;
}
