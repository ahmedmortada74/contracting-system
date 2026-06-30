import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BankAccount, BankTransaction } from '../models/banking.model';

@Injectable({ providedIn: 'root' })
export class BankingService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/Banking`;

  getAccounts(active?: boolean): Observable<BankAccount[]> {
    let p = new HttpParams();
    if (active !== undefined) p = p.set('active', active);
    return this.http.get<BankAccount[]>(`${this.url}/accounts`, { params: p });
  }
  getAccountById(id: number): Observable<BankAccount> { return this.http.get<BankAccount>(`${this.url}/accounts/${id}`); }
  createAccount(a: any): Observable<BankAccount> { return this.http.post<BankAccount>(`${this.url}/accounts`, a); }
  updateAccount(id: number, a: any): Observable<BankAccount> { return this.http.put<BankAccount>(`${this.url}/accounts/${id}`, a); }

  getTransactions(accountId?: number, from?: string, to?: string): Observable<BankTransaction[]> {
    let p = new HttpParams();
    if (accountId) p = p.set('accountId', accountId);
    if (from) p = p.set('from', from);
    if (to) p = p.set('to', to);
    return this.http.get<BankTransaction[]>(`${this.url}/transactions`, { params: p });
  }
  createTransaction(t: any): Observable<any> { return this.http.post(`${this.url}/transactions`, t); }
  deleteTransaction(id: number): Observable<any> { return this.http.delete(`${this.url}/transactions/${id}`); }
  getAccountStatement(id: number, from?: string, to?: string): Observable<any> {
    let p = new HttpParams();
    if (from) p = p.set('from', from);
    if (to) p = p.set('to', to);
    return this.http.get(`${this.url}/accounts/${id}/statement`, { params: p });
  }
}
