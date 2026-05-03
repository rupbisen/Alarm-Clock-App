import { useState, useEffect, useRef } from 'react';
import './StopwatchScreen.css';

const StopwatchScreen = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0); // in centiseconds (1/100th of a second)
  const [laps, setLaps] = useState<{ id: number, time: number, diff: number }[]>([]);
  const [viewMode, setViewMode] = useState<'analog' | 'digital'>('analog');
  
  const requestRef = useRef<number>(0);
  const previousTimeRef = useRef<number | null>(null);

  const animate = (currentTime: number) => {
    if (previousTimeRef.current !== null) {
      const deltaTime = currentTime - previousTimeRef.current;
      setTime(prevTime => prevTime + deltaTime / 10); // convert ms to cs
    }
    previousTimeRef.current = currentTime;
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (isRunning) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      previousTimeRef.current = null;
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isRunning]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
    previousTimeRef.current = null;
  };

  const handleLap = () => {
    const prevLapTime = laps.length > 0 ? laps[0].time : 0;
    const diff = time - prevLapTime;
    setLaps([{ id: Date.now(), time, diff }, ...laps]);
  };

  const formatTime = (timeInCs: number) => {
    const minutes = Math.floor(timeInCs / 6000);
    const seconds = Math.floor((timeInCs % 6000) / 100);
    const cs = Math.floor(timeInCs % 100);

    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${cs.toString().padStart(2, '0')}`;
  };

  // 1 rotation = 60 seconds (6000 cs)
  const handRotation = (time % 6000) * (360 / 6000);

  return (
    <div className="page-container animate-fade-in stopwatch-container">
      <div className="page-header stopwatch-header">
        <h1>Stopwatch</h1>
        
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'analog' ? 'active' : ''}`}
            onClick={() => setViewMode('analog')}
          >
            Analog
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'digital' ? 'active' : ''}`}
            onClick={() => setViewMode('digital')}
          >
            Digital
          </button>
        </div>
      </div>

      <div className="stopwatch-display-area">
        {viewMode === 'analog' ? (
          <div className="analog-face animate-fade-in">
            <svg width="280" height="280" viewBox="0 0 280 280">
              {Array.from({ length: 60 }).map((_, i) => (
                <line
                  key={i}
                  x1="140" y1="10" x2="140" y2={i % 5 === 0 ? "25" : "15"}
                  stroke={i % 5 === 0 ? "var(--text-primary)" : "var(--text-secondary)"}
                  strokeWidth={i % 5 === 0 ? "3" : "1"}
                  transform={`rotate(${i * 6} 140 140)`}
                />
              ))}
              <circle cx="140" cy="140" r="4" fill="var(--accent-primary)" />
              <line
                x1="140" y1="140" x2="140" y2="30"
                stroke="var(--accent-primary)"
                strokeWidth="3"
                strokeLinecap="round"
                transform={`rotate(${handRotation} 140 140)`}
                className="stopwatch-hand"
              />
            </svg>
            <div className="digital-time-overlay">
              {formatTime(time)}
            </div>
          </div>
        ) : (
          <div className="digital-face animate-fade-in">
            {formatTime(time)}
          </div>
        )}
      </div>

      <div className="stopwatch-controls">
        <button 
          className="timer-btn secondary" 
          onClick={isRunning ? handleLap : handleReset}
          disabled={time === 0 && !isRunning}
        >
          {isRunning ? <span className="btn-label">Lap</span> : <span className="btn-label">Reset</span>}
        </button>
        
        <button 
          className={`timer-btn ${isRunning ? 'danger' : 'success'}`} 
          onClick={handleStartPause}
        >
          {isRunning ? <span className="btn-label">Stop</span> : <span className="btn-label">Start</span>}
        </button>
      </div>

      <div className="laps-container no-scrollbar">
        {laps.length > 0 && <div className="laps-header">Lapped Time</div>}
        <div className="laps-list">
          {laps.map((lap, index) => (
            <div className="lap-item" key={lap.id}>
              <span className="lap-number">Lap {laps.length - index}</span>
              <span className="lap-diff">+{formatTime(lap.diff)}</span>
              <span className="lap-total">{formatTime(lap.time)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StopwatchScreen;
