import { defineConfig } from 'astro/config';
import { domaine } from './site.config.mjs';

export default defineConfig({
  site: domaine ? `https://${domaine}` : 'https://mahefatech.com',
  base: domaine ? '/' : '/reno-rime',
});
