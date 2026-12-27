# Full Stack Student Management System

A complete Full Stack **Student Management System** integrating an **Angular** frontend, a **Spring Boot 3.x** REST API backend, **Spring Data JPA / Hibernate**, and a **MySQL 8.x** database.

---

## Architecture

```text
Angular Frontend (http://localhost:4200)
        │  HttpClient (REST / JSON)
        ▼
Spring Boot Backend (http://localhost:8080/api/students)
        │  Spring Data JPA / Hibernate
        ▼
MySQL 8.x Database (student_management)
```

---

## Features

- **Dashboard**: Summary cards for Total Students, Active Students, Inactive Students, Courses/Departments count, and Recent Students table.
- **Student List**: Search by student name, email, or ID; filter by course and status; pagination; edit and delete actions with confirmation; empty-state handling.
- **Add & Edit Student**: Angular Reactive Forms with required field validation, email validation, 10-digit phone number validation, year of study range (`1–6`), and duplicate email / API error handling.
- **Student Details**: Dedicated view showing full student details and navigation back to the student list.
- **RESTful Backend**: Full CRUD endpoints, Bean Validation (`@Valid`), global exception handling (`@RestControllerAdvice`), and CORS configuration for Angular.

---

## Technologies Used

### Frontend
- **Angular** (`^22.3.0`) with Standalone Components & Signals
- **TypeScript**, **HTML5**, **CSS3**
- **Angular Router** (`@angular/router`)
- **Reactive Forms** (`@angular/forms`)
- **HttpClient** (`@angular/common/http`)
- **Vitest** (`^5.0.0`)

### Backend
- **Java 21**
- **Spring Boot 3.4.5** (`spring-boot-starter-web`, `spring-boot-starter-data-jpa`, `spring-boot-starter-validation`)
- **Hibernate** & **MySQL Connector/J**
- **Maven**
- **JUnit 5** & **Mockito**

### Database
- **MySQL 8.x** (`student_management`)

---

## Folder Structure

```text
student-management-fullstack/
├── .env.example
├── .gitignore
├── README.md
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/com/studentmanagement/
│       │   │   ├── StudentManagementApplication.java
│       │   │   ├── config/CorsConfig.java
│       │   │   ├── controller/StudentController.java
│       │   │   ├── dto/
│       │   │   │   ├── ErrorResponse.java
│       │   │   │   ├── StudentRequestDto.java
│       │   │   │   └── StudentResponseDto.java
│       │   │   ├── entity/Student.java
│       │   │   ├── exception/
│       │   │   │   ├── DuplicateEmailException.java
│       │   │   │   ├── GlobalExceptionHandler.java
│       │   │   │   └── ResourceNotFoundException.java
│       │   │   ├── repository/StudentRepository.java
│       │   │   └── service/
│       │   │       ├── StudentService.java
│       │   │       └── impl/StudentServiceImpl.java
│       │   └── resources/application.properties
│       └── test/java/com/studentmanagement/
│           ├── controller/StudentControllerTest.java
│           └── service/StudentServiceTest.java
└── frontend/
    ├── angular.json
    ├── package.json
    └── src/
        ├── environments/environment.ts
        └── app/
            ├── app.config.ts
            ├── app.routes.ts
            ├── app.ts / app.html / app.css
            ├── models/student.model.ts
            ├── services/
            │   ├── notification.service.ts
            │   └── student.service.ts
            └── components/
                ├── dashboard/
                ├── student-details/
                ├── student-form/
                └── student-list/
```

---

## Database Setup & MySQL Configuration

1. Ensure **MySQL 8.x** is running on `localhost:3306`.
2. Optionally create the database manually (Hibernate + `createDatabaseIfNotExist=true` in `application.properties` will also create it automatically):
   ```sql
   CREATE DATABASE IF NOT EXISTS student_management;
   ```
3. Set your MySQL credentials as environment variables (see `.env.example` — **never hardcode or commit passwords**):
   ```powershell
   $env:DB_USERNAME="root"
   $env:DB_PASSWORD="your_mysql_password"
   ```

---

## Running the Application

### 1. Start the Backend (Spring Boot)
```powershell
cd C:\Users\HP\student-management-fullstack\backend
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
mvn spring-boot:run
```
Backend runs at `http://localhost:8080`.

### 2. Start the Frontend (Angular)
```powershell
cd C:\Users\HP\student-management-fullstack\frontend
npm install
ng serve -o
```
Frontend runs at `http://localhost:4200`.

---

## REST API Endpoints

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/students` | Retrieve all students | `200 OK` |
| `GET` | `/api/students/{id}` | Retrieve student by ID | `200 OK`, `404 Not Found` |
| `POST` | `/api/students` | Create a new student | `201 Created`, `400 Bad Request`, `409 Conflict` |
| `PUT` | `/api/students/{id}` | Update an existing student | `200 OK`, `400 Bad Request`, `404 Not Found`, `409 Conflict` |
| `DELETE` | `/api/students/{id}` | Delete a student by ID | `200 OK`, `404 Not Found` |

---

## Testing Instructions

### Backend Tests (JUnit 5 + MockMvc)
```powershell
cd C:\Users\HP\student-management-fullstack\backend
mvn clean test
```

### Frontend Tests (Vitest) & Production Build
```powershell
cd C:\Users\HP\student-management-fullstack\frontend
npm test -- --watch=false
npm run build
```

---

## Troubleshooting

- **Cannot connect to backend (`status 0`)**: Ensure Spring Boot is running on `http://localhost:8080` and `DB_USERNAME`/`DB_PASSWORD` are set.
- **MySQL Access Denied**: Verify `DB_USERNAME` and `DB_PASSWORD` match your local MySQL 8.x user credentials.
- **Port already in use**: Stop any existing process on port `8080` (backend) or `4200` (frontend) before restarting.
