import { useState, useEffect } from 'react';
import AlumniSection from '../components/AlumniSection';

export default function DespreNoi() {
  const [profesori, setProfesori] = useState([]);
  const [loading, setLoading] = useState(true);

  // Aducem profesorii din baza de date
  useEffect(() => {
    const fetchProfessors = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/professors');
        const data = await res.json();
        if (data.success) {
          // Asigurăm afișarea doar a profesorilor activi
          setProfesori(data.data.filter(prof => prof.isActive !== 0));
        }
      } catch (err) {
        console.error("Eroare la încărcarea profesorilor:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfessors();
  }, []);

  // ==========================================
  // ALGORITM DE SORTARE IERARHICĂ A PROFESORILOR
  // ==========================================

  const ordineTitluri = {
    'Prof. Univ. Dr.': 1,
    'Conf. Univ. Dr.': 2,
    'Lect. Univ. Dr.': 3,
    'Asist. Univ. Drd.': 4
  };

  const profesoriSortati = [...profesori].sort((a, b) => {
    if (a.isDean && !b.isDean) return -1;
    if (!a.isDean && b.isDean) return 1;

    const titluA = String(a.academicTitle).toLowerCase().trim();
    const titluB = String(b.academicTitle).toLowerCase().trim();

    const pondereA = ordineTitluri[titluA] || 99;
    const pondereB = ordineTitluri[titluB] || 99;

    if (pondereA !== pondereB) {
      return pondereA - pondereB;
    }

    return a.lastName.localeCompare(b.lastName);
  });


  return (
    <div className="bg-[#f1f5f9] font-['DM_Sans'] min-h-screen pb-20">
      
      {/* --- HEADER SECȚIUNE --- */}
      <section className="bg-[#000b1e] text-white pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Un accent auriu subtil în fundal */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37] rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Tradiție și Vocație</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Suntem dedicati excelenței în arta interpretativă, formând artiști complecși capabili să abordeze repertoriul liric universal cu profesionalism, sensibilitate și rigoare stilistică.
          </p>
        </div>
      </section>

      {/* --- ISTORIC / MISIUNE --- */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#1e2a78] font-serif mb-6">Misiunea Noastră</h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              Secția de Canto oferă un cadru academic de elită unde talentul nativ este cizelat prin metode pedagogice consacrate. Punem un accent deosebit nu doar pe formarea tehnicii vocale, ci și pe dezvoltarea inteligenței emoționale și a prezenței scenice.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Prin parteneriate cu instituții de cultură prestigioase, studenții noștri debutează pe scenă încă din anii de studenție, facilitând o tranziție firească de la mediul academic la cariera profesionistă.
            </p>
          </div>
          <div className="relative">
            {/* O imagine sugestivă cu o sală de operă/studiu */}
            <img 
              src="poze/sala.jpg" 
              alt="Sala de studiu" 
              className="rounded-2xl shadow-[0_20px_50px_rgba(0,11,30,0.2)] relative z-10"
            />
            {/* Formă geometrică de design */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#d4af37] rounded-full z-0 opacity-50"></div>
          </div>
        </div>
      </section>

      <AlumniSection />

      {/* --- CORPUL PROFESORAL (DINAMIC DIN DB) --- */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1e2a78] font-serif mb-4">Corpul Profesoral</h2>
          <p className="text-gray-500 text-lg">Maeștrii care ghidează noile generații de artiști lirici.</p>
        </div>

        {loading ? (
          <div className="text-center text-[#1e2a78] font-bold text-xl py-10 flex justify-center items-center gap-3">
            <i className="fa-solid fa-circle-notch fa-spin text-[#d4af37]"></i> Se încarcă galeria...
          </div>
        ) : profesori.length === 0 ? (
          <div className="text-center text-gray-500 italic py-10">
            Momentan nu există profesori înregistrați în baza de date.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

            {profesoriSortati.map((prof) => (
              <div key={prof.id} className="bg-white rounded-3xl overflow-hidden shadow-xl">
                
                {/* Zona de Fotografie */}
                <div className="h-80 overflow-hidden relative bg-[#000b1e]">
                  <img 
                    // Dacă profesorul nu are imagine setată în DB, punem un placeholder elegant
                    src={prof.profileImagePath || "https://images.unsplash.com/photo-1514533212735-5df27d970db0?q=80&w=800&auto=format&fit=crop"} 
                    alt={`${prof.firstName} ${prof.lastName}`} 
                    className="w-full h-full object-cover object-top rounded-t-2xl"
                  />
                  {/* Gradient negru peste poză pentru a face textul lizibil */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000b1e] via-[#000b1e]/20 to-transparent"></div>
                  
                  {/* Numele peste poză */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-2">
                      {prof.academicTitle}
                    </p>
                    <h3 className="text-2xl font-serif font-bold leading-tight">
                      {prof.firstName} {prof.lastName}
                    </h3>
                  </div>
                </div>

                {/* Zona de Detalii / Biografie */}
                <div className="p-8 flex-1 flex flex-col">
                  <p className="text-[#1e2a78] font-bold mb-4 flex items-center gap-2 border-b border-gray-100 pb-4">
                    <i className="fa-solid fa-microphone-lines text-[#d4af37]"></i> {prof.specialization}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line flex-1">
                    {prof.biography || "Biografie nespecificată."}
                  </p>
                </div>
                {prof.isDean ? <span className="text-md bg-[#d4af37] text-black font-bold px-2 py-1 rounded">Decan</span> : null}
            </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}