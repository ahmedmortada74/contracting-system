import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SuppliesService } from '../../../core/services/supplies.service';
import { SuppliesTransaction } from '../../../core/models/supplies.model';

@Component({
  selector: 'app-supplies-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './supplies-list.component.html',
  styleUrls: ['./supplies-list.component.scss']
})
export class SuppliesListComponent implements OnInit {
  private suppliesService = inject(SuppliesService);
  
  transactions: SuppliesTransaction[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadSupplies();
  }

  loadSupplies(): void {
    this.isLoading = true;
    this.suppliesService.getAll().subscribe({
      next: (data) => {
        this.transactions = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading supplies', err);
        this.isLoading = false;
      }
    });
  }
}
