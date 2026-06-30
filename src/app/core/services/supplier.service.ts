import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Supplier } from '../models/supplier.model';

@Injectable({ providedIn: 'root' })
export class SupplierService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/Suppliers`;

  getAll(active?: boolean): Observable<Supplier[]> {
    let params = new HttpParams();
    if (active !== undefined) params = params.set('active', active);
    return this.http.get<Supplier[]>(this.url, { params });
  }
  getById(id: number): Observable<Supplier> { return this.http.get<Supplier>(`${this.url}/${id}`); }
  create(s: any): Observable<Supplier> { return this.http.post<Supplier>(this.url, s); }
  update(id: number, s: any): Observable<Supplier> { return this.http.put<Supplier>(`${this.url}/${id}`, s); }
  toggleActive(id: number): Observable<any> { return this.http.patch(`${this.url}/${id}/toggle-active`, {}); }
  getStatement(id: number, from?: string, to?: string): Observable<any> {
    let params = new HttpParams();
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);
    return this.http.get(`${this.url}/${id}/statement`, { params });
  }
}
