import type { Metadata } from 'next';
import { Geist, Geist_Mono, Vazirmatn } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/navbar/navbar';
import Footer from '@/components/footer/footer';

const vazir = Vazirmatn({
  variable: '--font-vazir',
  subsets: ['arabic'],
});

export const metadata: Metadata = {
  title: 'Next Blog',
  description: 'A Simple Private Blog App Created By Next 15',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir='rtl' lang='fa-IR' >
      <body className={`${vazir.variable} antialiased`}>
        <Navbar/>
        <div className='flex min-h-dvh flex-col justify-between'>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
