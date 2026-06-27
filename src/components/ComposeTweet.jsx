import { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ImageIcon, EmojiIcon } from './icons/Icons';

const MAX_CHARS = 280;

export default function ComposeTweet() {
  const { currentUser, postTweet } = useApp();
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [focused, setFocused] = useState(false);
  const fileRef = useRef(null);

  const remaining = MAX_CHARS - content.length;
  const canPost = content.trim().length > 0 && remaining >= 0;

  const handlePost = () => {
    if (!canPost) return;
    postTweet(content.trim(), image);
    setContent('');
    setImage(null);
    setFocused(false);
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImage(url);
  };

  const progress = Math.min((content.length / MAX_CHARS) * 100, 100);
  const strokeColor = remaining < 0 ? '#f4212e' : remaining < 20 ? '#ffd400' : '#ffffff';
  const r = 10;
  const circumference = 2 * Math.PI * r;
  const dash = (progress / 100) * circumference;

  return (
    <div className="border-b border-white/[0.08] px-4 py-3">
      <div className="flex gap-3">
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="w-10 h-10 rounded-full bg-[#2a2a2a] flex-shrink-0"
        />
        <div className="flex-1">
          <textarea
            className="w-full bg-transparent resize-none text-xl placeholder-[#555] text-white mt-2"
            placeholder="What are you building?"
            rows={focused ? 4 : 2}
            maxLength={MAX_CHARS + 50}
            value={content}
            onChange={e => setContent(e.target.value)}
            onFocus={() => setFocused(true)}
          />

          {image && (
            <div className="relative mt-2 rounded-xl overflow-hidden">
              <img src={image} alt="preview" className="max-h-64 w-full object-cover rounded-xl" />
              <button
                onClick={() => setImage(null)}
                className="absolute top-2 right-2 bg-black/70 text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-black/90 text-lg font-bold"
              >
                ×
              </button>
            </div>
          )}

          <div className={`flex items-center justify-between mt-3 pt-3 border-t border-white/[0.08] ${focused ? '' : 'hidden'}`}>
            <div className="flex items-center gap-1 text-white/60">
              <button
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
                onClick={() => fileRef.current?.click()}
              >
                <ImageIcon />
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </button>
              <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <EmojiIcon />
              </button>
            </div>

            <div className="flex items-center gap-3">
              {content.length > 0 && (
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 28 28" className="-rotate-90">
                    <circle cx="14" cy="14" r={r} fill="none" stroke="#333" strokeWidth="2.5" />
                    <circle
                      cx="14" cy="14" r={r}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="2.5"
                      strokeDasharray={`${dash} ${circumference}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  {remaining <= 20 && (
                    <span className={`absolute text-[10px] font-bold ${remaining < 0 ? 'text-red-500' : 'text-[#aaa]'}`}>
                      {remaining}
                    </span>
                  )}
                </div>
              )}
              <button
                disabled={!canPost}
                onClick={handlePost}
                className="bg-white hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed text-[#1a1a1a] font-bold px-4 py-1.5 rounded-full transition-colors text-sm"
              >
                Post
              </button>
            </div>
          </div>

          {!focused && (
            <div className="flex justify-end mt-2">
              <button
                disabled={!canPost}
                onClick={handlePost}
                className="bg-white hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed text-[#1a1a1a] font-bold px-4 py-1.5 rounded-full transition-colors text-sm"
              >
                Post
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
