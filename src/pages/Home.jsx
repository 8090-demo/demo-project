import { useState } from 'react';
import { useApp } from '../context/AppContext';
import ComposeTweet from '../components/ComposeTweet';
import TweetCard from '../components/TweetCard';

const tabs = ['For you', 'Following'];

export default function Home() {
  const { tweets, following } = useApp();
  const [activeTab, setActiveTab] = useState('For you');

  const displayed = activeTab === 'Following'
    ? tweets.filter(t => following.has(t.userId))
    : tweets;

  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 bg-[#1a1a1a]/80 backdrop-blur-md z-10 border-b border-white/[0.08]">
        <div className="flex">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 text-sm font-medium transition-colors hover:bg-white/5 ${
                activeTab === tab ? 'font-bold text-white' : 'text-[#777]'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="h-0.5 bg-white rounded-full mt-2 mx-auto w-12" />
              )}
            </button>
          ))}
        </div>
      </div>

      <ComposeTweet />

      {displayed.length === 0 ? (
        <div className="py-16 text-center text-[#666]">
          <p className="text-xl font-bold text-white mb-1">Nothing here yet</p>
          <p>Follow some accounts to see their posts here</p>
        </div>
      ) : (
        displayed.map(tweet => <TweetCard key={tweet.id} tweet={tweet} />)
      )}
    </div>
  );
}
