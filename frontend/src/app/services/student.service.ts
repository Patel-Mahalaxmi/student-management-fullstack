import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { Student, StudentRequest } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllStudents(): Observable<Student[]> {
    return this.http
      .get<Student[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  getStudentById(id: number): Observable<Student> {
    return this.http
      .get<Student>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  createStudent(student: StudentRequest): Observable<Student> {
    return this.http
      .post<Student>(this.apiUrl, student)
      .pipe(catchError(this.handleError));
  }

  updateStudent(id: number, student: StudentRequest): Observable<Student> {
    return this.http
      .put<Student>(`${this.apiUrl}/${id}`, student)
      .pipe(catchError(this.handleError));
  }

  deleteStudent(id: number): Observable<{ message: string }> {
    return this.http
      .delete<{ message: string }>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'An unexpected error occurred while communicating with the server.';

    if (error.status === 0) {
      message = 'Cannot connect to the backend server. Ensure Spring Boot is running on http://localhost:8080.';
    } else if (error.error) {
      if (typeof error.error === 'string') {
        message = error.error;
      } else if (error.error.validationErrors) {
        const firstError = Object.values(error.error.validationErrors)[0];
        message = String(firstError || error.error.message || message);
      } else if (error.error.message) {
        message = error.error.message;
      }
    }

    return throwError(() => new Error(message));
  }
}
