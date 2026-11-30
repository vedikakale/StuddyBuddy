import React, { useState, useEffect, useRef } from 'react';

const Timer = () => {
  const [duration, setDuration] = useState(25); // in minutes
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const flowerFrames = [
    "timer/frame1.jpg",
    "timer/frame2.jpg",
    "timer/frame3.jpg",
    "timer/frame4.jpg",
    "timer/frame5.jpg",
    "timer/frame6.jpg"
  ];

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            playDing();
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const playDing = () => {
    const ding = new Audio("timer/ding.mp3");
    ding.play();
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setSecondsLeft(duration * 60);
  };

  const updateDuration = (e) => {
    const mins = parseInt(e.target.value);
    if (!isNaN(mins) && mins > 0) {
      setDuration(mins);
      setSecondsLeft(mins * 60);
    }
  };

  const handlePreset = (preset) => {
    if (preset === 'pomodoro') {
      setDuration(25);
      setSecondsLeft(25 * 60);
    } else if (preset === 'shortBreak') {
      setDuration(5);
      setSecondsLeft(5 * 60);
    } else if (preset === 'longBreak') {
      setDuration(15);
      setSecondsLeft(15 * 60);
    }
    setIsRunning(false);
  };

  const getFlowerImage = () => {
    const progressRatio = 1 - secondsLeft / (duration * 60);
    const index = Math.min(Math.floor(progressRatio * flowerFrames.length), flowerFrames.length - 1);
    return flowerFrames[index];
  };

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '500px',
      backgroundImage: `url(${getFlowerImage()})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
      fontSize: '48px'
    }}>
      <div>{formatTime(secondsLeft)}</div>

      <div style={{ marginTop: '20px' }}>
        {!isRunning && <button onClick={() => setIsRunning(true)} style={buttonStyle}>Start</button>}
        {isRunning && <button onClick={() => setIsRunning(false)} style={buttonStyle}>Pause</button>}
        <button onClick={resetTimer} style={{ ...buttonStyle, marginLeft: '10px' }}>Reset</button>
      </div>

      <div style={{ marginTop: '30px', textAlign: 'center', color: '#fff' }}>
        <div style={{ fontSize: '18px', marginBottom: '10px' }}>⏱ Set Custom Timer (min):</div>
        <input type="number" value={duration} onChange={updateDuration} style={inputStyle} />
      </div>

      <div style={{ marginTop: '20px' }}>
        <button onClick={() => handlePreset('pomodoro')} style={buttonStyle}>Pomodoro (25m)</button>
        <button onClick={() => handlePreset('shortBreak')} style={buttonStyle}>Short Break (5m)</button>
        <button onClick={() => handlePreset('longBreak')} style={buttonStyle}>Long Break (15m)</button>
      </div>
    </div>
  );
};

const buttonStyle = {
  padding: '10px 16px',
  fontSize: '16px',
  borderRadius: '8px',
  backgroundColor: '#fff',
  color: '#333',
  border: 'none',
  margin: '0 6px',
  cursor: 'pointer',
  boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
};

const inputStyle = {
  padding: '6px 10px',
  fontSize: '16px',
  width: '80px',
  borderRadius: '8px',
  textAlign: 'center',
  border: '1px solid #ccc'
};

export default Timer;
