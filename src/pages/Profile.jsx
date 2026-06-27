import { useApp } from '../context/AppContext';
import TweetCard from '../components/TweetCard';
import { VerifiedIcon } from '../components/icons/Icons';
import { formatFollowers } from '../utils/format';

const tabs = ['Posts', 'Replies', 'Media', 'Likes'];

export default function Profile() {
  const { profileUserId, getUserById, tweets, following, toggleFollow, currentUser, navigateTo } = useApp();

  const user = getUserById(profileUserId);
  if (!user) return <div className="p-8 text-center text-[#666]">User not found</div>;

  const isOwnProfile = user.id === currentUser.id;
  const isFollowing = following.has(user.id);
  const userTweets = tweets.filter(t => t.userId === user.id);

  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 bg-[#1a1a1a]/80 backdrop-blur-md z-10 border-b border-white/[0.08] px-4 py-3 flex items-center gap-6">
        <button
          onClick={() => navigateTo('home')}
          className="p-2 rounded-full hover:bg-white/10 transition-colors text-white"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div>
          <h1 className="font-bold text-xl leading-tight text-white">{user.name}</h1>
          <p className="text-[#666] text-sm">{userTweets.length} posts</p>
        </div>
      </div>

      {/* Banner — 8090 charcoal gradient */}
      <div className="h-48 bg-gradient-to-br from-[#2a2a2a] via-[#222222] to-[#1a1a1a] relative overflow-hidden">
        {/* Subtle grid pattern matching 8090's geometric aesthetic */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
        {/* 8090 watermark */}
        <div className="absolute bottom-4 right-6 opacity-15">
          <span className="text-white font-bold text-4xl tracking-widest">8090</span>
        </div>
      </div>

      {/* Profile info */}
      <div className="px-4">
        <div className="flex justify-between items-start -mt-12 mb-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-24 h-24 rounded-full border-4 border-[#1a1a1a] bg-[#2a2a2a]"
          />
          {isOwnProfile ? (
            <button className="mt-14 border border-white/30 hover:bg-white/10 text-white font-bold text-sm px-4 py-1.5 rounded-full transition-colors">
              Edit profile
            </button>
          ) : (
            <button
              onClick={() => toggleFollow(user.id)}
              className={`mt-14 font-bold text-sm px-4 py-1.5 rounded-full transition-colors ${
                isFollowing
                  ? 'border border-white/30 text-white hover:border-red-500 hover:text-red-500 hover:bg-red-500/10'
                  : 'bg-white text-[#1a1a1a] hover:bg-gray-200'
              }`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          )}
        </div>

        <div className="mb-1 flex items-center gap-1.5">
          <h2 className="font-bold text-2xl text-white">{user.name}</h2>
          {user.verified && <VerifiedIcon />}
        </div>
        <p className="text-[#666] text-sm">@{user.handle}</p>

        {user.bio && <p className="mt-3 text-[15px] text-[#e0e0e0]">{user.bio}</p>}

        <div className="flex items-center gap-1 mt-3 text-[#666] text-sm">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span>Joined {user.joinedDate}</span>
        </div>

        <div className="flex gap-5 mt-3 mb-4">
          <button className="hover:underline">
            <span className="font-bold text-white">{formatFollowers(user.following)}</span>
            <span className="text-[#666] ml-1">Following</span>
          </button>
          <button className="hover:underline">
            <span className="font-bold text-white">{formatFollowers(user.followers)}</span>
            <span className="text-[#666] ml-1">Followers</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.08]">
        {tabs.map(tab => (
          <button
            key={tab}
            className={`flex-1 py-4 text-sm transition-colors hover:bg-white/5 ${tab === 'Posts' ? 'font-bold text-white' : 'text-[#666]'}`}
          >
            {tab}
            {tab === 'Posts' && (
              <div className="h-0.5 bg-white rounded-full mt-2 mx-auto w-12" />
            )}
          </button>
        ))}
      </div>

      {/* Tweets */}
      {userTweets.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-2xl font-bold text-white mb-2">No posts yet</p>
          <p className="text-[#666]">When {isOwnProfile ? 'you post' : `@${user.handle} posts`}, it'll show here.</p>
        </div>
      ) : (
        userTweets.map(tweet => <TweetCard key={tweet.id} tweet={tweet} />)
      )}
    </div>
  );
}
