import { useState, useEffect } from 'react';
import TimeScrollPicker from '../components/TimeScrollPicker';
import { Play, Pause, X } from 'lucide-react';
import './TimerScreen.css';

const TimerScreen = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  
  const [status, setStatus] = useState<'idle' | 'running' | 'paused'>('idle');
  const [remainingTime, setRemainingTime] = useState(0);
  const [totalTime, setTotalTime] = useState(0);

  useEffect(() => {
    let interval: number;
    if (status === 'running' && remainingTime > 0) {
      interval = window.setInterval(() => {
        setRemainingTime(prev => prev - 1);
      }, 1000);
    } else if (remainingTime === 0 && status === 'running') {
      setStatus('idle');
      // Play ringtone logic would go here
    }
    return () => clearInterval(interval);
  }, [status, remainingTime]);

  const handleStart = () => {
    if (status === 'idle') {
      const totalSeconds = hours * 3600 + minutes * 60 + seconds;
      if (totalSeconds === 0) return;
      setTotalTime(totalSeconds);
      setRemainingTime(totalSeconds);
    }
    setStatus('running');
  };

  const handlePause = () => setStatus('paused');
  const handleCancel = () => {
    setStatus('idle');
    setRemainingTime(0);
  };

  const formatTime = (time: number) => {
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = time % 60;
    
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = totalTime > 0 ? ((totalTime - remainingTime) / totalTime) * 100 : 0;
  const radius = 140;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="page-container animate-fade-in timer-container">
      <div className="page-header">
        <h1>Timer</h1>
      </div>

      <div className="timer-display-area">
        {status === 'idle' ? (
          <div className="time-picker-row">
            <div className="picker-col">
              <TimeScrollPicker value={hours} onChange={setHours} min={0} max={23} />
              <span className="picker-label">hr</span>
            </div>
            <div className="picker-col">
              <TimeScrollPicker value={minutes} onChange={setMinutes} min={0} max={59} />
              <span className="picker-label">min</span>
            </div>
            <div className="picker-col">
              <TimeScrollPicker value={seconds} onChange={setSeconds} min={0} max={59} />
              <span className="picker-label">sec</span>
            </div>
          </div>
        ) : (
          <div className="timer-progress-container animate-fade-in">
            <svg className="timer-svg" width="300" height="300" viewBox="0 0 300 300">
              <circle
                className="timer-circle-bg"
                cx="150" cy="150" r={radius}
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                className="timer-circle-progress"
                cx="150" cy="150" r={radius}
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transform="rotate(-90 150 150)"
              />
            </svg>
            <div className="timer-countdown">
              {formatTime(remainingTime)}
            </div>
          </div>
        )}
      </div>

      <div className="timer-controls">
        {status === 'idle' ? (
          <button className="timer-btn success" onClick={handleStart}>
            <Play size={28} fill="currentColor" />
          </button>
        ) : (
          <>
            <button className="timer-btn danger" onClick={handleCancel}>
              <X size={24} />
            </button>
            {status === 'running' ? (
              <button className="timer-btn primary" onClick={handlePause}>
                <Pause size={28} fill="currentColor" />
              </button>
            ) : (
              <button className="timer-btn success" onClick={handleStart}>
                <Play size={28} fill="currentColor" />
              </button>
            )}
          </>
        )}
      </div>

      <div className="timer-recents">
        <div className="recents-header">Recents</div>
        <div className="recents-list">
          {[
            { label: 'Tea Time', time: '05:00' },
            { label: 'Workout', time: '45:00' },
            { label: 'Egg Timer', time: '03:00' }
          ].map((recent, i) => (
            <div 
              key={i} 
              className="recent-item"
              onClick={() => {
                const [m, s] = recent.time.split(':').map(Number);
                setMinutes(m);
                setSeconds(s);
                setHours(0);
              }}
            >
              <div className="recent-info">
                <span className="recent-label">{recent.label}</span>
                <span className="recent-time">{recent.time}</span>
              </div>
              <Play size={16} fill="currentColor" className="recent-play" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimerScreen;
