import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { VerifiedIcon } from './icons/Icons';
import { trending, whoToFollow } from '../data/initialData';
import { formatFollowers } from '../utils/format';

export default function RightSidebar() {
  const { getUserById, following, toggleFollow, navigateTo } = useApp();
  const [query, setQuery] = useState('');

  return (
    <aside className="w-[350px] flex-shrink-0 hidden lg:block">
      <div className="sticky top-0 pt-2 pb-4 flex flex-col gap-4">
        {/* Search */}
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666] w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className="w-full bg-[#252525] rounded-full py-3 pl-11 pr-4 text-sm placeholder-[#666] text-white border border-transparent focus:border-white/40 focus:bg-[#1a1a1a] transition-colors"
            placeholder="Search 8090 Network"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>

        {/* Trending */}
        <div className="bg-[#212121] rounded-2xl overflow-hidden">
          <h2 className="font-bold text-xl px-4 pt-4 pb-2 text-white">Trending for you</h2>
          {trending.map((item, i) => (
            <div
              key={item.id}
              className={`px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors ${i < trending.length - 1 ? 'border-b border-white/[0.06]' : ''}`}
            >
              <div className="text-[#666] text-xs">{item.category} · Trending</div>
              <div className="font-bold text-white mt-0.5">{item.topic}</div>
              <div className="text-[#666] text-xs mt-0.5">{item.posts} posts</div>
            </div>
          ))}
          <button className="text-white/70 hover:text-white px-4 py-4 hover:bg-white/5 w-full text-left text-sm transition-colors rounded-b-2xl">
            Show more
          </button>
        </div>

        {/* Who to follow */}
        <div className="bg-[#212121] rounded-2xl overflow-hidden">
          <h2 className="font-bold text-xl px-4 pt-4 pb-2 text-white">Who to follow</h2>
          {whoToFollow.map((userId, i) => {
            const user = getUserById(userId);
            if (!user) return null;
            const isFollowing = following.has(userId);
            return (
              <div
                key={userId}
                className={`flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors cursor-pointer ${i < whoToFollow.length - 1 ? 'border-b border-white/[0.06]' : ''}`}
                onClick={() => navigateTo('profile', userId)}
              >
                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full bg-[#2a2a2a]" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm truncate text-white">{user.name}</span>
                    {user.verified && <VerifiedIcon />}
                  </div>
                  <div className="text-[#666] text-sm">@{user.handle}</div>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); toggleFollow(userId); }}
                  className={`px-4 py-1.5 rounded-full font-bold text-sm transition-colors flex-shrink-0 ${
                    isFollowing
                      ? 'border border-white/30 text-white hover:border-red-500 hover:text-red-500 hover:bg-red-500/10'
                      : 'bg-white text-[#1a1a1a] hover:bg-gray-200'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            );
          })}
          <button className="text-white/70 hover:text-white px-4 py-4 hover:bg-white/5 w-full text-left text-sm transition-colors rounded-b-2xl">
            Show more
          </button>
        </div>

        <p className="text-[#555] text-xs px-2 leading-relaxed">
          Terms of Service · Privacy Policy · Cookie Policy · Accessibility ·{' '}
          <span className="inline-block">© 2024 8090 Network</span>
        </p>
      </div>
    </aside>
  );
}
