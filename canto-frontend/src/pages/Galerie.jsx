import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Galerie() {
  const [fotografii, setFotografii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Extragem pozele din baza de date
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/gallery');
        const data = await res.json();
        if (data.success) {
          setFotografii(data.data);
        }
      } catch (error) {
        console.error("Eroare la încărcarea galeriei:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  // Funcții pentru navigare
  const closeLightbox = () => setSelectedIndex(null);
  
  const showNext = (e) => {
    e.stopPropagation(); // Prevenim închiderea modalului la click pe săgeată
    setSelectedIndex((prev) => (prev + 1) % fotografii.length);
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + fotografii.length) % fotografii.length);
  };

  // Suport pentru navigare din tastatură (Săgeți și Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext(e);
      if (e.key === 'ArrowLeft') showPrev(e);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <div className="bg-[#f8fafc] min-h-screen font-['DM_Sans'] pb-24">
      
      {/* HEADER SECȚIUNE */}
      <section className="bg-[#000b1e] text-white pt-32 pb-24 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white drop-shadow-md">
          Galeria <span className="text-[#d4af37]">Foto</span>
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light">
          Momente surprinse în timpul repetițiilor, masterclass-urilor și spectacolelor susținute de studenții noștri.
        </p>
      </section>

      {/* GRID-UL DE FOTOGRAFII */}
      <section className="max-w-7xl mx-auto px-6 -mt-10 relative z-10">
        {loading ? (
          <div className="text-center text-[#1e2a78] font-bold text-xl py-10 flex justify-center items-center gap-3 bg-white rounded-2xl shadow-lg">
            <i className="fa-solid fa-circle-notch fa-spin text-[#d4af37]"></i> Se încarcă galeria...
          </div>
        ) : fotografii.length === 0 ? (
          <div className="text-center text-gray-500 italic py-10 bg-white rounded-2xl shadow-lg">
            Momentan nu există fotografii în galerie.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fotografii.map((foto, index) => (
              <div 
                key={foto.id} 
                onClick={() => setSelectedIndex(index)}
                className="group relative overflow-hidden rounded-2xl shadow-lg bg-white cursor-pointer h-72"
              >
                <img 
                  src={foto.imagePath} 
                  alt={`Galerie foto ${index + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay cu iconiță de lupă în loc de titlu */}
                <div className="absolute inset-0 bg-[#000b1e]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <i className="fa-solid fa-magnifying-glass-plus text-white text-4xl transform scale-50 group-hover:scale-100 transition-transform duration-300"></i>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* LIGHTBOX (Slideshow Fullscreen) cu animații Framer Motion */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center backdrop-blur-sm"
            onClick={closeLightbox} // Închide dacă dai click pe fundalul negru
          >
            {/* Buton Închidere */}
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white text-4xl transition-colors z-50 p-4"
              onClick={closeLightbox}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            {/* Săgeată Stânga */}
            <button 
              className="absolute left-4 md:left-10 text-white/30 hover:text-white text-5xl transition-colors z-50 p-4"
              onClick={showPrev}
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>

            {/* Imaginea Centrată */}
            <motion.div 
              key={selectedIndex} // Cheia schimbă animația la fiecare poză
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-6xl w-full max-h-[90vh] px-16 flex justify-center items-center"
            >
              <img 
                src={fotografii[selectedIndex].imagePath} 
                alt={`Imagine mărită ${selectedIndex + 1}`}
                className="max-w-full max-h-[85vh] object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()} // Previne închiderea dacă dai click fix pe poză
              />
              {/* Descrierea fotografiei, dacă există */}
              {fotografii[selectedIndex].description && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white text-sm px-4 py-2 rounded-lg max-w-[90%] text-center"> 
                  {fotografii[selectedIndex].description}
                </div>
              )}  

            </motion.div>

            {/* Săgeată Dreapta */}
            <button 
              className="absolute right-4 md:right-10 text-white/30 hover:text-white text-5xl transition-colors z-50 p-4"
              onClick={showNext}
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
            
            {/* Contor fotografii (ex: 3 / 6) */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 font-bold tracking-widest text-sm">
              {selectedIndex + 1} / {fotografii.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}