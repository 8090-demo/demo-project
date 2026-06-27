export default function Bookmarks() {
  return (
    <div>
      <div className="sticky top-0 bg-[#1a1a1a]/80 backdrop-blur-md z-10 border-b border-white/[0.08] px-4 py-4">
        <h1 className="font-bold text-xl text-white">Bookmarks</h1>
      </div>
      <div className="py-16 text-center px-8">
        <div className="w-16 h-16 mx-auto mb-6 bg-[#252525] rounded-2xl flex items-center justify-center">
          <svg width="32" height="32" fill="none" stroke="white" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <p className="text-2xl font-bold text-white mb-2">Save posts for later</p>
        <p className="text-[#666] max-w-xs mx-auto">Bookmark posts to easily find them again in the future.</p>
      </div>
    </div>
  );
}
