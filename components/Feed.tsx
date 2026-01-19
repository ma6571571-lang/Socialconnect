
import React from 'react';
import PostCard from './PostCard';
import { Post } from '../types';

interface FeedProps {
  posts: Post[];
  isLoading: boolean;
  onLoadMore: () => void;
}

const Feed: React.FC<FeedProps> = ({ posts, isLoading, onLoadMore }) => {
  return (
    <div className="pb-20">
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
      
      <div className="p-6 flex flex-col items-center justify-center">
        {isLoading ? (
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 border-4 border-[#1877F2] border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-2 text-xs text-gray-500 font-medium">AI is generating more posts for you...</p>
          </div>
        ) : (
          <button 
            onClick={onLoadMore}
            className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
          >
            Show more posts
          </button>
        )}
      </div>
    </div>
  );
};

export default Feed;
