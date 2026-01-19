
export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  likes: number;
  comments: Comment[];
  timestamp: string;
  isAiGenerated?: boolean;
}

export interface Comment {
  id: string;
  author: User;
  text: string;
  timestamp: string;
}

export interface Story {
  id: string;
  user: User;
  previewImage: string;
  hasViewed: boolean;
}

export type ViewType = 'feed' | 'friends' | 'watch' | 'marketplace' | 'notifications' | 'menu';
