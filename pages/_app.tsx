import type { AppProps } from 'next/app'
import { Auth0Provider } from '@auth0/nextjs-auth0/client';
import Layout from '../components/Layout';
import 'bootstrap/dist/css/bootstrap.css'
import '@/styles/globals.css'
import '../styles/styles.css'
import '../styles/cards.css'
import initFontAwesome from '../utils/initFontAwesome';

initFontAwesome();

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Auth0Provider user={pageProps.user}>
      <div className="bgimage"/>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </Auth0Provider>
  );
}
