package com.studentmanagement.service.impl;

import com.studentmanagement.dto.StudentRequestDto;
import com.studentmanagement.dto.StudentResponseDto;
import com.studentmanagement.entity.Student;
import com.studentmanagement.exception.DuplicateEmailException;
import com.studentmanagement.exception.ResourceNotFoundException;
import com.studentmanagement.repository.StudentRepository;
import com.studentmanagement.service.StudentService;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<StudentResponseDto> getAllStudents() {
        return studentRepository.findAll(Sort.by(Sort.Direction.ASC, "studentId"))
                .stream()
                .map(StudentResponseDto::fromEntity)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public StudentResponseDto getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
        return StudentResponseDto.fromEntity(student);
    }

    @Override
    public StudentResponseDto createStudent(StudentRequestDto request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateEmailException(
                    "A student with email '" + normalizedEmail + "' already exists."
            );
        }

        Student student = new Student();
        applyRequest(student, request, normalizedEmail);

        Student saved = studentRepository.save(student);
        return StudentResponseDto.fromEntity(saved);
    }

    @Override
    public StudentResponseDto updateStudent(Long id, StudentRequestDto request) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));

        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCaseAndStudentIdNot(normalizedEmail, id)) {
            throw new DuplicateEmailException(
                    "A student with email '" + normalizedEmail + "' already exists."
            );
        }

        applyRequest(existing, request, normalizedEmail);

        Student updated = studentRepository.save(existing);
        return StudentResponseDto.fromEntity(updated);
    }

    @Override
    public void deleteStudent(Long id) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
        studentRepository.delete(existing);
    }

    private void applyRequest(Student target, StudentRequestDto request, String normalizedEmail) {
        target.setStudentName(request.getStudentName().trim());
        target.setEmail(normalizedEmail);
        target.setPhoneNumber(request.getPhoneNumber().trim());
        target.setCourse(request.getCourse().trim());
        target.setDepartment(request.getDepartment().trim());
        target.setYearOfStudy(request.getYearOfStudy());
        target.setGender(request.getGender().trim());
        target.setStatus(request.getStatus().trim());
    }
}
