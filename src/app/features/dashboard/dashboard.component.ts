import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SiteService } from '../../core/services/site.service';
import { SupplierService } from '../../core/services/supplier.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  private siteService = inject(SiteService);
  private supplierService = inject(SupplierService);

  totalSites = 0;
  activeSites = 0;
  totalSuppliers = 0;

  ngOnInit(): void {
    this.siteService.getSites().subscribe((sites: any) => {
      this.totalSites = sites.length;
      this.activeSites = sites.filter((s: any) => s.status === 'Active').length;
    });

    this.supplierService.getAll().subscribe((suppliers: any) => {
      this.totalSuppliers = suppliers.length;
    });
  }
}
