import posts from '@/content/posts.json';
import { isLive } from './live';

// Checked at build time: the daily deploy (deploy.yml) publishes posts whose date has come.
const all = posts.filter((p) => isLive(p.date));
export const POSTS = all;
export const postsIn = (lang) => all.filter((p) => p.lang === lang);
export const findPost = (slug) => all.find((p) => p.slug === decodeURIComponent(slug));
