import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from '../../../core/services/report.service';

@Component({
  selector: 'app-budget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './budget.component.html',
  styleUrls: ['./budget.component.scss']
})
export class BudgetComponent implements OnInit {
  private reportService = inject(ReportService);
  
  budgets: any[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadBudget();
  }

  loadBudget(): void {
    this.isLoading = true;
    this.reportService.getBudget().subscribe({
      next: (data) => {
        this.budgets = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading budget', err);
        this.isLoading = false;
      }
    });
  }
}
