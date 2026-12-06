import { useState } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import TopNav from '@/components/TopNav';
import MeetingsSlideOver from '@/components/MeetingsSlideOver';
import Dashboard from '@/pages/Dashboard';
import Statistics from '@/pages/Statistics';
import Payouts from '@/pages/Payouts';
import Schedule from '@/pages/Schedule';
import Staff from '@/pages/Staff';
import Onboarding from '@/pages/Onboarding';
import Competitions from '@/pages/Competitions';
import Library from '@/pages/Library';
import Tasks from '@/pages/Tasks';

function Layout() {
  const [meetingsOpen, setMeetingsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <TopNav onOpenMeetings={() => setMeetingsOpen(true)} />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <MeetingsSlideOver open={meetingsOpen} onClose={() => setMeetingsOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/payouts" element={<Payouts />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/competitions" element={<Competitions />} />
          <Route path="/library" element={<Library />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
