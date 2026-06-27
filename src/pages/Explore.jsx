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
      <div className="sticky top-0 bg-black/80 backdrop-blur-md z-10 px-4 py-3 border-b border-white/10">
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            autoFocus
            className="w-full bg-[#202327] rounded-full py-3 pl-11 pr-4 text-sm placeholder-gray-500 text-white border border-transparent focus:border-sky-500 focus:bg-black transition-colors"
            placeholder="Search posts, people..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
      </div>

      {results ? (
        <>
          <div className="px-4 py-3 font-bold text-lg">Search results for "{query}"</div>
          {results.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              <p className="text-xl font-bold text-white mb-1">No results found</p>
              <p>Try searching for something else</p>
            </div>
          ) : (
            results.map(t => <TweetCard key={t.id} tweet={t} />)
          )}
        </>
      ) : (
        <>
          <div className="px-4 pt-4 pb-2 font-bold text-xl">Trending</div>
          {trending.map((item, i) => (
            <div
              key={item.id}
              className={`px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors ${i < trending.length - 1 ? 'border-b border-white/10' : ''}`}
            >
              <div className="text-gray-500 text-xs">{item.category} · Trending</div>
              <div className="font-bold text-lg mt-0.5">{item.topic}</div>
              <div className="text-gray-500 text-sm mt-0.5">{item.posts} posts</div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
