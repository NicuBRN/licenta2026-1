import { useState, useEffect } from 'react';
import ScrollReveal from '../components/ScrollReveal';

export default function EvenimenteTrecute() {
  const [evenimente, setEvenimente] = useState([]);
  const [comentarii, setComentarii] = useState([]);
  const [selectedLightboxImg, setSelectedLightboxImg] = useState(null);
  
  const [activeEventId, setActiveEventId] = useState(null); 
  const [commentName, setCommentName] = useState('');
  const [commentContent, setCommentContent] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const evRes = await fetch('http://localhost:5000/api/events');
        const evData = await evRes.json();
        if (evData.success) {
          const trecute = evData.data
            .filter(e => e.type === 'trecut')
            .sort((a, b) => {
              const dataA = String(a.eventDate).substring(0, 10);
              const dataB = String(b.eventDate).substring(0, 10);
              return dataB.localeCompare(dataA);
            });
          setEvenimente(trecute);
        }

        const comRes = await fetch('http://localhost:5000/api/comments/approved');
        const comData = await comRes.json();
        if (comData.success) setComentarii(comData.data);
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  const handlePostComment = async (e, eventId) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/comments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ eventId, authorName: commentName, content: commentContent }) });
    if (res.ok) { setCommentName(''); setCommentContent(''); alert('Comentariul a fost trimis spre moderare!'); setActiveEventId(null); }
  };

  return (
    <div className="min-h-screen bg-[#000b1e] text-white pt-36 pb-24 font-['DM_Sans'] relative">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#d4af37] mb-4">Arhiva <span className="text-white">spectacolelor</span></h1>
            <p className="text-gray-400 text-sm uppercase tracking-widest font-bold">Amintiri de pe scenă și impresiile publicului</p>
          </div>
        </ScrollReveal>
        
        {evenimente.length === 0 ? (
          <p className="text-center text-gray-500 italic">Nu există evenimente trecute salvate în arhivă.</p>
        ) : (
          <div className="space-y-16">
            {evenimente.map((ev) => {
              const comentariiEveniment = comentarii.filter(c => c.eventId === ev.id);
              return (
                <ScrollReveal key={ev.id}>
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-xl relative overflow-hidden">
                    <div className="flex flex-col md:flex-row gap-6 items-start mb-6">
                      {ev.imagePath && <img src={ev.imagePath} className="w-full md:w-48 h-32 object-cover rounded-xl cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setSelectedLightboxImg(ev.imagePath)} />}
                      <div className="flex-1"><span className="text-xs font-bold text-[#d4af37] uppercase tracking-widest">{new Date(ev.eventDate).toLocaleDateString('ro-RO', { year: 'numeric', month: 'long', day: 'numeric' })}</span><h3 className="text-2xl font-serif font-bold text-white mt-1 mb-3">{ev.title}</h3><p className="text-gray-300 text-sm whitespace-pre-line">{ev.description}</p></div>
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/10">
                      <h4 className="text-xs font-bold text-[#d4af37] uppercase tracking-widest mb-4 flex items-center gap-2"><i className="fa-regular fa-comments"></i> Impresii de la spectatori ({comentariiEveniment.length})</h4>
                      <div className="space-y-4 mb-6">{comentariiEveniment.map(c => (<div key={c.id} className="bg-black/30 p-4 rounded-xl border border-white/5"><div className="flex justify-between items-center mb-1"><span className="font-bold text-sm">{c.authorName}</span><span className="text-[10px] text-gray-500">{new Date(c.createdAt).toLocaleDateString('ro-RO')}</span></div><p className="text-gray-400 text-sm italic">"{c.content}"</p></div>))}</div>
                      {activeEventId !== ev.id ? ( <button onClick={() => setActiveEventId(ev.id)} className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors"><i className="fa-regular fa-pen-to-square mr-1"></i> Lasă o impresie</button>) : (
                        <form onSubmit={(e) => handlePostComment(e, ev.id)} className="bg-black/20 p-6 rounded-2xl border border-white/5 space-y-4 mt-4">
                          <input type="text" placeholder="Numele tău..." value={commentName} onChange={(e) => setCommentName(e.target.value)} className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4af37] text-sm" required />
                          <textarea rows="3" placeholder="Scrie recenzia sau impresia ta..." value={commentContent} onChange={(e) => setCommentContent(e.target.value)} className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-[#d4af37] text-sm" required></textarea>
                          <div className="flex gap-2 justify-end"><button type="submit" className="bg-[#d4af37] text-black font-bold text-xs px-4 py-2 rounded-lg">Trimite spre aprobare</button><button type="button" onClick={() => setActiveEventId(null)} className="bg-white/10 text-white font-bold text-xs px-4 py-2 rounded-lg">Anulează</button></div>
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

      {selectedLightboxImg && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out" onClick={() => setSelectedLightboxImg(null)}>
          <button className="absolute top-6 right-6 text-white/70 hover:text-[#d4af37] text-4xl"><i className="fa-solid fa-xmark"></i></button>
          <img src={selectedLightboxImg} className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}