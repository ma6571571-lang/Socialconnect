
import React, { useState } from 'react';
import { Image, Video, Smile } from 'lucide-react';

interface CreatePostProps {
  onSubmit: (content: string) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onSubmit }) => {
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    if (content.trim()) {
      onSubmit(content);
      setContent('');
    }
  };

  return (
    <div className="bg-white p-4 shrink-0 shadow-sm">
      <div className="flex items-center space-x-3">
        <img 
          src="https://picsum.photos/seed/me/100/100" 
          alt="User" 
          className="w-10 h-10 rounded-full" 
        />
        <div className="flex-1">
          <input
            type="text"
            placeholder="What's on your mind?"
            className="w-full bg-transparent outline-none text-base placeholder:text-gray-500"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>
        {content && (
          <button 
            onClick={handleSubmit}
            className="text-[#1877F2] font-semibold text-sm px-3 py-1 bg-blue-50 rounded-full"
          >
            Post
          </button>
        )}
      </div>
      
      <div className="h-[1px] bg-gray-100 my-3"></div>
      
      <div className="flex items-center justify-between">
        <button className="flex items-center space-x-2 flex-1 justify-center py-1 hover:bg-gray-100 rounded-md transition-colors">
          <Video className="w-5 h-5 text-red-500" />
          <span className="text-xs font-semibold text-gray-600">Live</span>
        </button>
        <div className="w-[1px] h-4 bg-gray-200"></div>
        <button className="flex items-center space-x-2 flex-1 justify-center py-1 hover:bg-gray-100 rounded-md transition-colors">
          <Image className="w-5 h-5 text-green-500" />
          <span className="text-xs font-semibold text-gray-600">Photo</span>
        </button>
        <div className="w-[1px] h-4 bg-gray-200"></div>
        <button className="flex items-center space-x-2 flex-1 justify-center py-1 hover:bg-gray-100 rounded-md transition-colors">
          <Smile className="w-5 h-5 text-yellow-500" />
          <span className="text-xs font-semibold text-gray-600">Feeling</span>
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
