import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Randy Ortega | Software Engineer',
  description: 'Randy Ortega - Software Engineering student portfolio.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="navbar">
          <Link href="/" className="logo">
            Randy Ortega
          </Link>

          <div className="navLinks">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/projects">Projects</Link>
          </div>
        </nav>

        {children}

        <footer className="siteFooter">
          <p>© {new Date().getFullYear()} Randy Ortega</p>

          <div>
            <a
              href="https://github.com/randortega"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a href="mailto:rao@ensign.edu">Email</a>
          </div>
        </footer>
      </body>
    </html>
  );
}