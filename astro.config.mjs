import { defineConfig } from 'astro/config';

// Site lives at https://smilehongil.github.io/hongil/
// If the repo is renamed to smilehongil.github.io, set base to '/'.
export default defineConfig({
  site: 'https://smilehongil.github.io',
  base: '/hongil',
  trailingSlash: 'ignore',
});
