// src/App.tsx
import { useEffect, useState } from 'react';
import { Button } from '@components/Button';
import { useCounter } from '@hooks/useCounter';
import { formatDate, formatPrice, formatArea } from '@utils/format';
import { usersApi } from '@api/users';
import { propertiesApi } from '@api/properties';
import type { User, Property } from '@/types';
import './App.css';

function App() {
	const [users, setUsers] = useState<User[]>([]);
	const [properties, setProperties] = useState<Property[]>([]);
	const [loading, setLoading] = useState(true);
	const { count, increment, decrement, reset } = useCounter(0);

	const env = import.meta.env;
	const showDebug = env.VITE_DEBUG === 'true';

	useEffect(() => {
		Promise.all([usersApi.getAll(), propertiesApi.getAll()])
			.then(([usersData, propertiesData]) => {
				setUsers(usersData);
				setProperties(propertiesData);
				setLoading(false);
			})
			.catch((err) => {
				console.error('エラー:', err);
				setLoading(false);
			});
	}, []);

	return (
		<div
			style={{
				padding: '20px',
				maxWidth: '1200px',
				margin: '0 auto',
				fontFamily: 'system-ui, -apple-system, sans-serif',
			}}
		>
			{/* ヘッダー */}
			<div
				style={{
					background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
					color: 'white',
					padding: '30px',
					borderRadius: '10px',
					marginBottom: '30px',
				}}
			>
				<h1 style={{ margin: '0 0 10px 0' }}>{env.VITE_APP_NAME}</h1>
				<h2 style={{ margin: 0, fontWeight: 'normal' }}>{env.VITE_ENV_NAME}</h2>
			</div>

			{/* エイリアス動作確認 */}
			{showDebug && (
				<div
					style={{
						background: '#e3f2fd',
						padding: '20px',
						borderRadius: '8px',
						marginBottom: '30px',
					}}
				>
					<h3 style={{ marginTop: 0 }}>📦 エイリアス動作確認</h3>
					<ul style={{ textAlign: 'left', margin: 0 }}>
						<li>
							<code>@components/Button</code> → Buttonコンポーネント
						</li>
						<li>
							<code>@hooks/useCounter</code> → useCounterフック
						</li>
						<li>
							<code>@utils/format</code> → フォーマット関数
						</li>
						<li>
							<code>@api/users</code> → ユーザーAPI
						</li>
						<li>
							<code>@api/properties</code> → 物件API
						</li>
						<li>
							<code>@types</code> → 型定義
						</li>
					</ul>
				</div>
			)}

			{/* カウンターデモ */}
			<section
				style={{
					background: 'white',
					padding: '20px',
					borderRadius: '8px',
					marginBottom: '30px',
					boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
				}}
			>
				<h3>🔢 カウンターデモ</h3>
				<div style={{ fontSize: '24px', margin: '20px 0' }}>
					カウント: <strong>{count}</strong>
				</div>
				<div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
					<Button onClick={increment}>+1</Button>
					<Button onClick={decrement} variant="secondary">
						-1
					</Button>
					<Button onClick={reset} variant="danger">
						リセット
					</Button>
				</div>
				<p style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
					今日: {formatDate(new Date())}
				</p>
			</section>

			{/* 物件一覧 */}
			<section
				style={{
					background: 'white',
					padding: '20px',
					borderRadius: '8px',
					marginBottom: '30px',
					boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
				}}
			>
				<h3>🏠 物件一覧</h3>
				{loading ? (
					<p>読み込み中...</p>
				) : (
					<div
						style={{
							display: 'grid',
							gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
							gap: '20px',
							marginTop: '20px',
						}}
					>
						{properties.map((property) => (
							<div
								key={property.id}
								style={{
									border: '1px solid #e2e8f0',
									borderRadius: '8px',
									padding: '20px',
									background: '#f7fafc',
								}}
							>
								<h4 style={{ margin: '0 0 10px 0' }}>{property.name}</h4>
								<p
									style={{
										margin: '5px 0',
										fontSize: '18px',
										fontWeight: 'bold',
										color: '#667eea',
									}}
								>
									{formatPrice(property.price)}
								</p>
								<p style={{ margin: '5px 0', color: '#718096' }}>{formatArea(property.area)}</p>
							</div>
						))}
					</div>
				)}
			</section>

			{/* ユーザー一覧 */}
			<section
				style={{
					background: 'white',
					padding: '20px',
					borderRadius: '8px',
					boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
				}}
			>
				<h3>👥 ユーザー一覧</h3>
				{loading ? (
					<p>読み込み中...</p>
				) : (
					<table
						style={{
							width: '100%',
							borderCollapse: 'collapse',
							marginTop: '20px',
						}}
					>
						<thead>
							<tr style={{ background: '#667eea', color: 'white' }}>
								<th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
								<th style={{ padding: '12px', textAlign: 'left' }}>名前</th>
								<th style={{ padding: '12px', textAlign: 'left' }}>メール</th>
							</tr>
						</thead>
						<tbody>
							{users.map((user, index) => (
								<tr
									key={user.id}
									style={{
										background: index % 2 === 0 ? '#f8f9fa' : 'white',
									}}
								>
									<td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{user.id}</td>
									<td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{user.name}</td>
									<td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{user.email}</td>
								</tr>
							))}
						</tbody>
					</table>
				)}
			</section>
		</div>
	);
}

export default App;
