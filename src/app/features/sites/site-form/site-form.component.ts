import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { SiteService } from '../../../core/services/site.service';

@Component({
  selector: 'app-site-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './site-form.component.html',
  styleUrls: ['./site-form.component.scss']
})
export class SiteFormComponent {
  private fb = inject(FormBuilder);
  private siteService = inject(SiteService);
  private router = inject(Router);

  siteForm: FormGroup = this.fb.group({
    siteName: ['', [Validators.required, Validators.maxLength(100)]],
    costCenterCode: ['', [Validators.required, Validators.maxLength(50)]],
    partnersInfo: [''],
    startDate: ['', Validators.required],
    endDate: [''],
    status: ['Active', Validators.required],
    notes: ['']
  });

  isSubmitting = false;

  onSubmit(): void {
    if (this.siteForm.valid) {
      this.isSubmitting = true;
      this.siteService.createSite(this.siteForm.value).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/sites']);
        },
        error: (err) => {
          console.error('Error creating site', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.siteForm.markAllAsTouched();
    }
  }
}
