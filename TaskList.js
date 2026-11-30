import React from 'react';

// Helper to calculate time difference
function getTimeRemaining(dueDate) {
  const now = new Date();
  const due = new Date(dueDate);
  const diff = due - now;

  if (isNaN(due)) return null;

  const isOverdue = diff < 0;
  const absDiff = Math.abs(diff);

  const hours = Math.floor(absDiff / (1000 * 60 * 60));
  const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
  const days = Math.floor(hours / 24);

  const timeStr = days > 0
    ? `${days}d ${hours % 24}h ${minutes}m`
    : `${hours}h ${minutes}m`;

  return isOverdue ? `OVERDUE by ${timeStr}` : `Due in ${timeStr}`;
}

function TaskList({ tasks, onToggleDone, onDelete }) {
  if (tasks.length === 0) return <p>No tasks yet!</p>;

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id} style={{ marginBottom: '1rem' }}>
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => onToggleDone(task.id)}
          />
          <strong>{task.title}</strong> ({task.subject}) — <br />
          <span style={{ color: task.done ? 'gray' : 'crimson' }}>
            {getTimeRemaining(task.dueDate)}
          </span>
          <br />
          <button onClick={() => onDelete(task.id)}>🗑️ Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
