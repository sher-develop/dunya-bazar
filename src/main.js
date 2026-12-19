import { createApp } from "vue";
import { createPinia } from "pinia";
import "./style.css";
import App from "./App.vue";
import "@fontsource-variable/manrope";

createApp(App).use(createPinia()).mount("#app");
