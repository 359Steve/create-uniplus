import path from 'node:path';
import uni from '@dcloudio/vite-plugin-uni';
import tailwindcss from '@tailwindcss/postcss';
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
	css: {
		postcss: {
			plugins: [tailwindcss()],
		},
	},
	plugins: [
		uni(),
		AutoImport({
			imports: [
				'vue',
				'uni-app',
				'@vueuse/core',
				'pinia',
				{
					// 自定义的自动导入
					'@/utils/request': ['uniRequest'],
				},
			],
			dts: 'src/auto-imports.d.ts', // 生成的类型声明文件
		}),
		// 自动导入组件
		Components({
			dirs: ['src/components', 'src/*/components'], // 组件所在目录
			extensions: ['vue'], // 组件文件扩展名
			dts: 'src/components.d.ts', // 生成的类型声明文件
		}),
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
		extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
	},
});
