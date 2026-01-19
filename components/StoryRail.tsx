
import React from 'react';
import { Plus } from 'lucide-react';

const StoryRail: React.FC = () => {
  const stories = [
    { id: '1', name: 'Alice', avatar: 'https://picsum.photos/seed/alice/100/100', image: 'https://picsum.photos/seed/st1/200/300' },
    { id: '2', name: 'Bob', avatar: 'https://picsum.photos/seed/bob/100/100', image: 'https://picsum.photos/seed/st2/200/300' },
    { id: '3', name: 'Charlie', avatar: 'https://picsum.photos/seed/charlie/100/100', image: 'https://picsum.photos/seed/st3/200/300' },
    { id: '4', name: 'Diana', avatar: 'https://picsum.photos/seed/diana/100/100', image: 'https://picsum.photos/seed/st4/200/300' },
  ];

  return (
    <div className="bg-white mt-2 p-3 overflow-x-auto hide-scrollbar flex space-x-2">
      {/* Create Story */}
      <div className="relative w-24 h-40 flex-shrink-0 rounded-xl overflow-hidden shadow-sm border border-gray-100 group">
        <img 
          src="https://picsum.photos/seed/me/200/300" 
          alt="My Story" 
          className="w-full h-2/3 object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-white flex flex-col items-center">
          <div className="absolute -top-4 bg-[#1877F2] p-1 rounded-full border-4 border-white">
            <Plus className="w-5 h-5 text-white" />
          </div>
          <span className="mt-4 text-[11px] font-semibold">Create story</span>
        </div>
      </div>

      {/* Other Stories */}
      {stories.map(story => (
        <div key={story.id} className="relative w-24 h-40 flex-shrink-0 rounded-xl overflow-hidden shadow-sm border border-gray-100 group">
          <img 
            src={story.image} 
            alt={story.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent pointer-events-none"></div>
          <div className="absolute top-2 left-2 ring-2 ring-[#1877F2] rounded-full p-0.5 bg-white">
            <img src={story.avatar} alt={story.name} className="w-8 h-8 rounded-full object-cover" />
          </div>
          <span className="absolute bottom-2 left-2 text-white text-[11px] font-semibold drop-shadow-md">{story.name}</span>
        </div>
      ))}
    </div>
  );
};

export default StoryRail;
