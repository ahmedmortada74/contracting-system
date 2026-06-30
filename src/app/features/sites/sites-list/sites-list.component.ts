import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SiteService } from '../../../core/services/site.service';
import { Site } from '../../../core/models/site.model';

@Component({
  selector: 'app-sites-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sites-list.component.html',
  styleUrls: ['./sites-list.component.scss']
})
export class SitesListComponent implements OnInit {
  private siteService = inject(SiteService);
  
  sites: Site[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadSites();
  }

  loadSites(): void {
    this.isLoading = true;
    this.siteService.getSites().subscribe({
      next: (data) => {
        this.sites = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading sites', err);
        this.isLoading = false;
      }
    });
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'Active': return 'status-active';
      case 'Closed': return 'status-closed';
      case 'Suspended': return 'status-suspended';
      default: return '';
    }
  }
}
