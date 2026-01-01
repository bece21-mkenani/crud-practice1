import type { Todo } from '../types';
import apiClient from './client';


export const fetchTodos = async () => {
  const response = await apiClient.get<Todo[]>('/todos');
  return response.data;
};

export const createTodo = async (title: string) => {

  const response = await apiClient.post<Todo>('/todos', { title });
  return response.data;
};


export const updateTodo = async (id: string, data: Partial<Todo>) => {
  const response = await apiClient.put<Todo>(`/todos/${id}`, data);
  return response.data;
};

export const deleteTodo = async (id: string) => {
  const response = await apiClient.delete<{ message: string }>(`/todos/${id}`);
  return response.data;
};

export const likeTodo = async (id: string) => {
  const response = await apiClient.patch<Todo>(`/todos/${id}/like`);
  return response.data;
};

export const dislikeTodo = async (id: string) => {
  const response = await apiClient.patch<Todo>(`/todos/${id}/dislike`);
  return response.data;
};