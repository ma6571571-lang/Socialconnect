
import React, { useState } from 'react';
import { ThumbsUp, MessageSquare, Share2, MoreHorizontal, X, Sparkles } from 'lucide-react';
import { Post, Comment } from '../types';
import { generateSmartComment } from '../services/gemini';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState<Comment[]>(post.comments);
  const [isAiCommenting, setIsAiCommenting] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(prev => prev - 1);
    } else {
      setLikes(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleAiComment = async () => {
    if (isAiCommenting) return;
    setIsAiCommenting(true);
    const aiText = await generateSmartComment(post.content);
    const newComment: Comment = {
      id: `ai-comment-${Date.now()}`,
      author: {
        id: 'ai-bot',
        name: 'AI Friend',
        avatar: 'https://picsum.photos/seed/ai-bot/100/100'
      },
      text: aiText,
      timestamp: 'Just now'
    };
    setComments([newComment, ...comments]);
    setIsAiCommenting(false);
  };

  return (
    <div className="bg-white mt-2 shadow-sm">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-3">
          <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full object-cover" />
          <div>
            <div className="flex items-center space-x-1">
              <h3 className="font-semibold text-sm leading-tight">{post.author.name}</h3>
              {post.isAiGenerated && (
                <Sparkles className="w-3 h-3 text-purple-500" title="AI Generated" />
              )}
            </div>
            <p className="text-xs text-gray-500 font-medium">{post.timestamp} • 🌎</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button className="p-1 hover:bg-gray-100 rounded-full text-gray-500">
            <MoreHorizontal className="w-5 h-5" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded-full text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-3 pb-2">
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Post Image */}
      {post.image && (
        <div className="bg-gray-100 border-y border-gray-100 overflow-hidden">
          <img src={post.image} alt="Post content" className="w-full object-contain max-h-[500px]" />
        </div>
      )}

      {/* Post Stats */}
      <div className="px-3 py-2 flex items-center justify-between text-xs text-gray-500 border-b border-gray-100">
        <div className="flex items-center space-x-1">
          <div className="flex -space-x-1">
            <div className="bg-[#1877F2] rounded-full p-0.5 border border-white">
              <ThumbsUp className="w-2 h-2 text-white fill-current" />
            </div>
          </div>
          <span>{likes}</span>
        </div>
        <div className="flex space-x-3">
          <span>{comments.length} comments</span>
          <span>12 shares</span>
        </div>
      </div>

      {/* Post Actions */}
      <div className="flex items-center justify-between px-1 py-1">
        <button 
          onClick={handleLike}
          className={`flex items-center space-x-2 flex-1 justify-center py-2 rounded-md transition-colors ${isLiked ? 'text-[#1877F2]' : 'text-gray-600'} hover:bg-gray-100`}
        >
          <ThumbsUp className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          <span className="text-sm font-medium">Like</span>
        </button>
        <button 
          onClick={handleAiComment}
          className="flex items-center space-x-2 flex-1 justify-center py-2 rounded-md transition-colors text-gray-600 hover:bg-gray-100 relative"
          disabled={isAiCommenting}
        >
          {isAiCommenting ? (
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-[#1877F2] border-t-transparent"></div>
          ) : (
            <>
              <MessageSquare className="w-5 h-5" />
              <span className="text-sm font-medium">Comment</span>
            </>
          )}
        </button>
        <button className="flex items-center space-x-2 flex-1 justify-center py-2 rounded-md transition-colors text-gray-600 hover:bg-gray-100">
          <Share2 className="w-5 h-5" />
          <span className="text-sm font-medium">Share</span>
        </button>
      </div>

      {/* Comments Preview */}
      {comments.length > 0 && (
        <div className="bg-gray-50 px-3 py-2 space-y-2 border-t border-gray-100">
          {comments.map(comment => (
            <div key={comment.id} className="flex space-x-2 group">
              <img src={comment.author.avatar} alt={comment.author.name} className="w-8 h-8 rounded-full flex-shrink-0" />
              <div className="bg-gray-200 rounded-2xl px-3 py-1.5 flex-1 relative">
                <p className="text-xs font-bold">{comment.author.name}</p>
                <p className="text-xs">{comment.text}</p>
                {comment.author.id === 'ai-bot' && (
                  <Sparkles className="absolute -right-1 -top-1 w-3 h-3 text-purple-400 opacity-50" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostCard;
