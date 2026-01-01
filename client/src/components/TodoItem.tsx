
import { FaThumbsUp, FaThumbsDown, FaTrash, FaCheck, FaUndo } from 'react-icons/fa';
import type { Todo, User } from '../types';

interface TodoItemProps {
  todo: Todo;
  currentUser: User | null;
  onToggle: (id: string, status: boolean) => void;
  onDelete: (id: string) => void;
  onLike: (id: string) => void;
  onDislike: (id: string) => void;
}

const TodoItem = ({ todo, currentUser, onToggle, onDelete, onLike, onDislike }: TodoItemProps) => {
  const isOwner = currentUser?._id === todo.user._id;
  const isLiked = todo.likes.includes(currentUser?._id || '');
  const isDisliked = todo.dislikes.includes(currentUser?._id || '');

  return (
    <div className={`p-4 mb-3 bg-white border rounded shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${todo.isCompleted ? 'opacity-75 bg-gray-50' : ''}`}>
      <div className="flex-1">
        <div className="flex items-center gap-2">
            <h3 className={`text-lg font-medium ${todo.isCompleted ? 'line-through text-gray-500' : 'text-gray-800'}`}>
            {todo.title}
            </h3>
            {todo.isCompleted && <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Done</span>}
        </div>
        <p className="text-xs text-gray-500 mt-1">
          by <span className="font-semibold">{todo.user.username}</span> • {new Date(todo.createdAt).toLocaleDateString()}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <button 
            onClick={() => onLike(todo._id)}
            className={`flex items-center gap-1 px-2 py-1 text-sm rounded transition-colors ${isLiked ? 'text-blue-600 font-bold bg-white shadow-sm' : 'text-gray-500 hover:text-blue-600'}`}
          >
            <FaThumbsUp />
            <span>{todo.likes.length}</span>
          </button>
          <div className="w-px h-4 bg-gray-300"></div>
          <button 
            onClick={() => onDislike(todo._id)}
            className={`flex items-center gap-1 px-2 py-1 text-sm rounded transition-colors ${isDisliked ? 'text-red-600 font-bold bg-white shadow-sm' : 'text-gray-500 hover:text-red-600'}`}
          >
            <FaThumbsDown />
            <span>{todo.dislikes.length}</span>
          </button>
        </div>
        {isOwner && (
          <div className="flex items-center gap-2 ml-2">
            <button
              onClick={() => onToggle(todo._id, todo.isCompleted)}
              className={`p-2 rounded-full transition-colors ${todo.isCompleted ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' : 'bg-green-100 text-green-600 hover:bg-green-200'}`}
              title={todo.isCompleted ? "Mark Undone" : "Mark Done"}
            >
              {todo.isCompleted ? <FaUndo size={14} /> : <FaCheck size={14} />}
            </button>
            
            <button
              onClick={() => onDelete(todo._id)}
              className="p-2 text-red-500 transition-colors bg-red-50 rounded-full hover:bg-red-100"
              title="Delete"
            >
              <FaTrash size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoItem;