# Task Manager - Full Stack Application

A modern, professional full-stack web application demonstrating clean architecture, RESTful API design, and modern web technologies. Built with **Spring Boot** backend and **Angular** frontend with a beautiful, responsive UI.

![Java](https://img.shields.io/badge/Java-17-orange?style=flat-square)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.1.5-green?style=flat-square)
![Angular](https://img.shields.io/badge/Angular-16-red?style=flat-square)


![App Screenshot](assets/TaskManagerUI.png)

## 🎯 Features

- ✅ **Full CRUD Operations** - Create, read, update, delete tasks with real-time updates
- ✅ **Task Management** - Add new tasks with title, description, and status
- ✅ **Status Filtering** - Filter tasks by Pending, In Progress, Completed, or Archived
- ✅ **Pagination** - Efficiently browse large task lists with pagination
- ✅ **Professional UI** - Beautiful gradient design with smooth animations
- ✅ **Form Validation** - Client-side and server-side validation
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Clean Architecture** - Separation of concerns with layered design

## 🚀 Quick Start

### Fastest Way (H2 In-Memory Database - Zero Setup!)

```bash
cd task-manager-app
./start.sh
```

Then open your browser to: **http://localhost:4200**

This automatically starts:
- 🔌 Backend API on `http://localhost:8080`
- 🎨 Frontend on `http://localhost:4200`

### Manual Start (Two Terminals)

**Terminal 1 - Backend:**
```bash
cd backend
mvn clean spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm start
```

## 📋 Architecture

```
task-manager-app/
├── backend/                           # Spring Boot REST API
│   ├── src/main/java/com/taskmanager/
│   │   ├── TaskManagerApplication.java    # Main app entry
│   │   ├── controller/                    # REST endpoints
│   │   │   └── TaskController.java
│   │   ├── service/                       # Business logic
│   │   │   └── TaskService.java
│   │   ├── repository/                    # Data access
│   │   │   └── TaskRepository.java
│   │   ├── entity/                        # JPA entities
│   │   │   └── Task.java
│   │   └── dto/                           # Data Transfer Objects
│   │       └── TaskDTO.java
│   ├── src/main/resources/
│   │   └── application.properties         # DB config (H2 or MySQL)
│   ├── src/test/java/                     # Unit tests
│   └── pom.xml                            # Maven dependencies
│
├── frontend/                          # Angular SPA
│   ├── src/app/
│   │   ├── app.component.ts               # Root component
│   │   ├── components/
│   │   │   ├── task-form.component.ts     # Create task form
│   │   │   ├── task-list.component.ts     # Task list display
│   │   │   └── update-task-form.component.ts # Update task form
│   │   ├── services/
│   │   │   └── task.service.ts            # API communication
│   │   └── models/
│   │       └── task.model.ts              # TypeScript interfaces
│   ├── src/index.html                     # HTML entry point
│   ├── src/styles.scss                    # Global styles
│   ├── angular.json                       # Angular CLI config
│   ├── tsconfig.json                      # TypeScript config
│   └── package.json                       # npm dependencies
│
├── docker-compose.yml                 # Docker configuration
├── .gitignore                         # Git ignore patterns
├── README.md                          # This file
└── QUICK_START.md                     # Quick reference
```

## 🛠 Tech Stack

- Java 17
- Spring Boot 3.1.5
- Spring Data JPA
- H2 Database (in-memory)
- MySQL (optional)
- Maven
- Angular 16
- TypeScript 5.1
- RxJS 7.8
- Node.js 18+

## 📡 API Endpoints

All endpoints use REST conventions and return JSON.

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/api/tasks` | Get all tasks (paginated) |
| **GET** | `/api/tasks/{id}` | Get specific task |
| **GET** | `/api/tasks/status/{status}` | Filter by status |
| **GET** | `/api/tasks/stats/summary` | Get statistics |
| **POST** | `/api/tasks` | Create new task |
| **PUT** | `/api/tasks/{id}` | Update task |
| **DELETE** | `/api/tasks/{id}` | Delete task |


## 🎨 UI Features

- **Purple Gradient Background** - Modern, professional appearance
- **Color-Coded Task Status**:
  - 📋 **Pending**: Yellow/Orange
  - 🔄 **In Progress**: Blue
  - ✅ **Completed**: Green
  - 📦 **Archived**: Gray
- **Smooth Animations** - Hover effects and transitions
- **Responsive Forms** - Accessible input fields with validation
- **Success/Error Messages** - Clear user feedback

## 🧪 Testing

### Backend Unit Tests
```bash
cd backend
mvn test
```

## 🌳 Environment Configuration

### Using H2 (Default - Development)
```bash
cd backend
mvn spring-boot:run  # Uses H2 automatically
```

### Using MySQL (Production)
1. Create database:
   ```sql
   CREATE DATABASE taskmanager CHARACTER SET utf8mb4;
   ```

2. Update `application.properties`:
   ```properties
   spring.profiles.active=mysql
   spring.datasource.url=jdbc:mysql://localhost:3306/taskmanager
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```

3. Run with MySQL profile:
   ```bash
   mvn spring-boot:run -Dspring.profiles.active=mysql
   ```

## 📚 Learning Outcomes

This project demonstrates:

1. **Full-Stack Development** - Backend API + Frontend SPA
2. **REST API Design** - Proper HTTP methods and status codes
3. **Spring Boot** - Configuration, dependency injection, auto-wiring
4. **Angular** - Standalone components, services, reactive forms
5. **Database Design** - JPA entities, relationships
6. **Pagination** - Efficient data retrieval
7. **Form Validation** - Client and server-side
8. **Error Handling** - User-friendly error messages
9. **Responsive Design** - Mobile-first approach
10. **Git Workflow** - Commits with clear messages

## 🐳 Docker Support

Deploy with Docker:

```bash
docker-compose up --build
```

This creates:
- MySQL database container
- Spring Boot backend container
- Angular frontend container

## 📖 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Quick reference guide
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup instructions
- Backend: See `/backend/src/main/java/com/taskmanager/` for JavaDoc
- Frontend: See `/frontend/src/app/` for TypeScript documentation

## 🚀 Future Enhancements

Potential features to add:
- [ ] User authentication (JWT)
- [ ] Task categories/tags
- [ ] Due dates and reminders
- [ ] Task priority levels
- [ ] Search functionality
- [ ] Drag-and-drop reordering
- [ ] Export to CSV/PDF
- [ ] Dark mode theme