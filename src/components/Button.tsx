// src/components/Button.tsx

interface ButtonProps {
	children: React.ReactNode;
	onClick?: () => void;
	variant?: 'primary' | 'secondary' | 'danger';
	disabled?: boolean;
}

export const Button = ({
	children,
	onClick,
	variant = 'primary',
	disabled = false,
}: ButtonProps) => {
	const styles = {
		primary: {
			bg: '#667eea',
			hover: '#5568d3',
			text: 'white',
		},
		secondary: {
			bg: '#718096',
			hover: '#4a5568',
			text: 'white',
		},
		danger: {
			bg: '#f56565',
			hover: '#e53e3e',
			text: 'white',
		},
	};

	const style = styles[variant];

	return (
		<button
			onClick={onClick}
			disabled={disabled}
			style={{
				padding: '10px 20px',
				fontSize: '16px',
				fontWeight: '600',
				cursor: disabled ? 'not-allowed' : 'pointer',
				backgroundColor: disabled ? '#e2e8f0' : style.bg,
				color: disabled ? '#a0aec0' : style.text,
				border: 'none',
				borderRadius: '6px',
				transition: 'all 0.2s',
				opacity: disabled ? 0.6 : 1,
			}}
			onMouseEnter={(e) => {
				if (!disabled) {
					e.currentTarget.style.backgroundColor = style.hover;
				}
			}}
			onMouseLeave={(e) => {
				if (!disabled) {
					e.currentTarget.style.backgroundColor = style.bg;
				}
			}}
		>
			{children}
		</button>
	);
};
