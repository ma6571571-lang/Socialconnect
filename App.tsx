
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StoryRail from './components/StoryRail';
import Feed from './components/Feed';
import CreatePost from './components/CreatePost';
import BottomNav from './components/BottomNav';
import { ViewType, Post } from './types';
import { generateFeedPosts } from './services/gemini';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('feed');
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAiPosts = async () => {
    setIsLoading(true);
    const aiPostsData = await generateFeedPosts(5);
    const formattedPosts: Post[] = aiPostsData.map((p: any, index: number) => ({
      id: `ai-${Date.now()}-${index}`,
      author: {
        id: `user-${index}`,
        name: p.authorName,
        avatar: `https://picsum.photos/seed/${p.authorName}/100/100`
      },
      content: p.content,
      image: Math.random() > 0.4 ? `https://picsum.photos/seed/${p.content.substring(0, 10)}/600/400` : undefined,
      likes: p.likes || Math.floor(Math.random() * 500),
      comments: [],
      timestamp: 'Just now',
      isAiGenerated: true
    }));
    
    setPosts(prev => [...prev, ...formattedPosts]);
    setIsLoading(false);
  };

  useEffect(() => {
    // Initial dummy post
    const initialPost: Post = {
      id: '1',
      author: {
        id: 'me',
        name: 'John Doe',
        avatar: 'https://picsum.photos/seed/me/100/100'
      },
      content: 'Hello everyone! I am excited to share this new Facebook clone built with React and Gemini API. #SocialConnect #Coding',
      image: 'https://picsum.photos/seed/react/600/400',
      likes: 124,
      comments: [],
      timestamp: '2h'
    };
    setPosts([initialPost]);
    fetchAiPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreatePost = (content: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      author: {
        id: 'me',
        name: 'John Doe',
        avatar: 'https://picsum.photos/seed/me/100/100'
      },
      content,
      likes: 0,
      comments: [],
      timestamp: 'Just now'
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl overflow-hidden relative border-x border-gray-200">
      <Header />
      
      <main className="flex-1 overflow-y-auto hide-scrollbar bg-gray-200">
        {activeView === 'feed' && (
          <>
            <CreatePost onSubmit={handleCreatePost} />
            <StoryRail />
            <Feed posts={posts} isLoading={isLoading} onLoadMore={fetchAiPosts} />
          </>
        )}
        
        {activeView !== 'feed' && (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 bg-white">
            <p className="text-lg font-medium">View: {activeView.toUpperCase()}</p>
            <p className="text-sm">Feature coming soon...</p>
          </div>
        )}
      </main>

      <BottomNav activeView={activeView} onViewChange={setActiveView} />
    </div>
  );
};

export default App;
