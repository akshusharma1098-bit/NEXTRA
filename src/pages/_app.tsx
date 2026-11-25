import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import Layout from '@/components/Layout';
import { AppProvider } from '@/context/AppContext';
import { LocaleProvider } from '@/context/LocaleContext';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <LocaleProvider>
      <AppProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </AppProvider>
    </LocaleProvider>
  );
}
