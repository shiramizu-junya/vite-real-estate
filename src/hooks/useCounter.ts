// src/hooks/useCounter.ts

import { useState } from 'react';

export const useCounter = (initialValue = 0) => {
	const [count, setCount] = useState(initialValue);

	const increment = () => setCount((c) => c + 1);
	const decrement = () => setCount((c) => c - 1);
	const reset = () => setCount(initialValue);
	const set = (value: number) => setCount(value);

	return {
		count,
		increment,
		decrement,
		reset,
		set,
	};
};
