import Shell from '@/components/Shell';
import { LANGS } from '@/lib/data';
import { findPost } from '@/lib/posts';

// [lang] is "mr", "en", or a blog slug kept at its old address (see page.js).
export default async function Layout({ children, params }) {
  const { lang } = await params;
  return <Shell lang={LANGS.includes(lang) ? lang : findPost(lang)?.lang || 'mr'}>{children}</Shell>;
}
