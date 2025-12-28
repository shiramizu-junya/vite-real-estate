// src/api/users.ts

import { apiClient } from '@api/client';
import type { User } from '@/types';

/**
 * ユーザー関連のAPI
 */
export const usersApi = {
	getAll: () => apiClient.get<User[]>('/users'),
	getById: (id: number) => apiClient.get<User>(`/users/${id}`),
};
