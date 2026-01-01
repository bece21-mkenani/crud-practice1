import { useState, useEffect, useCallback } from 'react';
import * as todoApi from '../api/todo.api';
import type { Todo } from '../types';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTodos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await todoApi.fetchTodos();
      setTodos(data);
      setError(null);
    } catch {
      setError('Failed to load todos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const addTodo = async (title: string) => {
    try {
      const newTodo = await todoApi.createTodo(title);
      setTodos((prev) => [newTodo, ...prev]); 
    } catch {
      setError('Failed to create todo');
    }
  };

  const removeTodo = async (id: string) => {
    try {
      setTodos((prev) => prev.filter((t) => t._id !== id));
      await todoApi.deleteTodo(id);
    } catch {
      setError('Failed to delete todo');
      loadTodos();
    }
  };

  const toggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      setTodos((prev) =>
        prev.map((t) => (t._id === id ? { ...t, isCompleted: !currentStatus } : t))
      );
      await todoApi.updateTodo(id, { isCompleted: !currentStatus });
    } catch {
      setError('Failed to update status');
      loadTodos();
    }
  };

  const handleLike = async (id: string) => {
    try {
      const updatedTodo = await todoApi.likeTodo(id);
      setTodos((prev) => prev.map((t) => (t._id === id ? updatedTodo : t)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDislike = async (id: string) => {
    try {
      const updatedTodo = await todoApi.dislikeTodo(id);
      setTodos((prev) => prev.map((t) => (t._id === id ? updatedTodo : t)));
    } catch (err) {
      console.error(err);
    }
  };

  return {
    todos,
    loading,
    error,
    addTodo,
    removeTodo,
    toggleStatus,
    handleLike,
    handleDislike,
    refresh: loadTodos,
  };
};