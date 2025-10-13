import { createSSRApp } from 'vue';
import App from './App.vue';
import uviewPlus from '@/uni_modules/uview-plus'
import { createPinia } from 'pinia'
import { addCollection } from '@iconify/vue';
import riIcon from '@iconify-json/ri/icons.json';
import mdiIcon from '@iconify-json/mdi/icons.json';

addCollection(riIcon);
addCollection(mdiIcon);

const pinia = createPinia();

export function createApp() {
	const app = createSSRApp(App);
	app.use(pinia);
	app.use(uviewPlus);

	return {
		app
	};
}
