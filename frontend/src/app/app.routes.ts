import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { PersonasListComponent } from './features/personas/personas-list.component';
import { PersonasFormComponent } from './features/personas/personas-form.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'personas', component: PersonasListComponent },
  { path: 'personas/nuevo', component: PersonasFormComponent },
  { path: 'personas/:id', component: PersonasFormComponent },
];

