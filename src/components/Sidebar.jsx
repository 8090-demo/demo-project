import { useApp } from '../context/AppContext';
import {
  Logo8090, HomeIcon, ExploreIcon, NotificationIcon,
  MessagesIcon, BookmarkIcon, ProfileIcon, MoreIcon,
} from './icons/Icons';

const navItems = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'explore', label: 'Explore', Icon: ExploreIcon },
  { id: 'notifications', label: 'Notifications', Icon: NotificationIcon },
  { id: 'messages', label: 'Messages', Icon: MessagesIcon },
  { id: 'bookmarks', label: 'Bookmarks', Icon: BookmarkIcon },
  { id: 'profile', label: 'Profile', Icon: ProfileIcon },
];

export default function Sidebar() {
  const { page, navigateTo, currentUser, notifications } = useApp();

  return (
    <aside className="fixed top-0 left-0 h-screen flex flex-col items-end pr-2 xl:pr-0 xl:items-start" style={{ width: '275px' }}>
      <div className="flex flex-col h-full py-2 xl:px-4 w-full items-center xl:items-start">
        {/* Logo */}
        <button
          onClick={() => navigateTo('home')}
          className="p-3 rounded-full hover:bg-white/10 transition-colors mb-1"
        >
          <Logo8090 />
        </button>

        {/* Nav */}
        <nav className="flex flex-col gap-0.5 w-full">
          {navItems.map(({ id, label, Icon }) => {
            const active = page === id || (id === 'profile' && page === 'profile');
            return (
              <button
                key={id}
                onClick={() => navigateTo(id, id === 'profile' ? currentUser.id : null)}
                className={`flex items-center gap-4 px-3 py-3 rounded-full transition-colors text-left w-full xl:w-auto hover:bg-white/10 ${active ? 'font-bold text-white' : 'text-[#a0a0a0]'}`}
              >
                <span className="relative">
                  <Icon filled={active} />
                  {id === 'notifications' && notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-white text-[#1a1a1a] text-xs w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">
                      {notifications.length > 9 ? '9+' : notifications.length}
                    </span>
                  )}
                </span>
                <span className="hidden xl:inline text-xl">{label}</span>
              </button>
            );
          })}

          {/* Post button */}
          <button
            onClick={() => navigateTo('home')}
            className="mt-4 bg-white hover:bg-gray-200 text-[#1a1a1a] font-bold py-3 px-5 rounded-full transition-colors xl:w-full hidden xl:block"
          >
            Post
          </button>
          <button
            onClick={() => navigateTo('home')}
            className="mt-4 bg-white hover:bg-gray-200 text-[#1a1a1a] font-bold p-3 rounded-full transition-colors xl:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
          </button>
        </nav>

        {/* User account */}
        <div className="mt-auto mb-2 flex items-center gap-3 p-3 rounded-full hover:bg-white/10 cursor-pointer transition-colors w-full">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-10 h-10 rounded-full bg-[#2a2a2a]"
          />
          <div className="hidden xl:block flex-1 min-w-0">
            <div className="font-bold text-sm truncate text-white">{currentUser.name}</div>
            <div className="text-[#777] text-sm truncate">@{currentUser.handle}</div>
          </div>
          <span className="hidden xl:block text-[#777] ml-auto">
            <MoreIcon />
          </span>
        </div>
      </div>
    </aside>
  );
}
