import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { StudentListComponent } from './components/student-list/student-list';
import { StudentFormComponent } from './components/student-form/student-form';
import { StudentDetailsComponent } from './components/student-details/student-details';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'students', component: StudentListComponent },
  { path: 'students/add', component: StudentFormComponent },
  { path: 'students/edit/:id', component: StudentFormComponent },
  { path: 'students/:id', component: StudentDetailsComponent },
  { path: '**', redirectTo: '' }
];
