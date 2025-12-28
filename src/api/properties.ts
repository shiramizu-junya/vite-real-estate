// src/api/properties.ts

import { apiClient } from '@api/client';
import type { Property } from '@/types';

/**
 * 物件関連のAPI
 */
export const propertiesApi = {
	getAll: () => apiClient.get<Property[]>('/properties'),
	getById: (id: number) => apiClient.get<Property>(`/properties/${id}`),
};
