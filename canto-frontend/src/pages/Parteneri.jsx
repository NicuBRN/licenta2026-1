export default function Parteneri() {
  return (
    <div className="bg-[#f8fafc] min-h-screen font-['DM_Sans'] pb-24">
      
      {/* --- HEADER SECȚIUNE --- */}
      <section className="bg-[#000b1e] text-white pt-32 pb-24 px-6 text-center relative overflow-hidden">
        {/* Accente luminoase de design */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#d4af37] rounded-full mix-blend-multiply filter blur-[150px] opacity-20"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#1e2a78] rounded-full mix-blend-screen filter blur-[150px] opacity-40"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 text-sm">Colaborări de Prestigiu</p>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white drop-shadow-md">
            Scena e a Ta
          </h1>
          <p className="text-lg text-gray-300 font-light leading-relaxed">
            Prin rețeaua noastră de parteneri instituționali, studenții beneficiază de oportunități reale de practică artistică, masterclass-uri și debuturi în producții profesioniste încă din anii de studiu.
          </p>
        </div>
      </section>

      {/* --- GRID PARTENERI --- */}
      <section className="max-w-7xl mx-auto px-6 -mt-10 relative z-10">
        
        {/* Categoria 1: Parteneri Strategici */}
        <div className="mb-16">
          <h2 className="text-2xl font-serif font-bold text-[#1e2a78] border-l-4 border-[#d4af37] pl-4 mb-8">
            Teatre și Opere Partenere
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card Partener Principal */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border-b-4 border-[#d4af37] hover:-translate-y-2 transition-transform duration-300 group">
              <div className="h-32 flex items-center justify-center mb-6 border-b border-gray-100 pb-6">
                {/* Aici poți pune logoul real al teatrului în viitor folosind un tag <img> */}
                <i className="fa-solid fa-masks-theater text-6xl text-[#1e2a78] group-hover:scale-110 transition-transform"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 text-center mb-3 font-serif">
                Teatrul Național de Operă și Operetă "Nae Leonard"
              </h3>
              <p className="text-gray-500 text-center text-sm mb-4">Galați</p>
              <p className="text-gray-600 text-sm leading-relaxed text-center">
                Parteneriat strategic pentru organizarea de stagiuni studențești, audiții și integrarea tinerelor talente în corul și ansamblul soliștilor teatrului.
              </p>
            </div>

            {/* Card Partener 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-32 flex items-center justify-center mb-6 border-b border-gray-100 pb-6">
                <i className="fa-solid fa-music text-5xl text-gray-300 group-hover:text-[#1e2a78] transition-colors"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 text-center mb-3 font-serif">
                Casa Artelor
              </h3>
              <p className="text-gray-500 text-center text-sm mb-4">Instituție Culturală</p>
              <p className="text-gray-600 text-sm leading-relaxed text-center">
                Colaborare pentru concertele camerale și recitalurile studenților, oferind o platformă de debut și expunere în fața publicului local.
              </p>
            </div>

            {/* Card Partener 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-32 flex items-center justify-center mb-6 border-b border-gray-100 pb-6">
                <i className="fa-solid fa-building-columns text-5xl text-gray-300 group-hover:text-[#1e2a78] transition-colors"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 text-center mb-3 font-serif">
                Teatrul Dramatic
              </h3>
              <p className="text-gray-500 text-center text-sm mb-4">Instituție Culturală</p>
              <p className="text-gray-600 text-sm leading-relaxed text-center">
                Sprijin pentru cursurile de arta actorului, mișcare scenică și ateliere de regie pentru studenții secției de Canto.
              </p>
            </div>

          </div>
        </div>

        {/* Categoria 2: Evenimente și Festivaluri (Opțional, pentru a umple pagina frumos) */}
        <div>
          <h2 className="text-2xl font-serif font-bold text-[#1e2a78] border-l-4 border-[#d4af37] pl-4 mb-8">
            Festivaluri și Concursuri
          </h2>
          <div className="bg-white rounded-3xl p-10 shadow-md border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <i className="fa-solid fa-award text-4xl text-[#d4af37] mb-4"></i>
                <h4 className="font-bold text-gray-800">Festivalul Internațional de Canto</h4>
                <p className="text-sm text-gray-500 mt-2">Partener Educațional</p>
              </div>
              <div>
                <i className="fa-solid fa-microphone-lines text-4xl text-[#d4af37] mb-4"></i>
                <h4 className="font-bold text-gray-800">Concursul Tinerelor Talente</h4>
                <p className="text-sm text-gray-500 mt-2">Sponsor & Juriu</p>
              </div>
              <div>
                <i className="fa-solid fa-compact-disc text-4xl text-[#d4af37] mb-4"></i>
                <h4 className="font-bold text-gray-800">Gala Absolvenților</h4>
                <p className="text-sm text-gray-500 mt-2">Co-Organizator</p>
              </div>
              <div>
                <i className="fa-solid fa-globe text-4xl text-[#d4af37] mb-4"></i>
                <h4 className="font-bold text-gray-800">Masterclass-uri Europene</h4>
                <p className="text-sm text-gray-500 mt-2">Program de Schimb</p>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}