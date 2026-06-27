import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import RightSidebar from './components/RightSidebar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Notifications from './pages/Notifications';
import Messages from './pages/Messages';
import Bookmarks from './pages/Bookmarks';
import Profile from './pages/Profile';
import './index.css';

function AppContent() {
  const { page } = useApp();

  const pageComponent = {
    home: <Home />,
    explore: <Explore />,
    notifications: <Notifications />,
    messages: <Messages />,
    bookmarks: <Bookmarks />,
    profile: <Profile />,
  }[page] || <Home />;

  const showRightSidebar = page !== 'messages';

  return (
    <div className="min-h-screen flex justify-center">
      <div className="flex w-full max-w-[1265px] relative">
        {/* Left sidebar spacer */}
        <div className="w-[68px] xl:w-[275px] flex-shrink-0" />

        <Sidebar />

        {/* Main content */}
        <main className={`flex-1 min-h-screen border-x border-white/[0.08] ${showRightSidebar ? 'max-w-[600px]' : 'max-w-full'}`}>
          {pageComponent}
        </main>

        {showRightSidebar && (
          <div className="hidden lg:block flex-shrink-0 w-[350px] pl-8 pt-2">
            <RightSidebar />
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
