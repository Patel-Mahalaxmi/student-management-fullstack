import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent implements OnInit {
  readonly students = signal<Student[]>([]);
  readonly searchTerm = signal<string>('');
  readonly selectedCourse = signal<string>('');
  readonly selectedStatus = signal<string>('');
  readonly isLoading = signal<boolean>(true);
  readonly errorMessage = signal<string>('');
  readonly currentPage = signal<number>(1);
  readonly pageSize = 5;

  readonly availableCourses = computed(() =>
    Array.from(new Set(this.students().map(s => s.course))).sort()
  );

  readonly filteredStudents = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const course = this.selectedCourse();
    const status = this.selectedStatus();

    return this.students().filter(student => {
      const matchesSearch =
        !query ||
        student.studentName.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        String(student.studentId ?? '').includes(query);

      const matchesCourse = !course || student.course === course;
      const matchesStatus = !status || student.status === status;

      return matchesSearch && matchesCourse && matchesStatus;
    });
  });

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredStudents().length / this.pageSize))
  );

  readonly paginatedStudents = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredStudents().slice(start, start + this.pageSize);
  });

  constructor(
    private studentService: StudentService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.studentService.getAllStudents().subscribe({
      next: data => {
        this.students.set(data);
        this.isLoading.set(false);
        this.clampPage();
      },
      error: err => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      }
    });
  }

  onFilterChange(): void {
    this.currentPage.set(1);
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.selectedCourse.set('');
    this.selectedStatus.set('');
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  deleteStudent(student: Student): void {
    if (!student.studentId) {
      return;
    }

    const confirmed = confirm(
      `Are you sure you want to delete "${student.studentName}"?`
    );
    if (!confirmed) {
      return;
    }

    this.studentService.deleteStudent(student.studentId).subscribe({
      next: () => {
        this.notificationService.showSuccess(
          `Student "${student.studentName}" deleted successfully.`
        );
        this.loadStudents();
      },
      error: err => {
        this.notificationService.showError(err.message);
      }
    });
  }

  private clampPage(): void {
    if (this.currentPage() > this.totalPages()) {
      this.currentPage.set(this.totalPages());
    }
  }
}
