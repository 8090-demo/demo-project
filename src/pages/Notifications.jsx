import { useApp } from '../context/AppContext';
import { timeAgo } from '../utils/format';

export default function Notifications() {
  const { notifications } = useApp();

  return (
    <div>
      <div className="sticky top-0 bg-[#1a1a1a]/80 backdrop-blur-md z-10 border-b border-white/[0.08] px-4 py-4">
        <h1 className="font-bold text-xl text-white">Notifications</h1>
      </div>

      {notifications.length === 0 ? (
        <div className="py-16 text-center px-8">
          <div className="w-16 h-16 mx-auto mb-6 bg-[#252525] rounded-2xl flex items-center justify-center">
            <svg width="32" height="32" fill="none" stroke="white" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </div>
          <p className="text-2xl font-bold text-white mb-2">Nothing here yet</p>
          <p className="text-[#666]">From likes to reposts and a whole lot more, this is where all the action happens.</p>
        </div>
      ) : (
        notifications.map(n => (
          <div key={n.id} className="flex items-start gap-4 px-4 py-3 border-b border-white/[0.08] hover:bg-white/5 transition-colors">
            <div className="text-white/60 mt-1">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/>
              </svg>
            </div>
            <div>
              <p className="text-white">{n.text}</p>
              <p className="text-[#666] text-sm mt-0.5">{timeAgo(n.time)}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
