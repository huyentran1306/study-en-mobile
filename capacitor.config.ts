import type { CapacitorConfig } from "@capacitor/cli";

// DEVELOPMENT: Points to local Next.js dev server
// PRODUCTION: Remove server.url to use bundled build
const DEV_SERVER_URL = process.env.CAP_DEV_URL || "http://localhost:3000";
const IS_DEV = process.env.NODE_ENV !== "production";

const config: CapacitorConfig = {
  appId: "com.studyen.mobile",
  appName: "StudyEN ✨",
  webDir: "out",
  // In dev, load from local Next.js server so API routes work
  ...(IS_DEV && {
    server: {
      url: DEV_SERVER_URL,
      cleartext: true,
      androidScheme: "http",
    },
  }),
  ios: {
    contentInset: "always",
    backgroundColor: "#ffffff",
    scrollEnabled: true,
  },
  plugins: {
    StatusBar: {
      style: "DEFAULT",
      backgroundColor: "#ffffff",
    },
    Keyboard: {
      resize: "body",
      resizeOnFullScreen: true,
    },
  },
};

export default config;
