import { api } from './axios';
import type { UsersResponse, UserResponse, UpdateUserData, UpdateUserResponse } from '../types/user';

export const getUsers = async (page: number = 1): Promise<UsersResponse> => {
  const response = await api.get<UsersResponse>('/users', {
    params: { page }
  });
  console.log('Fetched users:', response.data.data.length);
  return response.data;
};

export const getUserById = async (id: string): Promise<UserResponse> => {
  const response = await api.get<UserResponse>(`/users/${id}`);
  return response.data;
};

// reqres.in не сохраняет изменения, но возвращает успех
export const updateUser = async (
  id: string,
  data: UpdateUserData
): Promise<UpdateUserResponse> => {
  const response = await api.put<UpdateUserData>(`/users/${id}`, data);
  return {
    ...response.data,
    updatedAt: new Date().toISOString(),
  };
};

