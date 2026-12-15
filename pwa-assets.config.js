import {
  defineConfig,
  minimal2023Preset as preset,
} from "@vite-pwa/assets-generator/config";
export default defineConfig({
  preset: {
    ...preset,
    // maskable and Apple icons: your theme colour as background (not white)
    maskable: { ...preset.maskable, resizeOptions: { background: "#00685e" } },
    apple: { ...preset.apple, resizeOptions: { background: "#00685e" } },
  },
  images: ["public/logo.png"],
});
