import React from 'react';
import {
  Bell,
  Bot,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  type: 'info' | 'agent' | 'success' | 'warn';
  unread?: boolean;
}

interface NotificationsDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onClearAll: () => void;
}

export const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({
  isOpen,
  onClose,
  notifications,
  onClearAll,
}) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-12 top-14 w-80 sm:w-96 bg-[#121217] border border-white/[0.1] rounded-2xl shadow-2xl z-50 overflow-hidden select-none animate-scale-up font-sans">
        <div className="h-11 border-b border-white/[0.08] px-4 flex items-center justify-between bg-[#16161f]">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-white">
            <Bell size={15} className="text-[#00f2ff]" />
            <span>Notifications</span>
          </div>
          <button
            onClick={onClearAll}
            className="text-[10px] font-mono text-zinc-400 hover:text-cyan-300 cursor-pointer transition-colors"
          >
            Clear All
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-white/[0.04] bg-[#0b0b0e]">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-[12px] text-zinc-500 font-mono">No unread notifications</div>
          ) : (
            notifications.map((item) => {
              const iconColor =
                item.type === 'agent'
                  ? 'text-[#00f2ff]'
                  : item.type === 'success'
                  ? 'text-emerald-400'
                  : item.type === 'warn'
                  ? 'text-rose-400'
                  : 'text-purple-400';

              return (
                <div
                  key={item.id}
                  className="p-3.5 hover:bg-white/[0.04] transition-colors flex items-start gap-3"
                >
                  <div className={`mt-0.5 flex-shrink-0 ${iconColor}`}>
                    {item.type === 'agent' && <Bot size={15} />}
                    {item.type === 'success' && <CheckCircle2 size={15} />}
                    {item.type === 'warn' && <AlertTriangle size={15} />}
                    {item.type === 'info' && <Info size={15} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-medium text-white flex items-center justify-between">
                      <span className="truncate">{item.title}</span>
                      <span className="text-[10px] text-zinc-500 font-mono flex-shrink-0 ml-2">
                        {item.time}
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                      {item.detail}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
};
