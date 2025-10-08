import Image from "next/image";
import { AuthProvider } from '../contexts/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer'; // Create this if needed

export default function Home() {
  return (
    <AuthProvider>
      <div className="app">
        <Header />
        <main className="main-content">
          {/* <Component {...pageProps} /> */}
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
