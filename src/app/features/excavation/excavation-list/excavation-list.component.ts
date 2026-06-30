import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ExcavationService } from '../../../core/services/excavation.service';
import { ExcavationTransaction } from '../../../core/models/excavation.model';

@Component({
  selector: 'app-excavation-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './excavation-list.component.html',
  styleUrls: ['./excavation-list.component.scss']
})
export class ExcavationListComponent implements OnInit {
  private excavationService = inject(ExcavationService);
  
  transactions: ExcavationTransaction[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadExcavation();
  }

  loadExcavation(): void {
    this.isLoading = true;
    this.excavationService.getAll().subscribe({
      next: (data) => {
        this.transactions = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading excavation', err);
        this.isLoading = false;
      }
    });
  }
}
