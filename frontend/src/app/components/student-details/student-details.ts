import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetailsComponent implements OnInit {
  readonly student = signal<Student | null>(null);
  readonly isLoading = signal<boolean>(true);
  readonly errorMessage = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage.set('Invalid student ID.');
      this.isLoading.set(false);
      return;
    }

    this.studentService.getStudentById(id).subscribe({
      next: data => {
        this.student.set(data);
        this.isLoading.set(false);
      },
      error: err => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/students']);
  }
}
