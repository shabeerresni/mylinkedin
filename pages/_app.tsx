// Custom App component wraps all pages to provide global context/providers.
// We use next-themes to enable dark/light theme class switching at the root.
import type { AppProps } from 'next/app';
import { ThemeProvider } from 'next-themes';
import '../styles/globals.css';

// The ThemeProvider adds `class="dark"` to <html> for dark mode when active.
export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}


