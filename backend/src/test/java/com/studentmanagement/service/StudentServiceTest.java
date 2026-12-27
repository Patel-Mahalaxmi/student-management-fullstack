package com.studentmanagement.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.studentmanagement.dto.StudentRequestDto;
import com.studentmanagement.dto.StudentResponseDto;
import com.studentmanagement.entity.Student;
import com.studentmanagement.exception.DuplicateEmailException;
import com.studentmanagement.exception.ResourceNotFoundException;
import com.studentmanagement.repository.StudentRepository;
import com.studentmanagement.service.impl.StudentServiceImpl;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Sort;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentServiceImpl studentService;

    @Test
    void getAllStudentsReturnsMappedDtos() {
        Student student = new Student(
                1L, "Divya Meesala", "divya@example.com", "9876543210",
                "Java Full Stack", "CSE", 3, "Female", "Active"
        );
        when(studentRepository.findAll(any(Sort.class))).thenReturn(List.of(student));

        List<StudentResponseDto> result = studentService.getAllStudents();

        assertEquals(1, result.size());
        assertEquals("Divya Meesala", result.get(0).getStudentName());
        assertEquals("Active", result.get(0).getStatus());
    }

    @Test
    void getStudentByIdThrowsWhenNotFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> studentService.getStudentById(99L));
    }

    @Test
    void createStudentSavesAndReturnsDto() {
        StudentRequestDto request = new StudentRequestDto(
                "Anjali", "ANJALI@example.com", "9876543210",
                "Angular", "IT", 2, "Female", "Active"
        );
        when(studentRepository.existsByEmailIgnoreCase("anjali@example.com")).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenAnswer(inv -> {
            Student saved = inv.getArgument(0);
            saved.setStudentId(1L);
            return saved;
        });

        StudentResponseDto created = studentService.createStudent(request);

        assertEquals(1L, created.getStudentId());
        assertEquals("anjali@example.com", created.getEmail());
        verify(studentRepository).save(any(Student.class));
    }

    @Test
    void createStudentThrowsOnDuplicateEmail() {
        StudentRequestDto request = new StudentRequestDto(
                "Anjali", "anjali@example.com", "9876543210",
                "Angular", "IT", 2, "Female", "Active"
        );
        when(studentRepository.existsByEmailIgnoreCase("anjali@example.com")).thenReturn(true);

        assertThrows(DuplicateEmailException.class, () -> studentService.createStudent(request));
    }

    @Test
    void updateStudentUpdatesExistingRecord() {
        Student existing = new Student(
                1L, "Anjali", "anjali@example.com", "9876543210",
                "Angular", "IT", 2, "Female", "Active"
        );
        StudentRequestDto request = new StudentRequestDto(
                "Anjali Rao", "anjali.rao@example.com", "9988776655",
                "Spring Boot", "CSE", 3, "Female", "Inactive"
        );

        when(studentRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(studentRepository.existsByEmailIgnoreCaseAndStudentIdNot("anjali.rao@example.com", 1L))
                .thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenAnswer(inv -> inv.getArgument(0));

        StudentResponseDto updated = studentService.updateStudent(1L, request);

        assertEquals("Anjali Rao", updated.getStudentName());
        assertEquals("Inactive", updated.getStatus());
        assertEquals("Spring Boot", updated.getCourse());
    }

    @Test
    void deleteStudentDeletesExistingRecord() {
        Student existing = new Student(
                1L, "Anjali", "anjali@example.com", "9876543210",
                "Angular", "IT", 2, "Female", "Active"
        );
        when(studentRepository.findById(1L)).thenReturn(Optional.of(existing));

        studentService.deleteStudent(1L);

        verify(studentRepository).delete(existing);
    }
}
