import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import router from './router'

/* import the fontawesome core */
import { library } from '@fortawesome/fontawesome-svg-core'
/* import font awesome icon component */
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
library.add(fas, far, fab)

// global styles
import './assets/styles.scss'

// Import the translation files
import en from './locales/en.json';
import jp from './locales/jp.json';
import zh from './locales/zh.json';

const i18n = createI18n({
    // something vue-i18n options here ...
    locale: 'en',
    fallbackLocale: 'en',
    legacy: false,
    globalInjection: true,
    message: {
        en: en,
        jp: jp,
        zh: zh,
    }
});

const app = createApp(App);

app.use(router);
app.use(i18n);

app.component('font-awesome-icon', FontAwesomeIcon);
app.mount('#app');
