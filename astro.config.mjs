import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// A config precisa ser um objeto literal (não uma função): o Astro não registra
// as integrações quando defineConfig recebe uma função. O endereço público fica
// centralizado aqui (GitHub Pages na raiz do domínio JonathanCosta.github.io).
const devAllowedHosts = (loadEnv('development', process.cwd(), '').DEV_ALLOWED_HOSTS ?? '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

export default defineConfig({
  site: 'https://jonathancosta.github.io',
  output: 'static',
  integrations: [
    react(),
    sitemap({
      serialize(item) {
        const { pathname } = new URL(item.url);
        if (pathname === '/') item.priority = 1.0;
        else if (pathname === '/projetos/') item.priority = 0.8;
        else if (pathname.startsWith('/projetos/')) item.priority = 0.7;
        else item.priority = 0.6;
        item.changefreq = 'monthly';
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Acesso ao servidor de dev via rede/tailnet é opcional: defina
    // DEV_ALLOWED_HOSTS no .env. Sem valor, o Vite usa o comportamento padrão.
    ...(devAllowedHosts.length > 0
      ? { server: { allowedHosts: devAllowedHosts } }
      : {}),
  },
});
