import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { BankingService } from '../../../core/services/banking.service';

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './account-form.component.html',
  styleUrls: ['./account-form.component.scss']
})
export class AccountFormComponent {
  private fb = inject(FormBuilder);
  private bankingService = inject(BankingService);
  private router = inject(Router);

  accountForm: FormGroup = this.fb.group({
    bankName: ['', [Validators.required, Validators.maxLength(100)]],
    accountNumber: ['', [Validators.required, Validators.maxLength(50)]],
    openingBalance: [0, Validators.required],
    isActive: [true]
  });

  isSubmitting = false;

  onSubmit(): void {
    if (this.accountForm.valid) {
      this.isSubmitting = true;
      this.bankingService.createAccount(this.accountForm.value).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/banking']);
        },
        error: (err) => {
          console.error('Error creating bank account', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.accountForm.markAllAsTouched();
    }
  }
}
