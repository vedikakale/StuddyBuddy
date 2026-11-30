import React, { useState, useEffect } from 'react';

const StickyNotes = () => {
  const [notes, setNotes] = useState([]);

  //Load saved notes on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('stickynotes');
      if (saved) {
        setNotes(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Error loading notes from localStorage:", e);
    }
  }, []);

  // 💾 Save notes every time they change
  useEffect(() => {
    try {
      localStorage.setItem('stickynotes', JSON.stringify(notes));
    } catch (e) {
      console.error("Error saving notes to localStorage:", e);
    }
  }, [notes]);

  // ➕ Add a new note
  const addNote = () => {
    const newNote = {
      id: Date.now(),
      content: '',
      createdAt: new Date().toLocaleString()
    };
    setNotes([...notes, newNote]);
  };

  
  const updateNote = (id, content) => {
    setNotes(notes.map(note => note.id === id ? { ...note, content } : note));
  };

  //  Delete a note
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div style={{ padding: "1rem" }}>
      <button
        onClick={addNote}
        style={{
          padding: "12px 20px",
          marginBottom: "20px",
          backgroundColor: "#B07E63",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "16px"
        }}>
        ➕ Add Sticky Note
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {notes.map(note => (
          <div key={note.id}
            style={{
              backgroundImage: `url("/stickynote.png")`,
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              width: "240px",
              height: "300px",
              padding: "60px 20px 40px",
              position: "relative",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <textarea
              value={note.content}
              onChange={(e) => updateNote(note.id, e.target.value)}
              placeholder="Type here..."
              style={{
                width: "100%",
                height: "100%",
                background: "transparent",
                border: "none",
                resize: "none",
                fontFamily: "inherit",
                fontSize: "14px",
                overflow: "auto",
                padding: "4px",
              }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", marginTop: "4px" }}>
              <span>{note.createdAt}</span>
              <button onClick={() => deleteNote(note.id)} style={{
                background: "transparent",
                border: "none",
                color: "#a00",
                cursor: "pointer",
                fontWeight: "bold"
              }}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StickyNotes;
