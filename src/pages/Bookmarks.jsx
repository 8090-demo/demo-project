export default function Bookmarks() {
  return (
    <div>
      <div className="sticky top-0 bg-black/80 backdrop-blur-md z-10 border-b border-white/10 px-4 py-4">
        <h1 className="font-bold text-xl">Bookmarks</h1>
      </div>
      <div className="py-16 text-center">
        <div className="text-5xl mb-4">🔖</div>
        <p className="text-2xl font-bold mb-2">Save posts for later</p>
        <p className="text-gray-500 max-w-xs mx-auto">Bookmark posts to easily find them again in the future.</p>
      </div>
    </div>
  );
}
