import { useState, useEffect } from 'react';
import ScrollReveal from '../components/ScrollReveal';

export default function Evenimente() {
  const [evenimente, setEvenimente] = useState([]);
  const [comentarii, setComentarii] = useState([]);
  
  // Starea pentru vizualizarea imaginii full screen (Lightbox)
  const [selectedLightboxImg, setSelectedLightboxImg] = useState(null);

  // State-uri pentru adăugarea unui comentariu nou
  const [activeEventId, setActiveEventId] = useState(null); 
  const [commentName, setCommentName] = useState('');
  const [commentContent, setCommentContent] = useState('');

  useEffect(() => {
    fetchPublicData();
  }, []);

  const fetchPublicData = async () => {
    try {
      const evRes = await fetch('http://localhost:5000/api/events');
      const evData = await evRes.json();
      if (evData.success) setEvenimente(evData.data);

      const comRes = await fetch('http://localhost:5000/api/comments/approved');
      const comData = await comRes.json();
      if (comData.success) setComentarii(comData.data);
    } catch (err) {
      console.error("Eroare la încărcarea datelor publice:", err);
    }
  };

  const handlePostComment = async (e, eventId) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId, authorName: commentName, content: commentContent })
      });
      if (res.ok) {
        setCommentName('');
        setCommentContent('');
        alert('Comentariul tău a fost trimis! Va apărea pe site imediat ce este aprobat de secretariat.');
        setActiveEventId(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ==========================================
  // SORTARE GLONȚ (Fără erori de fus orar)
  // ==========================================
  const evenimenteViitoare = [...evenimente]
    .filter(e => e.type === 'viitor')
    .sort((a, b) => {
      const dataA = String(a.eventDate).substring(0, 10);
      const dataB = String(b.eventDate).substring(0, 10);

      // Dacă zilele sunt diferite, le sortăm alfabetic crescător
      if (dataA !== dataB) {
        return dataA.localeCompare(dataB);
      }
      
      // Convertim forțat în text pentru a preveni erori dacă ora lipsește
      const oraA = String(a.eventTime || '23:59');
      const oraB = String(b.eventTime || '23:59');
      return oraA.localeCompare(oraB);
    });

  const evenimenteTrecute = [...evenimente]
    .filter(e => e.type === 'trecut')
    .sort((a, b) => {
      // Pentru trecute vrem ordinea inversă (descrescător)
      const dataA = String(a.eventDate).substring(0, 10);
      const dataB = String(b.eventDate).substring(0, 10);
      return dataB.localeCompare(dataA);
    });

  return (
    <div className="min-h-screen bg-[#000b1e] text-white pt-32 pb-24 font-['DM_Sans'] relative">
      
      {/* ==========================================
          SECȚIUNEA 1: SPECTACOLE VIITOARE
         ========================================== */}
      <div className="max-w-7xl mx-auto px-6 mb-24 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#d4af37] mb-4">Evenimente <span className="text-white">viitoare</span></h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm uppercase tracking-widest font-bold">Descoperă spectacolele programate în perioada următoare</p>
          </div>
        </ScrollReveal>

        {evenimenteViitoare.length === 0 ? (
          <p className="text-center text-gray-500 italic">Nu sunt spectacole programate în perioada următoare.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {evenimenteViitoare.map((ev, index) => (
              <ScrollReveal key={ev.id} delay={index * 0.1}>
                <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full group hover:border-[#d4af37]/40 transition-colors">
                  
                  {/* Zona de imagine cu click pentru deschidere FULL */}
                  <div 
                    className="relative aspect-[16/10] overflow-hidden cursor-pointer"
                    onClick={() => setSelectedLightboxImg(ev.imagePath)}
                    title="Apasă pentru ecran complet"
                  >
                    <img src={ev.imagePath} alt={ev.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
                      <i className="fa-solid fa-expand text-2xl text-[#d4af37]"></i>
                    </div>
                    <div className="absolute top-4 left-4 bg-[#1e2a78] text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md border border-white/20">
                      {new Date(ev.eventDate).toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-2xl font-serif font-bold text-[#d4af37] mb-3 leading-tight">{ev.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed flex-1 whitespace-pre-line">{ev.description}</p>
                    
                    {/* ORA ȘI BUTONUL DE VIZITARE */}
                    <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-gray-300 font-bold">
                      <div className="flex items-center gap-2">
                        <i className="fa-regular fa-clock text-[#d4af37]"></i><span>Ora spectacolului: <span className="text-[#d4af37] text-sm">{ev.eventTime || 'Anunțată în curând'}</span></span>
                      </div>
                      
                      {ev.link && (
                        <a 
                          href={ev.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="bg-[#d4af37] text-black px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors shadow-lg flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()} 
                        >
                          Vizitează <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      {/* ==========================================
          SECȚIUNEA 2: EVENIMENTE TRECUTE (Stil Blog)
         ========================================== */}
      <div className="max-w-4xl mx-auto px-6 border-t border-white/10 pt-24 relative z-10">
        <ScrollReveal>
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">Cronici & <span className="text-[#d4af37]">Amintiri de pe Scenă</span></h2>
            <p className="text-gray-400 text-sm">Performanțele anterioare și impresiile spectatorilor noștri.</p>
          </div>
        </ScrollReveal>

        {evenimenteTrecute.length === 0 ? (
          <p className="text-gray-500 italic">Nu există evenimente trecute salvate în arhivă.</p>
        ) : (
          <div className="space-y-16">
            {evenimenteTrecute.map((ev) => {
              const comentariiEveniment = comentarii.filter(c => c.eventId === ev.id);

              return (
                <ScrollReveal key={ev.id}>
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-xl relative overflow-hidden">
                    <div className="flex flex-col md:flex-row gap-6 items-start mb-6">
                      {ev.imagePath && (
                        <img 
                          src={ev.imagePath} 
                          alt={ev.title} 
                          className="w-full md:w-48 h-32 object-cover rounded-xl border border-white/10 shadow-md cursor-pointer hover:opacity-80 transition-opacity" 
                          onClick={() => setSelectedLightboxImg(ev.imagePath)}
                          title="Apasă pentru ecran complet"
                        />
                      )}
                      <div className="flex-1">
                        <span className="text-xs font-bold text-[#d4af37] uppercase tracking-widest">
                          {new Date(ev.eventDate).toLocaleDateString('ro-RO', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                        <h3 className="text-2xl font-serif font-bold text-white mt-1 mb-3">{ev.title}</h3>
                        <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">{ev.description}</p>
                      </div>
                    </div>

                    {/* INTERACȚIUNE COMENTARII */}
                    <div className="mt-8 pt-6 border-t border-white/10">
                      <h4 className="text-xs font-bold text-[#d4af37] uppercase tracking-widest mb-4 flex items-center gap-2">
                        <i className="fa-regular fa-comments"></i> Impresii de la spectatori ({comentariiEveniment.length})
                      </h4>

                      <div className="space-y-4 mb-6">
                        {comentariiEveniment.map(c => (
                          <div key={c.id} className="bg-black/30 p-4 rounded-xl border border-white/5">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-bold text-sm text-gray-200">{c.authorName}</span>
                              <span className="text-[10px] text-gray-500">{new Date(c.createdAt).toLocaleDateString('ro-RO')}</span>
                            </div>
                            <p className="text-gray-400 text-sm italic">"{c.content}"</p>
                          </div>
                        ))}
                      </div>

                      {activeEventId !== ev.id ? (
                        <button onClick={() => setActiveEventId(ev.id)} className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors">
                          <i className="fa-regular fa-pen-to-square mr-1"></i> Lasă o impresie / Comentariu
                        </button>
                      ) : (
                        <form onSubmit={(e) => handlePostComment(e, ev.id)} className="bg-black/20 p-6 rounded-2xl border border-white/5 space-y-4 mt-4">
                          <div className="grid grid-cols-1 gap-4">
                            <input type="text" placeholder="Numele tău..." value={commentName} onChange={(e) => setCommentName(e.target.value)} className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4af37] text-sm text-white" required />
                            <textarea rows="3" placeholder="Scrie recenzia sau impresia ta..." value={commentContent} onChange={(e) => setCommentContent(e.target.value)} className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4af37] text-sm text-white" required></textarea>
                          </div>
                          <div className="flex gap-2 justify-end">
                            <button type="submit" className="bg-[#d4af37] text-black font-bold text-xs px-4 py-2 rounded-lg hover:bg-yellow-600 transition">Trimite spre aprobare</button>
                            <button type="button" onClick={() => setActiveEventId(null)} className="bg-white/10 text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-white/20 transition">Anulează</button>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>

      {/* ==========================================
          MODAL FIX / LIGHTBOX (Sistem Ecran Complet)
         ========================================== */}
      {selectedLightboxImg && (
        <div 
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setSelectedLightboxImg(null)}
        >
          <button className="absolute top-6 right-6 text-white/70 hover:text-[#d4af37] text-4xl transition-colors">
            <i className="fa-solid fa-xmark"></i>
          </button>
          <img 
            src={selectedLightboxImg} 
            alt="Spectacol Full Screen" 
            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10 cursor-default"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

    </div>
  );
}