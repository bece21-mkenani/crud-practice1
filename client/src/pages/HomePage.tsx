import { useAuth } from '../context/AuthContext';
import { useTodos } from '../hooks/useTodos';
import TodoItem from '../components/TodoItem';
import AddTodo from '../components/AddTodo';
import { FaSignOutAlt } from 'react-icons/fa';

const HomePage = () => {
  const { user, logout } = useAuth();
  const { 
    todos, 
    loading, 
    error, 
    addTodo, 
    removeTodo, 
    toggleStatus, 
    handleLike, 
    handleDislike 
  } = useTodos();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container px-4 py-4 mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Todo App</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600 hidden sm:block">Welcome, <b>{user?.username}</b></span>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 border border-red-200 rounded hover:bg-red-50 transition-colors"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-3xl px-4 py-8 mx-auto">
        <AddTodo onAdd={addTodo} />

        {error && (
          <div className="p-4 mb-4 text-red-700 bg-red-100 rounded border-l-4 border-red-500">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading your tasks...</div>
        ) : (
          <div className="space-y-2">
            {todos.length === 0 ? (
              <div className="text-center py-10 text-gray-400 bg-white rounded-lg border border-dashed border-gray-300">
                <p>No todos yet. Start by adding one!</p>
              </div>
            ) : (
              todos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  currentUser={user}
                  onToggle={toggleStatus}
                  onDelete={removeTodo}
                  onLike={handleLike}
                  onDislike={handleDislike}
                />
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;