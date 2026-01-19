import { registerPlugins } from "@/plugins";

import App from "./App.vue";
import { createApp } from "vue";

const app = createApp(App);

registerPlugins(app);

import { CFG } from './config';

app.config.globalProperties.$CFG = CFG;

app.mount("#app");
