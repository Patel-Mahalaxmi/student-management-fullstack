package com.studentmanagement.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.studentmanagement.dto.StudentRequestDto;
import com.studentmanagement.dto.StudentResponseDto;
import com.studentmanagement.exception.DuplicateEmailException;
import com.studentmanagement.exception.ResourceNotFoundException;
import com.studentmanagement.service.StudentService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(StudentController.class)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private StudentService studentService;

    @Test
    void getAllStudentsReturns200() throws Exception {
        StudentResponseDto dto = new StudentResponseDto(
                1L, "Divya Meesala", "divya@example.com", "9876543210",
                "Java Full Stack", "CSE", 3, "Female", "Active"
        );
        when(studentService.getAllStudents()).thenReturn(List.of(dto));

        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].studentName").value("Divya Meesala"))
                .andExpect(jsonPath("$[0].status").value("Active"));
    }

    @Test
    void getStudentByIdReturns404WhenMissing() throws Exception {
        when(studentService.getStudentById(99L))
                .thenThrow(new ResourceNotFoundException("Student not found with ID: 99"));

        mockMvc.perform(get("/api/students/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Student not found with ID: 99"));
    }

    @Test
    void createStudentReturns201WhenValid() throws Exception {
        StudentRequestDto request = new StudentRequestDto(
                "Rahul Sharma", "rahul@example.com", "9876543210",
                "Spring Boot", "CSE", 2, "Male", "Active"
        );
        StudentResponseDto response = new StudentResponseDto(
                1L, "Rahul Sharma", "rahul@example.com", "9876543210",
                "Spring Boot", "CSE", 2, "Male", "Active"
        );
        when(studentService.createStudent(any(StudentRequestDto.class))).thenReturn(response);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").value(1))
                .andExpect(jsonPath("$.studentName").value("Rahul Sharma"));
    }

    @Test
    void createStudentReturns400OnValidationError() throws Exception {
        StudentRequestDto invalid = new StudentRequestDto(
                "", "bad-email", "123", "", "", 0, "Invalid", "Unknown"
        );

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.studentName").exists())
                .andExpect(jsonPath("$.validationErrors.email").exists())
                .andExpect(jsonPath("$.validationErrors.phoneNumber").exists());
    }

    @Test
    void createStudentReturns409OnDuplicateEmail() throws Exception {
        StudentRequestDto request = new StudentRequestDto(
                "Rahul Sharma", "rahul@example.com", "9876543210",
                "Spring Boot", "CSE", 2, "Male", "Active"
        );
        when(studentService.createStudent(any(StudentRequestDto.class)))
                .thenThrow(new DuplicateEmailException("A student with email 'rahul@example.com' already exists."));

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message").value("A student with email 'rahul@example.com' already exists."));
    }

    @Test
    void updateStudentReturns200() throws Exception {
        StudentRequestDto request = new StudentRequestDto(
                "Rahul S", "rahul@example.com", "9876543210",
                "Angular", "IT", 3, "Male", "Inactive"
        );
        StudentResponseDto response = new StudentResponseDto(
                1L, "Rahul S", "rahul@example.com", "9876543210",
                "Angular", "IT", 3, "Male", "Inactive"
        );
        when(studentService.updateStudent(eq(1L), any(StudentRequestDto.class))).thenReturn(response);

        mockMvc.perform(put("/api/students/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Inactive"));
    }

    @Test
    void deleteStudentReturns200() throws Exception {
        doNothing().when(studentService).deleteStudent(1L);

        mockMvc.perform(delete("/api/students/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Student deleted successfully with ID: 1"));
    }
}
