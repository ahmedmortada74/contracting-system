import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  // Dashboard placeholder
  { 
    path: 'dashboard', 
    canActivate: [authGuard],
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      { 
        path: '', 
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) 
      },
      { 
        path: 'sites', 
        loadComponent: () => import('./features/sites/sites-list/sites-list.component').then(m => m.SitesListComponent) 
      },
      { 
        path: 'sites/add', 
        loadComponent: () => import('./features/sites/site-form/site-form.component').then(m => m.SiteFormComponent) 
      },
      { 
        path: 'suppliers', 
        loadComponent: () => import('./features/suppliers/suppliers-list/suppliers-list.component').then(m => m.SuppliersListComponent) 
      },
      { 
        path: 'suppliers/add', 
        loadComponent: () => import('./features/suppliers/supplier-form/supplier-form.component').then(m => m.SupplierFormComponent) 
      },
      { 
        path: 'equipment-logs', 
        loadComponent: () => import('./features/equipment-logs/logs-list/logs-list.component').then(m => m.LogsListComponent) 
      },
      { 
        path: 'supplies', 
        loadComponent: () => import('./features/supplies/supplies-list/supplies-list.component').then(m => m.SuppliesListComponent) 
      },
      { 
        path: 'excavation', 
        loadComponent: () => import('./features/excavation/excavation-list/excavation-list.component').then(m => m.ExcavationListComponent) 
      },
      { 
        path: 'banking', 
        loadComponent: () => import('./features/banking/accounts-list/accounts-list.component').then(m => m.AccountsListComponent) 
      },
      { 
        path: 'banking/add', 
        loadComponent: () => import('./features/banking/account-form/account-form.component').then(m => m.AccountFormComponent) 
      },
      { 
        path: 'receipts', 
        loadComponent: () => import('./features/receipts/receipts-list/receipts-list.component').then(m => m.ReceiptsListComponent) 
      },
      { 
        path: 'payments', 
        loadComponent: () => import('./features/payments/payments-list/payments-list.component').then(m => m.PaymentsListComponent) 
      },
      { 
        path: 'equipment', 
        loadComponent: () => import('./features/equipment-dir/equipment-list/equipment-list.component').then(m => m.EquipmentListComponent) 
      },
      { 
        path: 'equipment/add', 
        loadComponent: () => import('./features/equipment-dir/equipment-form/equipment-form.component').then(m => m.EquipmentFormComponent) 
      },
      { 
        path: 'reports/income', 
        loadComponent: () => import('./features/reports/income-statement/income-statement.component').then(m => m.IncomeStatementComponent) 
      },
      { 
        path: 'reports/budget', 
        loadComponent: () => import('./features/reports/budget/budget.component').then(m => m.BudgetComponent) 
      }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
