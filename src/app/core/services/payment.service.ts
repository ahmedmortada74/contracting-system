import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private http = inject(HttpClient);

  // Supplier Payments
  getPayments(supplierId?: number, from?: string, to?: string): Observable<any[]> {
    let p = new HttpParams();
    if (supplierId) p = p.set('supplierId', supplierId);
    if (from) p = p.set('from', from);
    if (to) p = p.set('to', to);
    return this.http.get<any[]>(`${environment.apiUrl}/SupplierPayments`, { params: p });
  }
  createPayment(pay: any): Observable<any> { return this.http.post(`${environment.apiUrl}/SupplierPayments`, pay); }
  deletePayment(id: number): Observable<any> { return this.http.delete(`${environment.apiUrl}/SupplierPayments/${id}`); }

  // Site Receipts
  getReceipts(siteId?: number, from?: string, to?: string): Observable<any[]> {
    let p = new HttpParams();
    if (siteId) p = p.set('siteId', siteId);
    if (from) p = p.set('from', from);
    if (to) p = p.set('to', to);
    return this.http.get<any[]>(`${environment.apiUrl}/SiteReceipts`, { params: p });
  }
  createReceipt(r: any): Observable<any> { return this.http.post(`${environment.apiUrl}/SiteReceipts`, r); }
  updateReceipt(id: number, r: any): Observable<any> { return this.http.put(`${environment.apiUrl}/SiteReceipts/${id}`, r); }
  deleteReceipt(id: number): Observable<any> { return this.http.delete(`${environment.apiUrl}/SiteReceipts/${id}`); }
}
