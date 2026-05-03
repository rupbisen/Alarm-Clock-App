import { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Plus, Trash2 } from 'lucide-react';
import BottomSheetModal from '../components/BottomSheetModal';
import './WorldClockScreen.css';

const AVAILABLE_ZONES = [
  { id: 'Asia/Tokyo', label: 'Tokyo' },
  { id: 'Europe/Paris', label: 'Paris' },
  { id: 'Australia/Sydney', label: 'Sydney' },
  { id: 'Asia/Dubai', label: 'Dubai' },
  { id: 'America/Los_Angeles', label: 'Los Angeles' }
];

const WorldClockScreen = () => {
  const { worldClocks, addWorldClock, deleteWorldClock } = useStore();
  const [time, setTime] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date, timezone: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        ...(timezone !== 'local' && { timeZone: timezone })
      };
      return new Intl.DateTimeFormat('en-US', options).format(date);
    } catch {
      return '--:--';
    }
  };

  const getDayDiff = (date: Date, timezone: string) => {
    if (timezone === 'local') return 'Today';
    try {
      const localDay = date.getDate();
      const tzDateString = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
      const tzDay = tzDateString.getDate();
      
      if (tzDay > localDay) return 'Tomorrow';
      if (tzDay < localDay) return 'Yesterday';
      return 'Today';
    } catch {
      return 'Today';
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <h1>World Clock</h1>
        <button className="btn-icon" onClick={() => setIsModalOpen(true)}>
          <Plus size={24} color="var(--accent-primary)" />
        </button>
      </div>

      <div className="world-clock-list">
        {worldClocks.map((clock) => {
          const timeString = formatTime(time, clock.timezone);
          const [timeVal, ampm] = timeString.split(' ');
          
          return (
            <div className="card clock-card" key={clock.id}>
              <div className="clock-info">
                <h2>{clock.label}</h2>
                <span className="clock-diff">{getDayDiff(time, clock.timezone)}</span>
              </div>
              <div className="clock-time-container">
                <div className="clock-time">
                  {timeVal} <span className="am-pm">{ampm}</span>
                </div>
                {clock.timezone !== 'local' && (
                  <button className="btn-icon-small" onClick={() => deleteWorldClock(clock.id)}>
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <BottomSheetModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Add City"
      >
        <div className="zone-list">
          {AVAILABLE_ZONES.filter(z => !worldClocks.find(c => c.timezone === z.id)).map(zone => (
            <div 
              key={zone.id} 
              className="zone-item card"
              onClick={() => {
                addWorldClock({ timezone: zone.id, label: zone.label });
                setIsModalOpen(false);
              }}
            >
              <span>{zone.label}</span>
              <span className="zone-id">{zone.id}</span>
            </div>
          ))}
          {AVAILABLE_ZONES.filter(z => !worldClocks.find(c => c.timezone === z.id)).length === 0 && (
            <p className="empty-state">All available cities added.</p>
          )}
        </div>
      </BottomSheetModal>
    </div>
  );
};

export default WorldClockScreen;
