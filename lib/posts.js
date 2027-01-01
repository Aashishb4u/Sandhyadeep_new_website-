import all from '@/content/posts.json';
export const POSTS = all;
export const postsIn = (lang) => all.filter((p) => p.lang === lang);
export const findPost = (slug) => all.find((p) => p.slug === decodeURIComponent(slug));
