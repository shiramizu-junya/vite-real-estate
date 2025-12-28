// src/App.tsx
import { useEffect, useState } from 'react';
import './App.css';

interface User {
	id: number;
	name: string;
	email: string;
}

function App() {
	const [users, setUsers] = useState<User[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		console.log('🔄 APIを呼び出します: /api/users');

		fetch('/api/users')
			.then((res) => {
				console.log('✅ レスポンス:', res.status);
				return res.json();
			})
			.then((data) => {
				console.log('📦 データ取得:', data);
				setUsers(data);
				setLoading(false);
			})
			.catch((err) => {
				console.error('❌ エラー:', err);
				setLoading(false);
			});
	}, []);

	return (
		<div style={{ padding: '20px' }}>
			<h1>プロキシ動作確認</h1>

			<div
				style={{
					background: '#e3f2fd',
					padding: '15px',
					borderRadius: '5px',
					marginBottom: '20px',
				}}
			>
				<h3>📡 プロキシの仕組み</h3>
				<ol style={{ textAlign: 'left' }}>
					<li>
						フロントエンド: <code>/api/users</code>
					</li>
					<li>
						Viteプロキシ: <code>/api</code> を削除
					</li>
					<li>
						バックエンド: <code>http://localhost:8000/users</code>
					</li>
				</ol>
				<p style={{ fontSize: '14px', marginTop: '10px' }}>
					💡 F12でDevToolsを開いてNetworkタブを確認
				</p>
			</div>

			{loading && <p>読み込み中...</p>}

			{!loading && (
				<table
					style={{
						width: '100%',
						borderCollapse: 'collapse',
						marginTop: '20px',
					}}
				>
					<thead>
						<tr style={{ background: '#1976d2', color: 'white' }}>
							<th style={{ padding: '10px' }}>ID</th>
							<th style={{ padding: '10px' }}>名前</th>
							<th style={{ padding: '10px' }}>メール</th>
						</tr>
					</thead>
					<tbody>
						{users.map((user) => (
							<tr key={user.id}>
								<td style={{ padding: '10px', border: '1px solid #ddd' }}>{user.id}</td>
								<td style={{ padding: '10px', border: '1px solid #ddd' }}>{user.name}</td>
								<td style={{ padding: '10px', border: '1px solid #ddd' }}>{user.email}</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</div>
	);
}

export default App;
