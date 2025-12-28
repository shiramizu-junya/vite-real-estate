// src/api/client.ts

const API_URL = import.meta.env.VITE_API_URL;
const isDev = import.meta.env.DEV;

/**
 * API呼び出しの基本クライアント
 */
export const apiClient = {
	/**
	 * GETリクエスト
	 */
	get: async <T>(endpoint: string): Promise<T> => {
		// 開発環境ではプロキシ経由、本番では直接呼ぶ
		const url = isDev ? `/api${endpoint}` : `${API_URL}${endpoint}`;

		const response = await fetch(url);

		if (!response.ok) {
			throw new Error(`API Error: ${response.status}`);
		}

		return response.json();
	},

	/**
	 * POSTリクエスト
	 */
	post: async <T>(endpoint: string, data: unknown): Promise<T> => {
		const url = isDev ? `/api${endpoint}` : `${API_URL}${endpoint}`;

		const response = await fetch(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(data),
		});

		if (!response.ok) {
			throw new Error(`API Error: ${response.status}`);
		}

		return response.json();
	},
};
