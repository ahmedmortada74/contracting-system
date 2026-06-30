import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { SupplierService } from '../../../core/services/supplier.service';

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './supplier-form.component.html',
  styleUrls: ['./supplier-form.component.scss']
})
export class SupplierFormComponent {
  private fb = inject(FormBuilder);
  private supplierService = inject(SupplierService);
  private router = inject(Router);

  supplierForm: FormGroup = this.fb.group({
    supplierName: ['', [Validators.required, Validators.maxLength(100)]],
    phone: ['', Validators.maxLength(20)],
    address: [''],
    paymentTermsDays: [0, [Validators.required, Validators.min(0)]],
    openingBalance: [0, Validators.required],
    isActive: [true]
  });

  isSubmitting = false;

  onSubmit(): void {
    if (this.supplierForm.valid) {
      this.isSubmitting = true;
      this.supplierService.create(this.supplierForm.value).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/suppliers']);
        },
        error: (err) => {
          console.error('Error creating supplier', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.supplierForm.markAllAsTouched();
    }
  }
}
