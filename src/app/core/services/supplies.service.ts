import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SuppliesTransaction } from '../models/supplies.model';

@Injectable({ providedIn: 'root' })
export class SuppliesService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/Supplies`;

  getAll(siteId?: number, supplierId?: number, materialType?: string, from?: string, to?: string): Observable<SuppliesTransaction[]> {
    let p = new HttpParams();
    if (siteId) p = p.set('siteId', siteId);
    if (supplierId) p = p.set('supplierId', supplierId);
    if (materialType) p = p.set('materialType', materialType);
    if (from) p = p.set('from', from);
    if (to) p = p.set('to', to);
    return this.http.get<SuppliesTransaction[]>(this.url, { params: p });
  }
  create(s: any): Observable<any> { return this.http.post(this.url, s); }
  update(id: number, s: any): Observable<any> { return this.http.put(`${this.url}/${id}`, s); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.url}/${id}`); }
}
