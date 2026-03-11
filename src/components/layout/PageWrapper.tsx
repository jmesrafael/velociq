import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

interface Props {
  children: ReactNode;
  showFooter?: boolean;
}

export default function PageWrapper({ children, showFooter = true }: Props) {
  return (
    <div className="min-h-screen bg-atmosphere">
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="pt-16 relative z-10"
      >
        {children}
      </motion.main>
      {showFooter && <Footer />}
    </div>
  );
}
