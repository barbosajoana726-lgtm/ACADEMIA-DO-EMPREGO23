import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata = {
  title: 'Academia do Emprego',
  description: 'Cursos profissionais para conquistar seu espaço no mercado de trabalho',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
