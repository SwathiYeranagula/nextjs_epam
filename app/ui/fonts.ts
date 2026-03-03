import { Inter } from 'next/font/google';
import { Lusitana } from 'next/font/google';

export const lusitana = Lusitana({
  subsets: ['latin'],
  weight: ['400', '700'], // or just '400' if you only need one
});
 
export const inter = Inter({ subsets: ['latin'] });