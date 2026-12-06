import { X } from 'lucide-react';

interface MeetingsSlideOverProps {
  open: boolean;
  onClose: () => void;
}

export default function MeetingsSlideOver({ open, onClose }: MeetingsSlideOverProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Meetings"
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0A0A0A] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-white">Meetings</h2>
            <p className="mt-1 text-xs text-[#888888]">Upcoming and past agency meetings.</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close meetings"
            className="rounded-lg p-2 text-[#888888] transition-colors hover:bg-white/5 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="min-h-[180px] rounded-2xl border border-white/10 bg-[#111111] p-6">
            <div className="h-3 w-24 rounded-full bg-white/5" />
          </div>
          <div className="min-h-[180px] rounded-2xl border border-white/10 bg-[#111111] p-6">
            <div className="h-3 w-24 rounded-full bg-white/5" />
          </div>
        </div>
      </aside>
    </div>
  );
}
