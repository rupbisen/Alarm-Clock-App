import { useState } from 'react';
import { useStore } from '../store/useStore';
import type { Alarm } from '../store/useStore';
import Switch from '../components/Switch';
import BottomSheetModal from '../components/BottomSheetModal';
import TimeScrollPicker from '../components/TimeScrollPicker';
import { Plus } from 'lucide-react';
import './AlarmScreen.css';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const RINGTONES = ['Radar', 'Apex', 'Beacon', 'Circuit', 'Constellation', 'Cosmic', 'Presto'];

const AlarmScreen = () => {
  const { alarms, updateAlarm, addAlarm, deleteAlarm, clearAllAlarms } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<Partial<Alarm> | null>(null);

  const [hour, setHour] = useState(7);
  const [minute, setMinute] = useState(0);

  const handleOpenAdd = () => {
    setHour(7);
    setMinute(0);
    setEditingAlarm({
      label: 'Alarm',
      isActive: true,
      repeatEnabled: false,
      repeatDays: [],
      snoozeEnabled: true,
      snoozeMinutes: 9,
      ringtone: 'Radar',
      isHeavySleeper: false,
      heavyChallenge: 'none',
      isTalkback: false
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!editingAlarm) return;
    const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    
    if ('id' in editingAlarm && editingAlarm.id) {
      updateAlarm(editingAlarm.id, { ...editingAlarm, time: timeString });
    } else {
      addAlarm({ ...editingAlarm as Omit<Alarm, 'id'>, time: timeString });
    }
    setIsModalOpen(false);
  };

  const toggleDay = (dayIndex: number) => {
    if (!editingAlarm) return;
    const currentDays = editingAlarm.repeatDays || [];
    const newDays = currentDays.includes(dayIndex) 
      ? currentDays.filter(d => d !== dayIndex)
      : [...currentDays, dayIndex].sort();
    
    setEditingAlarm({ ...editingAlarm, repeatDays: newDays });
  };

  const handleTurnOffAll = () => {
    alarms.forEach(a => updateAlarm(a.id, { isActive: false }));
  };

  const handleDeleteAll = () => {
    if (confirm("Are you sure you want to delete all alarms?")) {
      clearAllAlarms();
    }
  };

  return (
    <div className="page-container animate-fade-in alarm-container">
      <div className="page-header">
        <h1>Alarm</h1>
        <button className="btn-icon" onClick={handleOpenAdd}>
          <Plus size={24} color="var(--accent-primary)" />
        </button>
      </div>

      <div className="alarm-actions-row">
        <button className="text-btn" onClick={handleTurnOffAll}>Turn Off All</button>
        <button className="text-btn danger" onClick={handleDeleteAll}>Delete All</button>
      </div>

      <div className="alarm-list">
        {alarms.map(alarm => {
          const [h] = alarm.time.split(':').map(Number);
          const ampm = h >= 12 ? 'PM' : 'AM';
          const displayH = h % 12 || 12;
          const displayM = alarm.time.split(':')[1];

          return (
            <div className={`alarm-row ${!alarm.isActive ? 'inactive' : ''}`} key={alarm.id}>
              <div 
                className="alarm-info-clickable"
                onClick={() => {
                  setHour(h);
                  setMinute(Number(displayM));
                  setEditingAlarm(alarm);
                  setIsModalOpen(true);
                }}
              >
                <div className="alarm-time-large">
                  {displayH}:{displayM} <span className="am-pm-large">{ampm}</span>
                </div>
                <div className="alarm-label-bottom">
                  {alarm.label} {alarm.repeatEnabled && alarm.repeatDays.length > 0 ? `, ${alarm.repeatDays.map(d => DAYS[d]).join(' ')}` : ''}
                </div>
              </div>
              <Switch 
                checked={alarm.isActive} 
                onChange={(checked) => updateAlarm(alarm.id, { isActive: checked })} 
                color="success"
              />
            </div>
          )
        })}
        {alarms.length === 0 && (
          <div className="empty-state">
            <p>No alarms set</p>
          </div>
        )}
      </div>

      <BottomSheetModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={editingAlarm && 'id' in editingAlarm ? 'Edit Alarm' : 'Add Alarm'}
      >
        <div className="time-picker-row">
          <TimeScrollPicker value={hour} onChange={setHour} min={0} max={23} />
          <span className="time-separator">:</span>
          <TimeScrollPicker value={minute} onChange={setMinute} min={0} max={59} />
        </div>

        <div className="settings-section">
          <div className="card settings-item-group">
            <div className="settings-item">
              <span>Repeat</span>
              <Switch 
                checked={editingAlarm?.repeatEnabled || false} 
                onChange={(c) => setEditingAlarm({...editingAlarm!, repeatEnabled: c})} 
                color="success"
              />
            </div>
            {editingAlarm?.repeatEnabled && (
              <div className="settings-item-expanded">
                <div className="alarm-days modal-days" style={{width: '100%', justifyContent: 'space-between'}}>
                  {DAYS.map((day, index) => {
                    const isActive = editingAlarm?.repeatDays?.includes(index);
                    return (
                      <button 
                        key={day} 
                        className={`day-btn ${isActive ? 'active' : ''}`}
                        onClick={() => toggleDay(index)}
                      >
                        {day.charAt(0)}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="settings-item">
              <span>Snooze</span>
              <Switch 
                checked={editingAlarm?.snoozeEnabled || false} 
                onChange={(c) => setEditingAlarm({...editingAlarm!, snoozeEnabled: c})} 
                color="success"
              />
            </div>
            {editingAlarm?.snoozeEnabled && (
              <div className="settings-item-expanded" style={{justifyContent: 'space-between'}}>
                <span>Snooze Length (mins)</span>
                <select 
                  className="native-select"
                  value={editingAlarm?.snoozeMinutes || 9}
                  onChange={e => setEditingAlarm({...editingAlarm!, snoozeMinutes: parseInt(e.target.value)})}
                >
                  {Array.from({length: 61}, (_, i) => (
                    <option key={i} value={i}>{i} mins</option>
                  ))}
                </select>
              </div>
            )}

            <div className="settings-item">
              <span>Ringtone</span>
              <select 
                className="native-select"
                value={editingAlarm?.ringtone || 'Radar'}
                onChange={e => setEditingAlarm({...editingAlarm!, ringtone: e.target.value})}
              >
                {RINGTONES.map(rt => (
                  <option key={rt} value={rt}>{rt}</option>
                ))}
              </select>
            </div>

            <div className="settings-item">
              <span>Label</span>
              <input 
                type="text" 
                className="native-input text-right"
                value={editingAlarm?.label || ''}
                onChange={e => setEditingAlarm({...editingAlarm!, label: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="modal-actions" style={{justifyContent: 'center', marginTop: '32px'}}>
          <button className="btn-primary" onClick={handleSave} style={{width: 'auto', padding: '12px 40px'}}>
            Save
          </button>
          {editingAlarm && 'id' in editingAlarm && (
            <button 
              className="btn-danger" 
              onClick={() => {
                deleteAlarm(editingAlarm.id as string);
                setIsModalOpen(false);
              }}
              style={{width: 'auto', padding: '12px 20px', marginLeft: '12px', background: 'transparent', color: 'var(--danger)'}}
            >
              Delete
            </button>
          )}
        </div>
      </BottomSheetModal>
    </div>
  );
};

export default AlarmScreen;
