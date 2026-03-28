import { createContext, useState, useEffect } from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);


  const [isLoggedIn, setIsLoggedIn] = useState(false);


  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const toggleTheme = () => {
    const t = theme === "light" ? "dark" : "light";
    setTheme(t);
    localStorage.setItem("theme", t);
  };

  // 🔥 API
  useEffect(() => {
    setTimeout(() => {
      setTasks([
        {
          id: 1,
          title: "Design UI",
          status: "todo",
          priority: "high",
          dueDate: "2026-04-01"
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  // ✅ ADD TASK
  const addTask = (task) => {
    setTasks(prev => [
      ...prev,
      { ...task, id: Date.now() }
    ]);
  };

  // ✅ UPDATE STATUS
  const updateStatus = (id, status) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, status } : t
    ));
  };

  // 🔐 Login
  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      updateStatus,
      loading,
      theme,
      toggleTheme,
      isLoggedIn,
      login,
      logout
    }}>
      {children}
    </TaskContext.Provider>
  );
}