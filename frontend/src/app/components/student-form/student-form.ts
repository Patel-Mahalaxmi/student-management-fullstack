import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentRequest } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentFormComponent implements OnInit {
  studentForm: FormGroup;
  isEditMode = false;
  studentId: number | null = null;
  readonly isLoading = signal<boolean>(false);
  readonly isSubmitting = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  readonly courses = [
    'Java Full Stack',
    'Angular',
    'Spring Boot',
    'Python',
    'React',
    'Data Science'
  ];

  readonly departments = [
    'Computer Science',
    'Information Technology',
    'Electronics',
    'Mechanical',
    'Data Engineering'
  ];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private notificationService: NotificationService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.studentForm = this.fb.group({
      studentName: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/.*\S.*/)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      course: ['', [Validators.required]],
      department: ['', [Validators.required]],
      yearOfStudy: [1, [Validators.required, Validators.min(1), Validators.max(6)]],
      gender: ['Male', [Validators.required]],
      status: ['Active', [Validators.required]]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam !== null) {
      const parsedId = Number(idParam);
      if (!Number.isInteger(parsedId) || parsedId <= 0) {
        this.notificationService.showError('Invalid student ID.');
        this.router.navigate(['/students']);
        return;
      }
      this.isEditMode = true;
      this.studentId = parsedId;
      this.loadStudent(parsedId);
    }
  }

  loadStudent(id: number): void {
    this.isLoading.set(true);
    this.studentService.getStudentById(id).subscribe({
      next: student => {
        this.studentForm.patchValue({
          studentName: student.studentName,
          email: student.email,
          phoneNumber: student.phoneNumber,
          course: student.course,
          department: student.department,
          yearOfStudy: student.yearOfStudy,
          gender: student.gender,
          status: student.status
        });
        this.isLoading.set(false);
      },
      error: err => {
        this.notificationService.showError(err.message);
        this.isLoading.set(false);
        this.router.navigate(['/students']);
      }
    });
  }

  onSubmit(): void {
    this.errorMessage.set('');

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      this.errorMessage.set('Please fix the highlighted validation errors.');
      return;
    }

    const raw = this.studentForm.getRawValue();
    const payload: StudentRequest = {
      studentName: String(raw.studentName).trim(),
      email: String(raw.email).trim(),
      phoneNumber: String(raw.phoneNumber).trim(),
      course: String(raw.course).trim(),
      department: String(raw.department).trim(),
      yearOfStudy: Number(raw.yearOfStudy),
      gender: raw.gender,
      status: raw.status
    };

    this.isSubmitting.set(true);

    if (this.isEditMode && this.studentId !== null) {
      this.studentService.updateStudent(this.studentId, payload).subscribe({
        next: updated => {
          this.isSubmitting.set(false);
          this.notificationService.showSuccess(
            `Student "${updated.studentName}" updated successfully.`
          );
          this.router.navigate(['/students']);
        },
        error: err => {
          this.isSubmitting.set(false);
          this.errorMessage.set(err.message);
        }
      });
    } else {
      this.studentService.createStudent(payload).subscribe({
        next: created => {
          this.isSubmitting.set(false);
          this.notificationService.showSuccess(
            `Student "${created.studentName}" added successfully.`
          );
          this.router.navigate(['/students']);
        },
        error: err => {
          this.isSubmitting.set(false);
          this.errorMessage.set(err.message);
        }
      });
    }
  }

  hasError(controlName: string): boolean {
    const control = this.studentForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  cancel(): void {
    this.router.navigate(['/students']);
  }
}
