import { motion } from 'framer-motion';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-surface text-slate-900">
      <Header />
      <main className="px-4 py-8 md:px-8 lg:px-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {children}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
