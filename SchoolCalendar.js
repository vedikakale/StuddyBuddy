import React, { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import './Calendar.css'; // Optional: For styling

const SchoolCalendar = ({ tasks }) => {
  const [schoolEvents, setSchoolEvents] = useState([]);

  useEffect(() => {
    fetch('/woodbridge-calendar.json')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setSchoolEvents(data); // JSON is already an array
        } else if (Array.isArray(data.events)) {
          setSchoolEvents(data.events); // JSON is in { events: [...] }
        } else {
          console.warn("Unexpected JSON format:", data);
          setSchoolEvents([]);
        }
      })
      .catch(err => {
        console.error("Error loading calendar:", err);
        setSchoolEvents([]);
      });
  }, []);

  const taskEvents = Array.isArray(tasks)
    ? tasks.map(task => ({
        title: `${task.title} (${task.subject})`,
        start: task.due,
        allDay: true,
        backgroundColor: '#D8A47F',
        borderColor: '#8C5E58',
      }))
    : [];

  const allEvents = [...schoolEvents, ...taskEvents];

  return (
    <div style={{ padding: "1rem" }}>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,listWeek'
        }}
        events={allEvents}
        height="auto"
      />
    </div>
  );
};

export default SchoolCalendar;
