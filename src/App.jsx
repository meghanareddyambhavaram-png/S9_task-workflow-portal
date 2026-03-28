import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { TaskProvider, TaskContext } from "./context/TaskContext";
import { useContext } from "react";

import Dashboard from "./pages/Dashboard";
import TaskBoard from "./pages/TaskBoard";
import CreateTask from "./pages/CreateTask";
import Login from "./pages/Login";

function ProtectedRoute({ children }) {
  const { isLoggedIn } = useContext(TaskContext);
  return isLoggedIn ? children : <Navigate to="/login" />;
}

function MainApp() {
  const { theme, toggleTheme, isLoggedIn, logout } = useContext(TaskContext);

  return (
    <div className={theme}>
  <div className="container"></div>
      <div className="navbar">
        <h2>Task Portal</h2>

        <div className="nav-links">
          {isLoggedIn && <Link to="/">Dashboard</Link>}
          {isLoggedIn && <Link to="/tasks">Board</Link>}
          {isLoggedIn && <Link to="/create">+ Add Task</Link>}

          {!isLoggedIn ? (
            <Link to="/login">Login</Link>
          ) : (
            <button onClick={logout}>Logout</button>
          )}

          <button onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <TaskBoard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <CreateTask />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <MainApp />
      </BrowserRouter>
    </TaskProvider>
  );
}