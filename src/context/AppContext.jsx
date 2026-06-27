import { createContext, useContext, useState, useCallback } from 'react';
import { initialTweets, currentUser, users } from '../data/initialData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [tweets, setTweets] = useState(initialTweets);
  const [page, setPage] = useState('home');
  const [profileUserId, setProfileUserId] = useState(null);
  const [following, setFollowing] = useState(new Set(['u1', 'u2', 'u3']));
  const [notifications, setNotifications] = useState([]);

  const postTweet = useCallback((content, image = null) => {
    const newTweet = {
      id: `t${Date.now()}`,
      userId: currentUser.id,
      content,
      timestamp: new Date().toISOString(),
      likes: 0,
      retweets: 0,
      replies: 0,
      likedBy: [],
      retweetedBy: [],
      image,
    };
    setTweets(prev => [newTweet, ...prev]);
    setNotifications(prev => [
      { id: `n${Date.now()}`, type: 'tweet', text: 'Your tweet was posted!', time: new Date().toISOString() },
      ...prev,
    ]);
  }, []);

  const toggleLike = useCallback((tweetId) => {
    setTweets(prev => prev.map(t => {
      if (t.id !== tweetId) return t;
      const liked = t.likedBy.includes(currentUser.id);
      return {
        ...t,
        likes: liked ? t.likes - 1 : t.likes + 1,
        likedBy: liked
          ? t.likedBy.filter(id => id !== currentUser.id)
          : [...t.likedBy, currentUser.id],
      };
    }));
  }, []);

  const toggleRetweet = useCallback((tweetId) => {
    setTweets(prev => prev.map(t => {
      if (t.id !== tweetId) return t;
      const retweeted = t.retweetedBy.includes(currentUser.id);
      return {
        ...t,
        retweets: retweeted ? t.retweets - 1 : t.retweets + 1,
        retweetedBy: retweeted
          ? t.retweetedBy.filter(id => id !== currentUser.id)
          : [...t.retweetedBy, currentUser.id],
      };
    }));
  }, []);

  const toggleFollow = useCallback((userId) => {
    setFollowing(prev => {
      const next = new Set(prev);
      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
      }
      return next;
    });
  }, []);

  const navigateTo = useCallback((pg, userId = null) => {
    setPage(pg);
    setProfileUserId(userId);
  }, []);

  const getUserById = useCallback((id) => {
    if (id === currentUser.id) return currentUser;
    return users.find(u => u.id === id) || null;
  }, []);

  return (
    <AppContext.Provider value={{
      tweets,
      page,
      profileUserId,
      following,
      notifications,
      currentUser,
      users,
      postTweet,
      toggleLike,
      toggleRetweet,
      toggleFollow,
      navigateTo,
      getUserById,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
