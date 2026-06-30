import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EquipmentService } from '../../../core/services/equipment.service';
import { EquipmentDailyLog } from '../../../core/models/equipment.model';

@Component({
  selector: 'app-logs-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './logs-list.component.html',
  styleUrls: ['./logs-list.component.scss']
})
export class LogsListComponent implements OnInit {
  private equipmentService = inject(EquipmentService);
  
  logs: EquipmentDailyLog[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(): void {
    this.isLoading = true;
    this.equipmentService.getLogs().subscribe({
      next: (data) => {
        this.logs = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading logs', err);
        this.isLoading = false;
      }
    });
  }
}
