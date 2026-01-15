// eslint.config.ts
import antfu from '@antfu/eslint-config';

export default antfu({
    vue: true,
    typescript: true,
    stylistic: {
        indent: 'tab',
        quotes: 'single',
        semi: true,
    },
    ignores: ['**/dist', '**/node_modules', '**/.vite', '**/auto-imports.d.ts', '**/components.d.ts'],
    rules: {
        'style/indent': 'off',
        'style/no-tabs': 'off',
        'unused-imports/no-unused-vars': 'warn',
        'style/brace-style': 'warn',
        'ts/no-empty-object-type': 'warn',
        'style/eol-last': 'off',
        'no-console': 'off',
        'vue/html-indent': 'off',
    },
});
