import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReportService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/Reports`;

  getIncomeStatement(siteId?: number, from?: string, to?: string): Observable<any> {
    let p = new HttpParams();
    if (siteId) p = p.set('siteId', siteId);
    if (from) p = p.set('from', from);
    if (to) p = p.set('to', to);
    return this.http.get(`${this.url}/income-statement`, { params: p });
  }

  getBudget(siteId?: number): Observable<any> {
    let p = new HttpParams();
    if (siteId) p = p.set('siteId', siteId);
    return this.http.get(`${this.url}/budget`, { params: p });
  }
}
