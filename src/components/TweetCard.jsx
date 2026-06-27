import { useApp } from '../context/AppContext';
import { HeartIcon, RetweetIcon, ReplyIcon, ShareIcon, VerifiedIcon, DotsIcon } from './icons/Icons';
import { formatCount, timeAgo } from '../utils/format';

export default function TweetCard({ tweet }) {
  const { toggleLike, toggleRetweet, getUserById, navigateTo, currentUser } = useApp();

  const author = getUserById(tweet.userId);
  if (!author) return null;

  const liked = tweet.likedBy.includes(currentUser.id);
  const retweeted = tweet.retweetedBy.includes(currentUser.id);

  return (
    <article
      className="flex gap-3 px-4 py-3 border-b border-white/[0.08] hover:bg-white/[0.02] transition-colors cursor-pointer"
      onClick={() => navigateTo('profile', author.id)}
    >
      {/* Avatar */}
      <div className="flex-shrink-0" onClick={e => { e.stopPropagation(); navigateTo('profile', author.id); }}>
        <img
          src={author.avatar}
          alt={author.name}
          className="w-10 h-10 rounded-full bg-[#2a2a2a] hover:opacity-90 transition-opacity"
        />
      </div>

      <div className="flex-1 min-w-0">
        {/* Header */}
        <div className="flex items-center gap-1 flex-wrap">
          <span
            className="font-bold text-white hover:underline cursor-pointer"
            onClick={e => { e.stopPropagation(); navigateTo('profile', author.id); }}
          >
            {author.name}
          </span>
          {author.verified && <VerifiedIcon />}
          <span className="text-[#777]">@{author.handle}</span>
          <span className="text-[#777]">·</span>
          <span className="text-[#777] text-sm">{timeAgo(tweet.timestamp)}</span>
          <button
            className="ml-auto text-[#777] hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            onClick={e => e.stopPropagation()}
          >
            <DotsIcon />
          </button>
        </div>

        {/* Content */}
        <p className="mt-1 text-[15px] leading-normal whitespace-pre-wrap break-words text-[#e8e8e8]">{tweet.content}</p>

        {/* Image */}
        {tweet.image && (
          <div className="mt-3 rounded-xl overflow-hidden border border-white/10">
            <img src={tweet.image} alt="tweet media" className="w-full max-h-80 object-cover" />
          </div>
        )}

        {/* Actions */}
        <div
          className="flex items-center gap-6 mt-3 -ml-2"
          onClick={e => e.stopPropagation()}
        >
          <ActionBtn
            icon={<ReplyIcon />}
            count={tweet.replies}
            hoverColor="hover:text-white hover:bg-white/10"
          />
          <ActionBtn
            icon={<RetweetIcon />}
            count={tweet.retweets}
            active={retweeted}
            activeColor="text-green-400"
            hoverColor="hover:text-green-400 hover:bg-green-400/10"
            onClick={() => toggleRetweet(tweet.id)}
          />
          <ActionBtn
            icon={<HeartIcon filled={liked} />}
            count={tweet.likes}
            active={liked}
            activeColor="text-pink-500"
            hoverColor="hover:text-pink-500 hover:bg-pink-500/10"
            onClick={() => toggleLike(tweet.id)}
          />
          <ActionBtn
            icon={<ShareIcon />}
            hoverColor="hover:text-white hover:bg-white/10"
          />
        </div>
      </div>
    </article>
  );
}

function ActionBtn({ icon, count, active, activeColor, hoverColor, onClick }) {
  return (
    <button
      className={`flex items-center gap-1.5 text-[#777] transition-colors rounded-full p-2 ${hoverColor} ${active ? activeColor : ''}`}
      onClick={onClick}
    >
      {icon}
      {count !== undefined && (
        <span className="text-sm">{formatCount(count)}</span>
      )}
    </button>
  );
}
