
export interface User {
  _id: string;
  username: string;
  email: string;
  token?: string; 
}


export interface Todo {
  _id: string;
  title: string;
  isCompleted: boolean;
  user: User;
  likes: string[];
  dislikes: string[]; 
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  _id: string;
  username: string;
  email: string;
  token: string;
}
