import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import AlarmScreen from './screens/AlarmScreen';
import TimerScreen from './screens/TimerScreen';
import WorldClockScreen from './screens/WorldClockScreen';
import StopwatchScreen from './screens/StopwatchScreen';
import PremiumScreen from './screens/PremiumScreen';
import SleepCycleScreen from './screens/premium/SleepCycleScreen';
import HeavySleeperScreen from './screens/premium/HeavySleeperScreen';
import TalkbackScreen from './screens/premium/TalkbackScreen';
import CalendarScreen from './screens/premium/CalendarScreen';
import AuthScreen from './screens/AuthScreen';
import SettingsScreen from './screens/SettingsScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/alarm" replace />} />
          <Route path="alarm" element={<AlarmScreen />} />
          <Route path="timer" element={<TimerScreen />} />
          <Route path="world-clock" element={<WorldClockScreen />} />
          <Route path="stopwatch" element={<StopwatchScreen />} />
          <Route path="premium" element={<PremiumScreen />} />
          <Route path="premium/sleep-cycle" element={<SleepCycleScreen />} />
          <Route path="premium/heavy-sleeper" element={<HeavySleeperScreen />} />
          <Route path="premium/talkback" element={<TalkbackScreen />} />
          <Route path="premium/calendar" element={<CalendarScreen />} />
          <Route path="auth" element={<AuthScreen />} />
          <Route path="settings" element={<SettingsScreen />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
