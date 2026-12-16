import { defineConfig, loadEnv } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import seoPlugin from './vite/seoPlugin.ts';

const DEFAULT_SITE_URL = 'https://foodies-frontend-ten.vercel.app';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      seoPlugin({ siteUrl, apiUrl: env.VITE_API_URL }),
    ],
    define: {
      'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl),
    },
  };
});
