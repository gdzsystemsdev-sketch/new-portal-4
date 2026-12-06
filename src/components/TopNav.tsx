import { LogOut, CalendarRange } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { PAGES } from '@/lib/pages';

interface TopNavProps {
  onOpenMeetings: () => void;
}

export default function TopNav({ onOpenMeetings }: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink to="/dashboard" className="shrink-0 text-lg font-semibold tracking-tight text-white">
          Mini Cookies<span className="text-[#FF1493]">.</span>
        </NavLink>

        <nav className="min-w-0 flex-1 overflow-x-auto">
          <ul className="flex items-center gap-1 px-2">
            {PAGES.map((page) => {
              const Icon = page.icon;
              return (
                <li key={page.path}>
                  <NavLink
                    to={page.path}
                    className={({ isActive }) =>
                      'flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-colors ' +
                      (isActive
                        ? 'bg-[#FF1493]/15 font-medium text-[#FF1493]'
                        : 'text-[#888888] hover:bg-white/5 hover:text-white')
                    }
                  >
                    <Icon size={15} strokeWidth={1.8} />
                    <span className="hidden md:inline">{page.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={onOpenMeetings}
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-sm text-[#888888] transition-colors hover:border-[#FF1493]/50 hover:text-white"
          >
            <CalendarRange size={15} className="text-[#FF1493]" />
            <span className="hidden sm:inline">Meetings</span>
          </button>
          <button
            onClick={() => {}}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#888888] transition-colors hover:bg-white/5 hover:text-white"
          >
            <LogOut size={15} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
