# 🚀 START HERE

## Easiest Way: Run the Start Script

```bash
cd /Users/kinjalrele/Documents/github/task-manager-app
./start.sh
```

This will automatically:
- ✅ Start the Spring Boot backend (port 8080)
- ✅ Start the Angular frontend (port 4200)
- ✅ Use H2 in-memory database (zero setup)

Then open your browser: **http://localhost:4200**

---

## Manual Start (If Script Doesn't Work)

### Terminal 1: Start Backend
```bash
cd backend
mvn clean spring-boot:run
```

Wait 10 seconds for it to start...

### Terminal 2: Start Frontend
```bash
cd frontend
npm install  # Only needed first time
npm start
```

---

## 🎯 What to Expect

1. **Backend** starts on `http://localhost:8080`
2. **Frontend** starts on `http://localhost:4200`
3. Open browser to `http://localhost:4200`
4. You should see the Task Manager app!

---

## Troubleshooting

**Port already in use?**
Kill the process manually or use a different port.

**Maven not found?**
```bash
brew install maven
```

**Node not installed?**
```bash
brew install node
```

---

Good luck! 🚀
