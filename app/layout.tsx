import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";


const interSans = Inter({ 
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-main'
})

const robotoSans = Roboto({
  subsets: ['latin', 'cyrillic'],
  display: 'swap'
})

export const metadata: Metadata = {
  title: "HyperPC",
  description: "Layout by f4G0Ld",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${interSans.className} ${robotoSans.className} min-h-screen flex justify-center bg-[#1A1A1D]`}>
      <body className='antialiased h-fit w-screen bg-transparent overflow-x-hidden'>
        {children}
      </body>
    </html>
  );
}