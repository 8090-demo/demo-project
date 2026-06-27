import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Messages() {
  const { users } = useApp();
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState({});
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim() || !selected) return;
    setMessages(prev => ({
      ...prev,
      [selected]: [...(prev[selected] || []), { text: input.trim(), from: 'me', time: new Date().toISOString() }],
    }));
    setInput('');
    setTimeout(() => {
      setMessages(prev => ({
        ...prev,
        [selected]: [...(prev[selected] || []), {
          text: 'Thanks for reaching out! The team at 8090 will get back to you shortly.',
          from: 'them',
          time: new Date().toISOString(),
        }],
      }));
    }, 1000);
  };

  const thread = messages[selected] || [];

  return (
    <div className="flex h-screen">
      {/* Conversation list */}
      <div className="w-64 border-r border-white/[0.08] flex flex-col">
        <div className="sticky top-0 bg-[#1a1a1a]/80 backdrop-blur-md border-b border-white/[0.08] px-4 py-4">
          <h1 className="font-bold text-xl text-white">Messages</h1>
        </div>
        {users.slice(0, 4).map(u => (
          <button
            key={u.id}
            onClick={() => setSelected(u.id)}
            className={`flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left border-b border-white/[0.06] ${selected === u.id ? 'bg-white/5' : ''}`}
          >
            <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-full bg-[#2a2a2a] flex-shrink-0" />
            <div className="min-w-0">
              <div className="font-bold text-sm truncate text-white">{u.name}</div>
              <div className="text-[#666] text-xs truncate">@{u.handle}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col">
        {selected ? (
          <>
            <div className="sticky top-0 bg-[#1a1a1a]/80 backdrop-blur-md border-b border-white/[0.08] px-4 py-3 flex items-center gap-3">
              {(() => {
                const u = users.find(x => x.id === selected);
                return u ? (
                  <>
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full bg-[#2a2a2a]" />
                    <span className="font-bold text-white">{u.name}</span>
                  </>
                ) : null;
              })()}
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
              {thread.length === 0 && (
                <p className="text-center text-[#555] text-sm mt-8">Say hello! This is the beginning of your conversation.</p>
              )}
              {thread.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${m.from === 'me' ? 'bg-white text-[#1a1a1a] font-medium' : 'bg-[#252525] text-white'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-4 py-3 border-t border-white/[0.08]">
              <div className="flex items-center gap-2">
                <input
                  className="flex-1 bg-[#252525] rounded-full px-4 py-2 text-sm placeholder-[#555] text-white border border-transparent focus:border-white/40 transition-colors"
                  placeholder="Start a new message"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && send()}
                />
                <button
                  onClick={send}
                  disabled={!input.trim()}
                  className="p-2 rounded-full bg-white hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed text-[#1a1a1a] transition-colors"
                >
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center px-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#252525] rounded-2xl flex items-center justify-center">
                <svg width="32" height="32" fill="none" stroke="white" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </div>
              <p className="text-2xl font-bold text-white mb-2">Select a message</p>
              <p className="text-[#666]">Choose from your existing conversations, or start a new one.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
