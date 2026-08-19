import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { MedicineDetails } from './components/medicine-details/medicine-details';
import { MedicineEdit } from './components/medicine-edit/medicine-edit';

export const routes: Routes = [
  { path: '', redirectTo: 'medicines', pathMatch: 'full' },
  { path: 'medicines', component: Dashboard },
  { path: 'medicines/add', component: MedicineEdit },
  { path: 'medicines/:id/edit', component: MedicineEdit },
  { path: 'medicines/:id', component: MedicineDetails },
];
