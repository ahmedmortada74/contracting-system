import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaymentService } from '../../../core/services/payment.service';
import { SiteReceipt } from '../../../core/models/payment.model';

@Component({
  selector: 'app-receipts-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './receipts-list.component.html',
  styleUrls: ['./receipts-list.component.scss']
})
export class ReceiptsListComponent implements OnInit {
  private paymentService = inject(PaymentService);
  
  receipts: SiteReceipt[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadReceipts();
  }

  loadReceipts(): void {
    this.isLoading = true;
    this.paymentService.getReceipts().subscribe({
      next: (data) => {
        this.receipts = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading receipts', err);
        this.isLoading = false;
      }
    });
  }
}
