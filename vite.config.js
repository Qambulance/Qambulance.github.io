import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'BASE_PATH');
  const basePath = env.BASE_PATH === '/wbsite' ? '/wbsite' : '';

  return {
    plugins: [
      sveltekit({
        adapter: adapter(),
        paths: { base: basePath },
        prerender: { entries: ['*'] }
      })
    ]
  };
});
