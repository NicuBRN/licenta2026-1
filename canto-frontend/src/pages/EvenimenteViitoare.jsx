import { useState, useEffect } from 'react';
import ScrollReveal from '../components/ScrollReveal';

export default function EvenimenteViitoare() {
  const [evenimente, setEvenimente] = useState([]);
  const [selectedLightboxImg, setSelectedLightboxImg] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/events');
        const data = await res.json();
        if (data.success) {
          // Filtrăm și sortăm direct
          const viitoare = data.data
            .filter(e => e.type === 'viitor')
            .sort((a, b) => {
              const dataA = String(a.eventDate).substring(0, 10);
              const dataB = String(b.eventDate).substring(0, 10);
              if (dataA !== dataB) return dataA.localeCompare(dataB);
              const oraA = String(a.eventTime || '23:59');
              const oraB = String(b.eventTime || '23:59');
              return oraA.localeCompare(oraB);
            });
          setEvenimente(viitoare);
        }
      } catch (err) { console.error(err); }
    };
    fetchEvents();
  }, []);

  return (
    <div className="min-h-screen bg-[#000b1e] text-white pt-36 pb-24 font-['DM_Sans'] relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#d4af37] mb-4">Stagiunea <span className="text-white">Curentă</span></h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm uppercase tracking-widest font-bold">Descoperă spectacolele programate în perioada următoare</p>
          </div>
        </ScrollReveal>

        {evenimente.length === 0 ? (
          <p className="text-center text-gray-500 italic">Nu sunt spectacole programate în perioada următoare.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {evenimente.map((ev, index) => (
              <ScrollReveal key={ev.id} delay={index * 0.1}>
                <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full group hover:border-[#d4af37]/40 transition-colors">
                  <div className="relative aspect-[16/10] overflow-hidden cursor-pointer" onClick={() => setSelectedLightboxImg(ev.imagePath)}>
                    <img src={ev.imagePath} alt={ev.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"><i className="fa-solid fa-expand text-2xl text-[#d4af37]"></i></div>
                    <div className="absolute top-4 left-4 bg-[#1e2a78] text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">{new Date(ev.eventDate).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' })}</div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-2xl font-serif font-bold text-[#d4af37] mb-3 leading-tight">{ev.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed flex-1 whitespace-pre-line">{ev.description}</p>
                    <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-gray-300 font-bold">
                      <div className="flex items-center gap-2"><i className="fa-regular fa-clock text-[#d4af37]"></i><span>Ora: <span className="text-[#d4af37] text-sm">{ev.eventTime || 'În curând'}</span></span></div>
                      {ev.link && (<a href={ev.link} target="_blank" rel="noopener noreferrer" className="bg-[#d4af37] text-black px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors shadow-lg flex items-center gap-1" onClick={(e) => e.stopPropagation()}>Vizitează <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i></a>)}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      {selectedLightboxImg && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out" onClick={() => setSelectedLightboxImg(null)}>
          <button className="absolute top-6 right-6 text-white/70 hover:text-[#d4af37] text-4xl"><i className="fa-solid fa-xmark"></i></button>
          <img src={selectedLightboxImg} className="max-w-full max-h-[85vh] object-contain rounded-lg" onClick={e => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}