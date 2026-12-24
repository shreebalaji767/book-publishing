import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({site:'https://shreebalaji767.github.io',base:'/book-publishing',trailingSlash:'always',build:{format:'directory'},integrations:[sitemap()]});