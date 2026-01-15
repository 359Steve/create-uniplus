import mdiIcon from '@iconify-json/mdi/icons.json';
import riIcon from '@iconify-json/ri/icons.json';
import { addCollection } from '@iconify/vue';
import { createPinia } from 'pinia';
import { createSSRApp } from 'vue';
import uviewPlus from '@/uni_modules/uview-plus';
import App from './App.vue';

addCollection(riIcon);
addCollection(mdiIcon);

const pinia = createPinia();

export function createApp() {
	const app = createSSRApp(App);
	app.use(pinia);
	app.use(uviewPlus);

	return {
		app,
	};
}
