import './Switch.css';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  color?: 'primary' | 'success';
}

const Switch = ({ checked, onChange, color = 'primary' }: SwitchProps) => {
  return (
    <button 
      className={`switch ${checked ? 'checked' : ''} color-${color}`}
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
    >
      <span className="switch-thumb" />
    </button>
  );
};

export default Switch;
