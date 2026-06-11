import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Importuri componente
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

// Importuri pagini
import Home from './pages/Home';
import DespreNoi from './pages/DespreNoi';
import Parteneri from './pages/Parteneri';
import Admitere from './pages/Admitere';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Galerie from './pages/Galerie';
import EvenimenteViitoare from './pages/EvenimenteViitoare';
import EvenimenteTrecute from './pages/EvenimenteTrecute';


// --- COMPONENTA MAGICĂ PENTRU ANIMAȚIE ---
// Va înveli fiecare pagină și îi va da un efect fin de Fade-In și glisare de jos în sus
const PageTransition = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}       // Cum intră pagina (in vizibilă, ușor mai jos)
      animate={{ opacity: 1, y: 0 }}        // Starea finală (vizibilă complet, la locul ei)
      exit={{ opacity: 0, y: -15 }}         // Cum iese pagina (se face invizibilă și urcă puțin)
      transition={{ duration: 0.4, ease: "easeOut" }} // Durata și finețea animației
    >
      {children}
    </motion.div>
  );
};

function AppContent() {
  const location = useLocation();
  const isAdminPage = location.pathname === '/admin';

  return (
    <div className="flex flex-col min-h-screen">
      {!isAdminPage && <Navbar />}

      {/* Am adăugat mode="wait" ca să lase prima pagină să iasă, înainte să o bage pe a doua */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {/* Este vital să îi dăm lui Routes cheia locației curente pentru a ști când se schimbă pagina */}
          <Routes location={location} key={location.pathname}>
            
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/despre-noi" element={<PageTransition><DespreNoi /></PageTransition>} />
            <Route path="/parteneri" element={<PageTransition><Parteneri /></PageTransition>} />
            <Route path="/admitere" element={<PageTransition><Admitere /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/galerie" element={<PageTransition><Galerie /></PageTransition>} />
            <Route path="/evenimente-viitoare" element={<EvenimenteViitoare />} />
            <Route path="/evenimente-trecute" element={<EvenimenteTrecute />} />
            
            {/* Pagina de admin nu are nevoie de animație */}
            <Route path="/admin" element={<Admin />} />
            
          </Routes>
        </AnimatePresence>
      </main>

      {!isAdminPage && <Footer />}
      {!isAdminPage && <Chatbot />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}