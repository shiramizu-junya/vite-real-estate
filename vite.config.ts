import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'path';
import checker from 'vite-plugin-checker';

export default defineConfig({
	plugins: [
		react(),
		visualizer({
			open: true,
			filename: 'dist/stats.html',
			gzipSize: true,
			brotliSize: true,
		}),
    checker({
      typescript: true,
      eslint: {
        lintCommand: 'eslint "./src/**/*.{ts,tsx}"',
        useFlatConfig: true,
      },
    }),
	],

	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
			'@components': path.resolve(__dirname, './src/components'),
			'@hooks': path.resolve(__dirname, './src/hooks'),
			'@utils': path.resolve(__dirname, './src/utils'),
			'@types': path.resolve(__dirname, './src/types'),
			'@api': path.resolve(__dirname, './src/api'),
			'@features': path.resolve(__dirname, './src/features'),
			'@assets': path.resolve(__dirname, './src/assets'),
		},
	},

	server: {
		port: 3000,
		open: true,
		proxy: {
			'/api': {
				target: 'http://localhost:8000',
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api/, ''),
			},
		},
	},

	build: {
		outDir: 'dist',
		sourcemap: true,
		minify: 'esbuild',
		target: 'es2015',
		rollupOptions: {
			output: {
				manualChunks: {
					vendor: ['react', 'react-dom'],
				},
			},
		},
	},
});
