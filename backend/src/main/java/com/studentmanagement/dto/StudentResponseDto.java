package com.studentmanagement.dto;

import com.studentmanagement.entity.Student;

public class StudentResponseDto {

    private Long studentId;
    private String studentName;
    private String email;
    private String phoneNumber;
    private String course;
    private String department;
    private Integer yearOfStudy;
    private String gender;
    private String status;

    public StudentResponseDto() {
    }

    public StudentResponseDto(Long studentId, String studentName, String email, String phoneNumber,
                              String course, String department, Integer yearOfStudy,
                              String gender, String status) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.course = course;
        this.department = department;
        this.yearOfStudy = yearOfStudy;
        this.gender = gender;
        this.status = status;
    }

    public static StudentResponseDto fromEntity(Student student) {
        return new StudentResponseDto(
                student.getStudentId(),
                student.getStudentName(),
                student.getEmail(),
                student.getPhoneNumber(),
                student.getCourse(),
                student.getDepartment(),
                student.getYearOfStudy(),
                student.getGender(),
                student.getStatus()
        );
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public Integer getYearOfStudy() {
        return yearOfStudy;
    }

    public void setYearOfStudy(Integer yearOfStudy) {
        this.yearOfStudy = yearOfStudy;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
