import React, { useState, useEffect, useRef } from 'react';
import AddTaskForm from './components/AddTaskForm';
import TaskList from './components/TaskList';
import SchoolCalendar from './components/SchoolCalendar';
import Timer from './components/Timer';
import StickyNotes from './components/StickyNotes';
import Whiteboard from './components/Whiteboard';

function App() {
  const [tasks, setTasks] = useState([]);
  const [activeTab, setActiveTab] = useState('home');
  const isInitialLoad = useRef(true);

  useEffect(() => {
    const stored = localStorage.getItem('tasks');
    if (stored) {
      try {
        setTasks(JSON.parse(stored));
      } catch (err) {
        console.error("Failed to parse tasks from localStorage", err);
      }
    }
  }, []);

  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (task) => setTasks(prev => [...prev, task]);
  const handleToggleDone = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const handleDeleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));

  return (
    <div style={{
      backgroundColor: "#B7B799",
      minHeight: "100vh",
      fontFamily: "'Raleway', sans-serif",
      color: "#686759",
      margin: 0,
      paddingTop: "100px"
    }}>

      {/* Sticky Top Tabs + Logo */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        backgroundColor: "#B07E63",
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: "80px",
        zIndex: 1000,
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        padding: "0 20px"
      }}>
        <div>
          <button onClick={() => setActiveTab('home')} style={{ ...tabButtonStyle, backgroundColor: activeTab === 'home' ? "#D3B593" : "#B07E63" }}>Home</button>
          <button onClick={() => setActiveTab('tasks')} style={{ ...tabButtonStyle, backgroundColor: activeTab === 'tasks' ? "#D3B593" : "#B07E63" }}>Tasks</button>
          <button onClick={() => setActiveTab('calendar')} style={{ ...tabButtonStyle, backgroundColor: activeTab === 'calendar' ? "#D3B593" : "#B07E63" }}>Calendar</button>
          <button onClick={() => setActiveTab('timer')} style={{ ...tabButtonStyle, backgroundColor: activeTab === 'timer' ? "#D3B593" : "#B07E63" }}>Timer</button>
          <button onClick={() => setActiveTab('notes')} style={{ ...tabButtonStyle, backgroundColor: activeTab === 'notes' ? "#D3B593" : "#B07E63" }}>Notes</button>
          <button onClick={() => setActiveTab('whiteboard')} style={{ ...tabButtonStyle, backgroundColor: activeTab === 'whiteboard' ? "#D3B593" : "#B07E63" }}>Whiteboard</button>
        </div>

        <img
          src="/studdybuddylogo.png"
          alt="StuddyBuddy Logo"
          style={{
            height: "60px",
            width: "auto"
          }}
        />
      </div>

      {/* Title */}
      <h1 style={{
        marginBottom: "2rem",
        fontSize: "64px",
        fontFamily: "'Great Vibes', 'Raleway', sans-serif",
        textAlign: "center"
      }}>
        StuddyBuddy
      </h1>

      {/* Tab Content */}
      {activeTab === 'home' && (
        <div style={{
          backgroundImage: 'url("/background_studdybuddy.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: 'calc(100vh - 100px)',
          textAlign: "center",
          padding: "4rem 2rem",
          color: "#3e3e3e",
        }}>
        </div>
      )}

      {activeTab === 'tasks' && (
        <div style={{ padding: "2rem", fontSize: "20px" }}>
          <AddTaskForm onAdd={handleAddTask} />
          <TaskList
            tasks={tasks}
            onToggleDone={handleToggleDone}
            onDelete={handleDeleteTask}
          />
        </div>
      )}

      {activeTab === 'calendar' && (
        <div style={{ padding: "2rem" }}>
          <SchoolCalendar tasks={tasks} />
        </div>
      )}

      {activeTab === 'timer' && (
        <div style={{ height: "100vh" }}>
          <Timer />
        </div>
      )}

      {activeTab === 'notes' && (
        <div style={{ padding: "2rem" }}>
          <StickyNotes />
        </div>
      )}

      {activeTab === 'whiteboard' && (
        <div style={{ padding: "2rem" }}>
          <Whiteboard />
        </div>
      )}
    </div>
  );
}

const tabButtonStyle = {
  padding: "12px 24px",
  margin: "0 10px",
  fontSize: "18px",
  fontWeight: "bold",
  borderRadius: "12px",
  border: "none",
  backgroundColor: "#B07E63",
  color: "white",
  cursor: "pointer",
  transition: "background-color 0.3s, transform 0.2s",
};

export default App;
