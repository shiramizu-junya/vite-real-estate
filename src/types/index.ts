// src/types/index.ts

/**
 * ユーザー情報
 */
export interface User {
	id: number;
	name: string;
	email: string;
}

/**
 * 不動産物件情報
 */
export interface Property {
	id: number;
	name: string;
	price: number;
	area: number;
	address?: string;
	imageUrl?: string;
}

/**
 * API レスポンスの共通型
 */
export interface ApiResponse<T> {
	data: T;
	status: number;
	message?: string;
}
