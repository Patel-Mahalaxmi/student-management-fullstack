import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { StudentService } from './student.service';
import { Student } from '../models/student.model';

describe('StudentService', () => {
  let service: StudentService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(StudentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch all students via GET', () => {
    const mockStudents: Student[] = [
      {
        studentId: 1,
        studentName: 'Divya Meesala',
        email: 'divya@example.com',
        phoneNumber: '9876543210',
        course: 'Java Full Stack',
        department: 'Computer Science',
        yearOfStudy: 3,
        gender: 'Female',
        status: 'Active'
      }
    ];

    service.getAllStudents().subscribe(students => {
      expect(students.length).toBe(1);
      expect(students[0].studentName).toBe('Divya Meesala');
    });

    const req = httpMock.expectOne('http://localhost:8080/api/students');
    expect(req.request.method).toBe('GET');
    req.flush(mockStudents);
  });

  it('should create a student via POST', () => {
    const payload = {
      studentName: 'Rahul',
      email: 'rahul@example.com',
      phoneNumber: '9876543210',
      course: 'Angular',
      department: 'IT',
      yearOfStudy: 2,
      gender: 'Male',
      status: 'Active'
    };

    service.createStudent(payload).subscribe(created => {
      expect(created.studentId).toBe(2);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/students');
    expect(req.request.method).toBe('POST');
    req.flush({ ...payload, studentId: 2 });
  });
});
