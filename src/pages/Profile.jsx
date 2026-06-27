import { useApp } from '../context/AppContext';
import TweetCard from '../components/TweetCard';
import { VerifiedIcon } from '../components/icons/Icons';
import { formatFollowers } from '../utils/format';

const tabs = ['Posts', 'Replies', 'Media', 'Likes'];

export default function Profile() {
  const { profileUserId, getUserById, tweets, following, toggleFollow, currentUser, navigateTo } = useApp();

  const user = getUserById(profileUserId);
  if (!user) return <div className="p-8 text-center text-gray-500">User not found</div>;

  const isOwnProfile = user.id === currentUser.id;
  const isFollowing = following.has(user.id);
  const userTweets = tweets.filter(t => t.userId === user.id);

  return (
    <div>
      {/* Header */}
      <div className="sticky top-0 bg-black/80 backdrop-blur-md z-10 border-b border-white/10 px-4 py-3 flex items-center gap-6">
        <button
          onClick={() => navigateTo('home')}
          className="p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div>
          <h1 className="font-bold text-xl leading-tight">{user.name}</h1>
          <p className="text-gray-500 text-sm">{userTweets.length} posts</p>
        </div>
      </div>

      {/* Banner */}
      <div className="h-48 bg-gradient-to-br from-sky-900 via-sky-700 to-blue-900" />

      {/* Profile info */}
      <div className="px-4">
        <div className="flex justify-between items-start -mt-12 mb-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-24 h-24 rounded-full border-4 border-black bg-gray-700"
          />
          {isOwnProfile ? (
            <button className="mt-14 border border-white/30 hover:bg-white/10 font-bold text-sm px-4 py-1.5 rounded-full transition-colors">
              Edit profile
            </button>
          ) : (
            <button
              onClick={() => toggleFollow(user.id)}
              className={`mt-14 font-bold text-sm px-4 py-1.5 rounded-full transition-colors ${
                isFollowing
                  ? 'border border-white/30 hover:border-red-500 hover:text-red-500 hover:bg-red-500/10'
                  : 'bg-white text-black hover:bg-white/90'
              }`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          )}
        </div>

        <div className="mb-1 flex items-center gap-1.5">
          <h2 className="font-bold text-2xl">{user.name}</h2>
          {user.verified && <VerifiedIcon />}
        </div>
        <p className="text-gray-500 text-sm">@{user.handle}</p>

        {user.bio && <p className="mt-3 text-[15px]">{user.bio}</p>}

        <div className="flex items-center gap-1 mt-3 text-gray-500 text-sm">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span>Joined {user.joinedDate}</span>
        </div>

        <div className="flex gap-5 mt-3 mb-4">
          <button className="hover:underline">
            <span className="font-bold">{formatFollowers(user.following)}</span>
            <span className="text-gray-500 ml-1">Following</span>
          </button>
          <button className="hover:underline">
            <span className="font-bold">{formatFollowers(user.followers)}</span>
            <span className="text-gray-500 ml-1">Followers</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        {tabs.map(tab => (
          <button
            key={tab}
            className={`flex-1 py-4 text-sm transition-colors hover:bg-white/5 ${tab === 'Posts' ? 'font-bold' : 'text-gray-500'}`}
          >
            {tab}
            {tab === 'Posts' && (
              <div className="h-1 bg-sky-500 rounded-full mt-2 mx-auto w-12" />
            )}
          </button>
        ))}
      </div>

      {/* Tweets */}
      {userTweets.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-2xl font-bold mb-2">No posts yet</p>
          <p className="text-gray-500">When {isOwnProfile ? 'you post' : `@${user.handle} posts`}, it'll show here.</p>
        </div>
      ) : (
        userTweets.map(tweet => <TweetCard key={tweet.id} tweet={tweet} />)
      )}
    </div>
  );
}
