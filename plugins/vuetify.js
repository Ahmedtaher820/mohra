import { createVuetify } from "vuetify";
// import 'vuetify/styles';
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { ar } from "vuetify/locale";
import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";
// eslint-disable-next-line no-undef
export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    defaults: {
      global: {
        rtl: true,
      },
      icons: {
        defaultSet: "mdi",
      },
    },
  });

  app.vueApp.use(vuetify);
});
