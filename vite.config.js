import { defineConfig } from 'vite';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { resolve } from 'path';
import vue from '@vitejs/plugin-vue';
import pkg from './package.json';

const __file	= fileURLToPath(import.meta.url);
const __dirname	= dirname(__file);


export default defineConfig(({ command, mode }) => {
	if (mode === 'lib') {
		return {
			plugins: [ vue() ],
			build: {
				lib: {
					entry: resolve(__dirname, './index.ts'),
					name: pkg.name,
				},
				rollupOptions: {
					external: ['vue'],
					output: {
						globals: { vue: 'vue' }
					}
				},
			},
		};
	};

	return {
		plugins: [ vue() ],
		base: '/',
		build: {
			outDir: 'demo',
			emptyOutDir: true,
			rollupOptions: {
				output: {
					entryFileNames: `assets/[hash].js`,
					chunkFileNames: `assets/[hash].js`,
					assetFileNames: `assets/[hash][extname]`,
				}
			}
		},
	};
});