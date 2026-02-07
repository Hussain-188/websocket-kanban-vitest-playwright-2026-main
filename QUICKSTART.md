# 🚀 Quick Start Guide

## ⚡ Get Running in 3 Steps

### Step 1: Install Dependencies

Open PowerShell and run:

```powershell
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2: Start Backend Server

In a **new terminal window**:

```powershell
cd backend
npm run dev
```

You should see:

```
Server running on port 5000
```

### Step 3: Start Frontend

In **another terminal window**:

```powershell
cd frontend
npm run dev
```

You should see:

```
VITE v6.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### 🎉 Done!

Open your browser to: **http://localhost:5173**

---

## 🧪 Running Tests

### Unit Tests

```powershell
cd frontend
npm test
```

### E2E Tests (Playwright)

**Important:** Make sure both servers are running first!

```powershell
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev

# Terminal 3: Run tests
cd frontend
npm run test:e2e
```

---

## 🎯 What to Try

1. **Create a Task**
   - Click "+ Add Task"
   - Fill in title and description
   - Select priority and category
   - Upload an image or PDF
   - Click "Create Task"

2. **Drag & Drop**
   - Drag a task from "To Do" to "In Progress"
   - Watch it update in real-time!

3. **Edit a Task**
   - Click "Edit" on any task
   - Change the title, priority, or category
   - Click "Update Task"

4. **Multi-Tab Sync**
   - Open the app in two browser tabs
   - Create a task in one tab
   - Watch it appear in the other tab instantly!

5. **Check the Chart**
   - Create tasks in different columns
   - Watch the progress chart update automatically

---

## 📂 Project Structure

```
websocket-kanban-vitest-playwright-2026-main/
├── backend/
│   ├── server.js          ← Socket.IO server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    ← React components
│   │   ├── hooks/         ← useWebSocket hook
│   │   ├── tests/         ← All tests
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── README.md
├── README_IMPLEMENTATION.md  ← Full docs
└── COMPONENT_GUIDE.md        ← Component details
```

---

## 🐛 Troubleshooting

### Backend won't start

- Check if port 5000 is in use
- Try: `netstat -ano | findstr :5000`
- Kill the process or change port in `server.js`

### Frontend won't start

- Check if port 5173 is in use
- Vite will auto-increment to 5174 if needed

### Tasks not syncing

- Make sure backend is running
- Check browser console for WebSocket errors
- Look for 🟢 Connected indicator in the UI

### Tests fail

- Clear cache: `npx vitest --clearCache`
- Ensure both servers are running for E2E tests
- Check Node.js version (requires v16+)

---

## 📚 Documentation

- **README_IMPLEMENTATION.md** - Full feature list, tech stack, deployment
- **COMPONENT_GUIDE.md** - Component architecture, customization, performance

---

## 🎨 Features at a Glance

✅ Real-time WebSocket sync  
✅ Drag & drop tasks between columns  
✅ Create, edit, delete tasks  
✅ Upload images and PDFs  
✅ Priority and category dropdowns  
✅ Progress chart with Recharts  
✅ Connection status indicator  
✅ Responsive design  
✅ Comprehensive tests (Unit, Integration, E2E)  
✅ Beautiful gradient UI

---

**Enjoy building! 🚀**
