import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Site, SiteCreateDto } from '../models/site.model';

@Injectable({
  providedIn: 'root'
})
export class SiteService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Sites`;

  getSites(status?: string): Observable<Site[]> {
    let params = new HttpParams();
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<Site[]>(this.apiUrl, { params });
  }

  getSiteById(id: number): Observable<Site> {
    return this.http.get<Site>(`${this.apiUrl}/${id}`);
  }

  createSite(site: SiteCreateDto): Observable<Site> {
    return this.http.post<Site>(this.apiUrl, site);
  }

  updateSite(id: number, site: SiteCreateDto): Observable<Site> {
    return this.http.put<Site>(`${this.apiUrl}/${id}`, site);
  }
}
