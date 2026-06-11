import { useState, useEffect } from 'react';
import ScrollReveal from '../components/ScrollReveal';

export default function Admitere() {
  const [activeTab, setActiveTab] = useState('licenta');
  const [admitereData, setAdmitereData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // State pentru a controla care secțiune (acordeon) este deschisă
  const [openSection, setOpenSection] = useState('dosar');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/admitere');
        const data = await res.json();
        if (data.success) {
          setAdmitereData({
            licenta: data.data.find(d => d.tip === 'licenta'),
            master: data.data.find(d => d.tip === 'master')
          });
        }
      } catch (err) {
        console.error("Eroare la încărcarea datelor:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Funcție ajutătoare pentru transformarea textului din DB în liste frumoase cu iconiță
  const renderList = (text) => {
    if (!text) return <p className="text-gray-500 italic">Informații indisponibile momentan.</p>;
    return (
      <ul className="space-y-3">
        {text.split('\n').map((item, index) => (
          item.trim() !== "" && (
            <li key={index} className="flex items-start gap-3 text-gray-700">
              <i className="fa-solid fa-check text-[#d4af37] mt-1"></i>
              <span className="leading-relaxed">{item}</span>
            </li>
          )
        ))}
      </ul>
    );
  };

  // Componentă internă pentru Acordeon (ca să nu repetăm codul de 3 ori)
  const AccordionItem = ({ id, title, icon, content }) => {
    const isOpen = openSection === id;
    return (
      <div className="border border-gray-100 rounded-2xl bg-white shadow-sm overflow-hidden mb-4 transition-all duration-300">
        <button 
          onClick={() => setOpenSection(isOpen ? '' : id)}
          className={`w-full px-8 py-5 flex items-center justify-between text-left transition-colors ${isOpen ? 'bg-[#f8fafc]' : 'hover:bg-gray-50'}`}
        >
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[#1e2a78] text-white' : 'bg-[#1e2a78]/10 text-[#1e2a78]'}`}>
              <i className={`fa-solid ${icon}`}></i>
            </div>
            <h3 className={`font-serif font-bold text-xl ${isOpen ? 'text-[#1e2a78]' : 'text-gray-800'}`}>
              {title}
            </h3>
          </div>
          <i className={`fa-solid fa-chevron-down transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#d4af37]' : 'text-gray-400'}`}></i>
        </button>
        
        <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="p-8 border-t border-gray-50 bg-white">
            {content}
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="text-[#1e2a78] font-bold text-xl flex items-center gap-3">
          <i className="fa-solid fa-spinner fa-spin text-[#d4af37] text-3xl"></i> Se încarcă datele de admitere...
        </div>
      </div>
    );
  }

  const currentData = activeTab === 'licenta' ? admitereData?.licenta : admitereData?.master;

  return (
    <div className="bg-[#f8fafc] min-h-screen font-['DM_Sans'] pb-24">
      
      {/* HEADER SECȚIUNE */}
      <section className="bg-[#000b1e] text-white pt-32 pb-24 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white drop-shadow-md">
          Admitere <span className="text-[#d4af37]">{currentData?.sesiune || '2026'}</span>
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light">
          Primul pas către marile scene ale lumii. Consultă calendarul, locurile disponibile și pregătește-ți repertoriul pentru concurs.
        </p>
      </section>

      <div className="max-w-6xl mx-auto px-6 -mt-10 relative z-10">
        
        {/* SELECTOR TAB-URI */}
        <div className="bg-white p-2 rounded-full shadow-xl flex flex-col sm:flex-row justify-center max-w-fit mx-auto mb-16 border border-gray-100">
          <button
            onClick={() => { setActiveTab('licenta'); setOpenSection('dosar'); }}
            className={`px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 ${activeTab === 'licenta' ? 'bg-[#1e2a78] text-[#d4af37] shadow-md' : 'text-gray-500 hover:text-[#1e2a78]'}`}
          >
            Studii de Licență
          </button>
          <button
            onClick={() => { setActiveTab('master'); setOpenSection('dosar'); }}
            className={`px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 ${activeTab === 'master' ? 'bg-[#1e2a78] text-[#d4af37] shadow-md' : 'text-gray-500 hover:text-[#1e2a78]'}`}
          >
            Studii de Masterat
          </button>
        </div>

        {currentData && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-fadeIn">
            
            {/* COLOANA STÂNGA: Info Rapide (Calendar & Locuri) */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-[#1e2a78] relative overflow-hidden">
                <i className="fa-regular fa-calendar absolute -right-6 -top-6 text-9xl text-gray-50 opacity-50"></i>
                <h3 className="text-xl font-bold text-gray-800 mb-6 font-serif relative z-10">Calendar Concurs</h3>
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-gray-500">Înscrieri</span>
                    <span className="font-bold text-[#1e2a78] text-right">{currentData.inscrieri}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-gray-500">Probă Practică</span>
                    <span className="font-bold text-[#d4af37] text-right">{currentData.probaPractica}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-[#d4af37] relative overflow-hidden">
                <i className="fa-solid fa-users absolute -right-6 -top-6 text-9xl text-gray-50 opacity-50"></i>
                <h3 className="text-xl font-bold text-gray-800 mb-6 font-serif relative z-10">Locuri Disponibile</h3>
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-gray-500">Locuri la Buget</span>
                    <span className="font-bold text-2xl text-[#1e2a78] bg-[#1e2a78]/10 px-4 py-1 rounded-lg">{currentData.locuriBuget}</span>
                  </div>
                  <div className="flex justify-between pt-1 items-center">
                    <span className="text-gray-500">Locuri cu Taxă</span>
                    <span className="font-bold text-xl text-gray-700 bg-gray-100 px-4 py-1 rounded-lg">{currentData.locuriTaxa}</span>
                  </div>
                </div>
              </div>

              {/* Buton Descărcare PDF */}
              <a href={`/docs/ghid-${activeTab}.pdf`} target="_blank" rel="noopener noreferrer" 
                 className="w-full flex items-center justify-center gap-3 bg-gray-900 text-white p-5 rounded-2xl font-bold hover:bg-[#d4af37] hover:text-black transition-colors shadow-lg group">
                <i className="fa-solid fa-file-pdf text-2xl group-hover:-translate-y-1 transition-transform"></i>
                Descărcați Ghidul Complet (PDF)
              </a>

            </div>

            {/* COLOANA DREAPTA: Acordeoane cu Texte Lungi */}
            <div className="lg:col-span-8">
              <AccordionItem 
                id="dosar" 
                title="Dosar de Înscriere" 
                icon="fa-folder-open" 
                content={renderList(currentData.dosar)} 
              />
              <AccordionItem 
                id="repertoriu" 
                title="Repertoriu Solicitat" 
                icon="fa-music" 
                content={renderList(currentData.repertoriu)} 
              />
              <AccordionItem 
                id="evaluare" 
                title="Criterii de Evaluare" 
                icon="fa-clipboard-check" 
                content={<p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">{currentData.evaluare}</p>} 
              />
            </div>

          </div>
        )}
      </div>
    </div>
  );
}