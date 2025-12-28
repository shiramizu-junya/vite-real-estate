// src/utils/format.ts

/**
 * 日付を日本語形式でフォーマット
 */
export const formatDate = (date: Date): string => {
	return date.toLocaleDateString('ja-JP', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		weekday: 'long',
	});
};

/**
 * 数値をカンマ区切りでフォーマット
 */
export const formatNumber = (num: number): string => {
	return num.toLocaleString('ja-JP');
};

/**
 * 価格を日本円形式でフォーマット
 */
export const formatPrice = (price: number): string => {
	return `¥${formatNumber(price)}`;
};

/**
 * 面積をフォーマット
 */
export const formatArea = (area: number): string => {
	return `${formatNumber(area)}㎡`;
};
