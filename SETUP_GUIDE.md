# Setup Guide

## Quick Start Options

### Option 1: Local Setup (Recommended for Development)

#### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- MySQL 8.0 or higher
- Maven 3.8+

#### Step 1: Clone and Navigate
```bash
cd /path/to/task-manager-app
```

#### Step 2: Set Up MySQL Database
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE taskmanager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

#### Step 3: Start Backend
```bash
cd backend

# Install dependencies
mvn clean install

# Run application
mvn spring-boot:run
```
Backend will start on `http://localhost:8080`

#### Step 4: Start Frontend (in a new terminal)
```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm start
```
Frontend will start on `http://localhost:4200`

#### Step 5: Verify Everything Works
1. Open `http://localhost:4200` in your browser
2. The Angular app should load
3. Try creating a new task

---

### Option 2: Docker Setup (Recommended for Production)

#### Prerequisites
- Docker
- Docker Compose

#### Quick Start
```bash
docker-compose up --build
```

This will:
1. Create and start MySQL container (port 3306)
2. Build and start backend (port 8080)
3. Build and start frontend (port 4200)

Access the application at `http://localhost:4200`

To stop:
```bash
docker-compose down
```

---

## Configuration

### Backend Configuration
Edit `backend/src/main/resources/application.properties`:

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/taskmanager
spring.datasource.username=root
spring.datasource.password=root

# Server
server.port=8080
```

### Frontend Configuration
Angular environment files can be created in `frontend/src/environments/`:

```typescript
// environment.ts
export const environment = {
  apiUrl: 'http://localhost:8080/api',
  production: false
};
```

---

## Troubleshooting

### Backend Issues

**Port 8080 already in use**
```bash
# macOS/Linux
lsof -i :8080
kill -9 <PID>

# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

**MySQL Connection Error**
```bash
# Check MySQL is running
mysql -u root -p -e "SELECT 1"

# Verify credentials in application.properties
```

**Build Failure**
```bash
mvn clean install -DskipTests
```

### Frontend Issues

**Port 4200 already in use**
```bash
ng serve --port 4300
```

**Module not found**
```bash
npm install
rm -rf node_modules package-lock.json
npm install
```

---

## Database Setup Details

The application uses **JPA with Hibernate** for ORM. On first run:

1. Hibernate will auto-create tables (set in `spring.jpa.hibernate.ddl-auto=update`)
2. The `tasks` table will be created automatically
3. No manual schema setup needed

To inspect database:
```bash
mysql -u root -p taskmanager
SHOW TABLES;
DESC tasks;
```

---

## Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

---

## Development Tips

### Hot Reload
- **Backend**: Spring Boot DevTools handles auto-reload (mvn spring-boot:run)
- **Frontend**: Angular CLI auto-compiles on file changes

### API Testing
Use tools like:
- [Postman](https://www.postman.com/)
- [Insomnia](https://insomnia.rest/)
- [REST Client VS Code Extension](https://marketplace.visualstudio.com/items?itemName=humao.rest-client)

Example request:
```http
POST http://localhost:8080/api/tasks
Content-Type: application/json

{
  "title": "Learn Spring Boot",
  "description": "Complete the Spring Boot tutorial",
  "status": "PENDING"
}
```

---

## Project Structure Quick Reference

```
task-manager-app/
├── backend/              # Spring Boot API
│   ├── src/
│   │   ├── main/java/    # Java source code
│   │   └── resources/    # application.properties
│   └── pom.xml           # Maven configuration
├── frontend/             # Angular SPA
│   ├── src/
│   │   └── app/          # Angular source code
│   └── package.json      # npm configuration
├── docker-compose.yml    # Docker configuration
└── README.md             # Project documentation
```

---

## Next Steps

1. **Add Authentication**: Implement JWT-based security
2. **Add Unit Tests**: Increase code coverage
3. **Add Integration Tests**: Test API endpoints
4. **Add Logging**: Implement structured logging
5. **Add Caching**: Use Redis for performance
6. **Add Search**: Implement Elasticsearch
7. **Add Notifications**: Add email/WebSocket support

---

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review application logs
3. Ensure all prerequisites are installed
4. Verify database connectivity

---

Good luck with your full-stack development! 🚀
