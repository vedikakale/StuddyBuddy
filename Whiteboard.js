import React, { useRef, useState, useEffect } from 'react';

const Whiteboard = () => {
  const canvasRef = useRef(null);
  const [ctx, setCtx] = useState(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState('#000000');
  const [isErasing, setIsErasing] = useState(false);
  const [savedBoards, setSavedBoards] = useState([]);

  // Setup canvas context
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const context = canvas.getContext('2d');
      context.lineCap = 'round';
      context.lineWidth = 4;
      setCtx(context);
    }
  }, [canvasRef]);

  // Update stroke color
  useEffect(() => {
    if (ctx) {
      ctx.strokeStyle = isErasing ? "#ffffff" : color;
    }
  }, [color, isErasing, ctx]);

  const startDrawing = (e) => {
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    setDrawing(true);
  };

  const draw = (e) => {
    if (!drawing) return;
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
  };

  const stopDrawing = () => {
    ctx.closePath();
    setDrawing(false);
  };

  const clearCanvas = () => {
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const saveCanvas = () => {
    const dataUrl = canvasRef.current.toDataURL();
    const timestamp = new Date().toLocaleString();
    setSavedBoards([...savedBoards, { url: dataUrl, time: timestamp }]);
  };

  const deleteBoard = (index) => {
    setSavedBoards(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Draw on your Whiteboard ✍️</h2>
      <div style={{ marginBottom: '10px' }}>
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
        <button onClick={() => setIsErasing(!isErasing)} style={buttonStyle}>
          {isErasing ? 'Disable Eraser' : 'Use Eraser'}
        </button>
        <button onClick={clearCanvas} style={buttonStyle}>Clear</button>
        <button onClick={saveCanvas} style={buttonStyle}>Save Board</button>
      </div>

      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        style={{
          border: '2px solid #333',
          backgroundColor: '#fff',
          borderRadius: '8px',
          cursor: isErasing ? 'cell' : 'crosshair'
        }}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
      />

      <h3>Saved Boards</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {savedBoards.map((board, index) => (
          <div key={index} style={{ margin: '10px', textAlign: 'center' }}>
            <img src={board.url} alt={`Board ${index}`} style={{ width: 200, border: '1px solid #ccc' }} />
            <div style={{ fontSize: '12px', margin: '5px 0' }}>{board.time}</div>
            <button onClick={() => deleteBoard(index)} style={smallButtonStyle}>🗑️ Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const buttonStyle = {
  marginLeft: '10px',
  padding: '6px 14px',
  fontSize: '14px',
  borderRadius: '6px',
  cursor: 'pointer',
  backgroundColor: '#B07E63',
  color: 'white',
  border: 'none'
};

const smallButtonStyle = {
  marginTop: '5px',
  fontSize: '12px',
  padding: '4px 10px',
  borderRadius: '4px',
  backgroundColor: '#a44',
  color: 'white',
  border: 'none',
  cursor: 'pointer'
};

export default Whiteboard;
