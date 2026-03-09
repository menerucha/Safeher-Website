import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Toast from '../components/Toast';
import { AppProvider } from '../lib/context';

export default function App({ Component, pageProps }) {
  return (
    <AppProvider>
      <Navbar />
      <main className="page-enter">
        <Component {...pageProps} />
      </main>
      <Toast />
    </AppProvider>
  );
}
