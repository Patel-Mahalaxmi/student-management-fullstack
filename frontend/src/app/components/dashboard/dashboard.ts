import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  readonly students = signal<Student[]>([]);
  readonly isLoading = signal<boolean>(true);
  readonly errorMessage = signal<string>('');

  readonly totalStudents = computed(() => this.students().length);
  readonly activeStudents = computed(
    () => this.students().filter(s => s.status === 'Active').length
  );
  readonly inactiveStudents = computed(
    () => this.students().filter(s => s.status === 'Inactive').length
  );
  readonly totalCourses = computed(
    () => new Set(this.students().map(s => s.course.trim().toLowerCase())).size
  );
  readonly totalDepartments = computed(
    () => new Set(this.students().map(s => s.department.trim().toLowerCase())).size
  );
  readonly recentStudents = computed(() => [...this.students()].slice(-5).reverse());

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.studentService.getAllStudents().subscribe({
      next: data => {
        this.students.set(data);
        this.isLoading.set(false);
      },
      error: err => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      }
    });
  }
}
