import { useRef, useEffect, useState } from 'react';
import type { UIEvent } from 'react';
import './TimeScrollPicker.css';

interface TimeScrollPickerProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  padZero?: boolean;
}

const TimeScrollPicker = ({ value, onChange, min, max, padZero = true }: TimeScrollPickerProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const items = Array.from({ length: max - min + 1 }, (_, i) => i + min);
  const [internalValue, setInternalValue] = useState(value);
  const timeoutRef = useRef<number>(0);

  // Sync external value changes
  useEffect(() => {
    if (value !== internalValue && scrollRef.current) {
      const index = items.indexOf(value);
      if (index !== -1) {
        scrollRef.current.scrollTop = index * 60;
        setInternalValue(value);
      }
    }
  }, [value]); // Only trigger when external value changes

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    const index = Math.round(scrollTop / 60);
    const newValue = items[index];
    
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = window.setTimeout(() => {
      if (newValue !== undefined && newValue !== internalValue) {
        setInternalValue(newValue);
        onChange(newValue);
      }
    }, 150);
  };

  return (
    <div className="scroll-picker-container">
      <div className="scroll-picker-highlight" />
      <div 
        className="scroll-picker no-scrollbar" 
        ref={scrollRef}
        onScroll={handleScroll}
      >
        <div className="scroll-pad" />
        {items.map(item => (
          <div 
            key={item} 
            className={`scroll-item ${item === internalValue ? 'selected' : ''}`}
            onClick={() => {
              if (scrollRef.current) {
                scrollRef.current.scrollTop = items.indexOf(item) * 60;
              }
            }}
          >
            {padZero ? item.toString().padStart(2, '0') : item}
          </div>
        ))}
        <div className="scroll-pad" />
      </div>
    </div>
  );
};

export default TimeScrollPicker;
