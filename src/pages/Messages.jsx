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
    // Fake reply after 1s
    setTimeout(() => {
      setMessages(prev => ({
        ...prev,
        [selected]: [...(prev[selected] || []), {
          text: '👋 Hey! (This is a demo reply)',
          from: 'them',
          time: new Date().toISOString(),
        }],
      }));
    }, 1000);
  };

  const thread = messages[selected] || [];

  return (
    <div className="flex h-[calc(100vh-0px)]">
      {/* Conversation list */}
      <div className="w-64 border-r border-white/10 flex flex-col">
        <div className="sticky top-0 bg-black/80 backdrop-blur-md border-b border-white/10 px-4 py-4">
          <h1 className="font-bold text-xl">Messages</h1>
        </div>
        {users.slice(0, 4).map(u => (
          <button
            key={u.id}
            onClick={() => setSelected(u.id)}
            className={`flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left border-b border-white/5 ${selected === u.id ? 'bg-white/5' : ''}`}
          >
            <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-full bg-gray-700 flex-shrink-0" />
            <div className="min-w-0">
              <div className="font-bold text-sm truncate">{u.name}</div>
              <div className="text-gray-500 text-xs truncate">@{u.handle}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col">
        {selected ? (
          <>
            <div className="sticky top-0 bg-black/80 backdrop-blur-md border-b border-white/10 px-4 py-3 flex items-center gap-3">
              {(() => {
                const u = users.find(x => x.id === selected);
                return u ? (
                  <>
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full bg-gray-700" />
                    <span className="font-bold">{u.name}</span>
                  </>
                ) : null;
              })()}
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
              {thread.length === 0 && (
                <p className="text-center text-gray-500 text-sm mt-8">Say hello! This is the beginning of your conversation.</p>
              )}
              {thread.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${m.from === 'me' ? 'bg-sky-500 text-white' : 'bg-[#202327] text-white'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-4 py-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                <input
                  className="flex-1 bg-[#202327] rounded-full px-4 py-2 text-sm placeholder-gray-500 text-white border border-transparent focus:border-sky-500 transition-colors"
                  placeholder="Start a new message"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && send()}
                />
                <button
                  onClick={send}
                  disabled={!input.trim()}
                  className="p-2 rounded-full bg-sky-500 hover:bg-sky-400 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors"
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
            <div className="text-center">
              <div className="text-5xl mb-4">💬</div>
              <p className="text-2xl font-bold mb-2">Select a message</p>
              <p className="text-gray-500">Choose from your existing conversations, or start a new one.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
