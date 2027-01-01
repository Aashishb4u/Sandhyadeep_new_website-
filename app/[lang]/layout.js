import Shell from '@/components/Shell';
import { LANGS } from '@/lib/data';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export default async function Layout({ children, params }) {
  const { lang } = await params;
  return <Shell lang={lang}>{children}</Shell>;
}
