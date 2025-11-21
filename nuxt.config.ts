// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["nuxt-swiper", "nuxt-nodemailer"],
  plugins: ["~/plugins/vuetify.js"],
  css: ["~/assets/main.css", "@mdi/font/css/materialdesignicons.css"],
  app: {
    head: {
      title: "Mohra - مهرة",
      meta: [
        {
          name: "description",
          content: "مهرة لزيت الشعر في المملكة العربية السعودية",
        },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { charset: "utf-8" },
      ],
      link: [
        {
          rel: "icon",
          type: "image/png",
          href: "/favicon.jpg",
        },
      ],
      script:[

      ]
    },
  },
  
  nodemailer: {
    from: '"John Doe" <john@doe.com>',
    host: "smtp.mailtrap.io",
    port: 465,
    secure: true,
    auth: {
      user: "john@doe.com",
      pass: "",
    },
  },
  build: {
    transpile: ["vuetify"],
  },
  vite: {
    plugins: [
      // @ts-expect-error
      vuetify({ autoImport: true }),
    ],
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  runtimeConfig: {
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
    smtpFrom: process.env.SMTP_FROM,
    smtpTo: process.env.SMTP_TO,

       public: {
      fbPixelId: process.env.NUXT_PUBLIC_FB_PIXEL_ID
    }
  },
});
