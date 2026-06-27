import { useState } from 'react';
import { trending } from '../data/initialData';
import { useApp } from '../context/AppContext';
import TweetCard from '../components/TweetCard';

export default function Explore() {
  const { tweets, getUserById } = useApp();
  const [query, setQuery] = useState('');

  const results = query.trim()
    ? tweets.filter(t => {
        const author = getUserById(t.userId);
        return (
          t.content.toLowerCase().includes(query.toLowerCase()) ||
          author?.name.toLowerCase().includes(query.toLowerCase()) ||
          author?.handle.toLowerCase().includes(query.toLowerCase())
        );
      })
    : null;

  return (
    <div>
      <div className="sticky top-0 bg-[#1a1a1a]/80 backdrop-blur-md z-10 px-4 py-3 border-b border-white/[0.08]">
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666] w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            autoFocus
            className="w-full bg-[#252525] rounded-full py-3 pl-11 pr-4 text-sm placeholder-[#666] text-white border border-transparent focus:border-white/40 focus:bg-[#1a1a1a] transition-colors"
            placeholder="Search posts, people..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
      </div>

      {results ? (
        <>
          <div className="px-4 py-3 font-bold text-lg text-white">Results for "{query}"</div>
          {results.length === 0 ? (
            <div className="py-12 text-center text-[#666]">
              <p className="text-xl font-bold text-white mb-1">No results found</p>
              <p>Try searching for something else</p>
            </div>
          ) : (
            results.map(t => <TweetCard key={t.id} tweet={t} />)
          )}
        </>
      ) : (
        <>
          <div className="px-4 pt-4 pb-2 font-bold text-xl text-white">Trending on 8090 Network</div>
          {trending.map((item, i) => (
            <div
              key={item.id}
              className={`px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors ${i < trending.length - 1 ? 'border-b border-white/[0.08]' : ''}`}
            >
              <div className="text-[#666] text-xs">{item.category} · Trending</div>
              <div className="font-bold text-lg text-white mt-0.5">{item.topic}</div>
              <div className="text-[#666] text-sm mt-0.5">{item.posts} posts</div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
