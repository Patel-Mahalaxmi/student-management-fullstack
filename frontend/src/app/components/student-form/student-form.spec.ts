import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { StudentFormComponent } from './student-form';

describe('StudentFormComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentFormComponent],
      providers: [provideRouter([]), provideHttpClient()]
    }).compileComponents();
  });

  it('should validate required fields and 10-digit phone pattern', () => {
    const fixture = TestBed.createComponent(StudentFormComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.studentForm.invalid).toBe(true);

    component.studentForm.patchValue({
      studentName: 'Divya Meesala',
      email: 'divya@example.com',
      phoneNumber: '12345',
      course: 'Angular',
      department: 'Computer Science',
      yearOfStudy: 3,
      gender: 'Female',
      status: 'Active'
    });
    expect(component.studentForm.get('phoneNumber')?.invalid).toBe(true);

    component.studentForm.patchValue({ phoneNumber: '9876543210' });
    expect(component.studentForm.valid).toBe(true);
  });
});
