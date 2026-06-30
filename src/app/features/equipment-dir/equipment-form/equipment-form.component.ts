import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { EquipmentService } from '../../../core/services/equipment.service';
import { SupplierService } from '../../../core/services/supplier.service';
import { Supplier } from '../../../core/models/supplier.model';

@Component({
  selector: 'app-equipment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './equipment-form.component.html',
  styleUrls: ['./equipment-form.component.scss']
})
export class EquipmentFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private equipmentService = inject(EquipmentService);
  private supplierService = inject(SupplierService);
  private router = inject(Router);

  suppliers: Supplier[] = [];

  equipmentForm: FormGroup = this.fb.group({
    equipmentType: ['', [Validators.required, Validators.maxLength(100)]],
    equipmentCode: ['', [Validators.required, Validators.maxLength(50)]],
    supplierId: [null],
    defaultRentalCostFromSupplier: [0, [Validators.required, Validators.min(0)]],
    isActive: [true]
  });

  isSubmitting = false;

  ngOnInit(): void {
    this.supplierService.getAll(true).subscribe(data => {
      this.suppliers = data;
    });
  }

  onSubmit(): void {
    if (this.equipmentForm.valid) {
      this.isSubmitting = true;
      const formValue = { ...this.equipmentForm.value };
      if (formValue.supplierId === 'null') {
        formValue.supplierId = null;
      }
      this.equipmentService.create(formValue).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/equipment']);
        },
        error: (err) => {
          console.error('Error creating equipment', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.equipmentForm.markAllAsTouched();
    }
  }
}
