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
	const [error, setError] = useState<string | null>(null);

	// 環境変数を取得
	const env = import.meta.env;
	console.log(env);
	const apiUrl = env.VITE_API_URL;
	const envName = env.VITE_ENV_NAME;
	const appName = env.VITE_APP_NAME;
	const version = env.VITE_VERSION;
	const showDebug = env.VITE_DEBUG === 'true';

	useEffect(() => {
		// 開発環境ではプロキシ経由、本番環境では直接APIを呼ぶ
		const endpoint = env.DEV ? '/api/users' : `${apiUrl}/users`;

		console.log('🌍 環境情報:', {
			mode: env.MODE,
			isDev: env.DEV,
			isProd: env.PROD,
			endpoint,
		});

		// fetch(endpoint)
		// 	.then((res) => {
		// 		if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
		// 		return res.json();
		// 	})
		// 	.then((data) => {
		// 		setUsers(data);
		// 		setLoading(false);
		// 	})
		// 	.catch((err) => {
		// 		setError(err.message);
		// 		setLoading(false);
		// 	});
	}, [apiUrl, env.DEV, env.MODE, env.PROD]);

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
					boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
				}}
			>
				<h1 style={{ margin: '0 0 10px 0' }}>{appName}</h1>
				<h2 style={{ margin: 0, fontWeight: 'normal', opacity: 0.9 }}>
					{envName} (v{version})
				</h2>
			</div>

			{/* デバッグ情報 */}
			{(
				<div
					style={{
						background: '#fff3cd',
						padding: '20px',
						borderRadius: '8px',
						marginBottom: '30px',
						border: '2px solid #ffc107',
						boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
					}}
				>
					<h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center' }}>
						🔍 環境情報（デバッグモード）
					</h3>
					<table
						style={{
							width: '100%',
							borderCollapse: 'collapse',
							background: 'white',
							borderRadius: '5px',
							overflow: 'hidden',
						}}
					>
						<tbody>
							<tr>
								<td
									style={{
										padding: '12px',
										border: '1px solid #ddd',
										fontWeight: 'bold',
										background: '#f8f9fa',
									}}
								>
									モード
								</td>
								<td style={{ padding: '12px', border: '1px solid #ddd' }}>
									<code
										style={{
											background: '#e9ecef',
											padding: '2px 8px',
											borderRadius: '3px',
										}}
									>
										{env.MODE}
									</code>
								</td>
							</tr>
							<tr>
								<td
									style={{
										padding: '12px',
										border: '1px solid #ddd',
										fontWeight: 'bold',
										background: '#f8f9fa',
									}}
								>
									API URL
								</td>
								<td style={{ padding: '12px', border: '1px solid #ddd' }}>{apiUrl}</td>
							</tr>
							<tr>
								<td
									style={{
										padding: '12px',
										border: '1px solid #ddd',
										fontWeight: 'bold',
										background: '#f8f9fa',
									}}
								>
									環境名
								</td>
								<td style={{ padding: '12px', border: '1px solid #ddd' }}>{envName}</td>
							</tr>
							<tr>
								<td
									style={{
										padding: '12px',
										border: '1px solid #ddd',
										fontWeight: 'bold',
										background: '#f8f9fa',
									}}
								>
									本番ビルド
								</td>
								<td style={{ padding: '12px', border: '1px solid #ddd' }}>
									{env.PROD ? '✅ はい' : '❌ いいえ'}
								</td>
							</tr>
							<tr>
								<td
									style={{
										padding: '12px',
										border: '1px solid #ddd',
										fontWeight: 'bold',
										background: '#f8f9fa',
									}}
								>
									開発モード
								</td>
								<td style={{ padding: '12px', border: '1px solid #ddd' }}>
									{env.DEV ? '✅ はい' : '❌ いいえ'}
								</td>
							</tr>
							<tr>
								<td
									style={{
										padding: '12px',
										border: '1px solid #ddd',
										fontWeight: 'bold',
										background: '#f8f9fa',
									}}
								>
									エンドポイント
								</td>
								<td style={{ padding: '12px', border: '1px solid #ddd' }}>
									{env.DEV ? (
										<span>
											<code
												style={{
													background: '#e9ecef',
													padding: '2px 8px',
													borderRadius: '3px',
												}}
											>
												/api/users
											</code>
											<span style={{ color: '#666', fontSize: '14px', marginLeft: '8px' }}>
												（プロキシ経由）
											</span>
										</span>
									) : (
										<span>
											<code
												style={{
													background: '#e9ecef',
													padding: '2px 8px',
													borderRadius: '3px',
												}}
											>
												{apiUrl}/users
											</code>
											<span style={{ color: '#666', fontSize: '14px', marginLeft: '8px' }}>
												（直接）
											</span>
										</span>
									)}
								</td>
							</tr>
						</tbody>
					</table>
					<p
						style={{
							marginTop: '15px',
							marginBottom: 0,
							fontSize: '14px',
							color: '#856404',
						}}
					>
						ℹ️ 本番環境では VITE_DEBUG=false にしてこの情報を非表示にします
					</p>
				</div>
			)}

			{/* ユーザー一覧 */}
			<div
				style={{
					background: 'white',
					padding: '20px',
					borderRadius: '8px',
					boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
				}}
			>
				<h3>👥 ユーザー一覧</h3>

				{loading && <p>読み込み中...</p>}

				{error && (
					<div
						style={{
							background: '#f8d7da',
							padding: '15px',
							borderRadius: '5px',
							color: '#721c24',
							border: '1px solid #f5c6cb',
						}}
					>
						❌ エラー: {error}
					</div>
				)}

				{!loading && !error && (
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
			</div>
		</div>
	);
}

export default App;
