import './globals.css';
export const metadata = { title: 'Sandhyadeep | Where Your Glow Begins', description: 'Ladies beauty salon and institute in Ahmednagar since 1993.' };
export const viewport = { width: 'device-width', initialScale: 1 };
export default function Root({ children }) {
  return (
    <html lang="mr">
      <head><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,500&family=Tiro+Devanagari+Marathi&family=Mukta:wght@400;600&display=swap" /></head>
      <body>{children}</body>
    </html>
  );
}
