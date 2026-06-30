import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EquipmentService } from '../../../core/services/equipment.service';
import { Equipment } from '../../../core/models/equipment.model';

@Component({
  selector: 'app-equipment-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './equipment-list.component.html',
  styleUrls: ['./equipment-list.component.scss']
})
export class EquipmentListComponent implements OnInit {
  private equipmentService = inject(EquipmentService);
  
  equipment: Equipment[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadEquipment();
  }

  loadEquipment(): void {
    this.isLoading = true;
    this.equipmentService.getAll().subscribe({
      next: (data) => {
        this.equipment = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading equipment', err);
        this.isLoading = false;
      }
    });
  }
}
