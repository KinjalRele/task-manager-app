# Quick Start Guide

## 🚀 Run with H2 (Recommended for Demo - No Setup!)

Works immediately, no database installation needed:

```bash
cd backend
./mvnw spring-boot:run
```

API: `http://localhost:8080`  
H2 Console: `http://localhost:8080/h2-console`

---

## 🔧 Run with MySQL (Production-Ready)

### Step 1: Install MySQL
```bash
brew install mysql@8.0
brew services start mysql@8.0
```

### Step 2: Create Database
```bash
mysql -u root
CREATE DATABASE taskmanager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### Step 3: Run Backend with MySQL Profile
```bash
cd backend
./mvnw spring-boot:run -Dspring.profiles.active=mysql
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

Open: `http://localhost:4200`

---

## Architecture Profiles

| Database | Command | Use Case |
|----------|---------|----------|
| **H2** (Default) | `./mvnw spring-boot:run` | Development, demos, testing |
| **MySQL** | `./mvnw spring-boot:run -Dspring.profiles.active=mysql` | Production, persistent data |

---

## API Endpoints

All endpoints available at `http://localhost:8080/api/`:

- `GET /tasks` - List all tasks
- `GET /tasks/{id}` - Get specific task
- `POST /tasks` - Create task
- `PUT /tasks/{id}` - Update task
- `DELETE /tasks/{id}` - Delete task
- `GET /tasks/status/{status}` - Filter by status
- `GET /tasks/stats/summary` - Get statistics

---

## 🎯 Portfolio Demo Talking Points

✅ **H2 Profile**: "Zero-setup demo environment for rapid testing"  
✅ **MySQL Profile**: "Production-ready persistent database configuration"  
✅ **Profile-Based Config**: "Demonstrates Spring's sophisticated configuration management"  
✅ **Clean Architecture**: Shows layered design (Controller → Service → Repository)  
✅ **REST Best Practices**: Proper HTTP methods, pagination, filtering

---

Good luck! 🚀
