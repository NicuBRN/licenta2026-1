import ScrollReveal from '../components/ScrollReveal';

export default function Parteneri() {
  const parteneri = [
    {
      id: 1,
      nume: 'Teatrul Național de Operă și Operetă "Nae Leonard"',
      tip: 'Instituție Culturală',
      descriere: 'Parteneriat strategic pentru organizarea de stagiuni studențești, audiții și integrarea tinerelor talente în corul și ansamblul soliștilor teatrului.',
      imagine: 'parteneri/tnoonl.jpg',
      link: 'https://www.naeleonard.ro/'
    },
    {
      id: 2,
      nume: 'Casa Artelor',
      tip: 'Instituție Culturală',
      descriere: 'Colaborare pentru concertele camerale și recitalurile studenților, oferind o platformă de debut și expunere în fața publicului local.',
      imagine: 'parteneri/casa-artelor.jpg',
      link: 'https://www.facebook.com/CasaArtelorGL'
    },
    {
      id: 3,
      nume: 'Teatrul Dramatic "Fani Tardini"',
      tip: 'Instituție Culturală',
      descriere: 'Sprijin pentru cursurile de arta actorului, mișcare scenică și ateliere de regie pentru studenții secției de Canto.',
      imagine: 'parteneri/dramatic.jpg',
      link: 'https://www.fanitardini.ro/'
    }
  ];

  const festivaluri = [
    {
      id: 1,
      nume: 'Festivalul Internațional "Leonard"',
      tip: 'Festival de Operă',
      descriere: 'Studenții noștri participă activ la masterclass-urile și evenimentele conexe organizate în cadrul acestui prestigios festival anual.',
      imagine: 'parteneri/fil.jpg',
      link: 'https://naeleonard.ro/spectacol/fil21/'
    },
    {
      id: 2,
      nume: 'Bucharest Opera Festival',
      tip: 'Festival Internațional',
      descriere: 'Oportunități de vizionare și implicare în producții de anvergură națională, aducând studenții în contact cu marii soliști ai României.',
      imagine: 'parteneri/bof.jpg',
      link: 'https://operanb.ro/calendar/'
    },
    {
      id: 3,
      nume: 'Festivalul Național Studențesc de Teatru Contemporan - ActFest XIII',
      tip: 'Festival de Teatru',
      descriere: 'Aprofundarea tehnicilor vocale specifice perioadei baroce și renascentiste prin ateliere și recitaluri de specialitate.',
      imagine: 'parteneri/actfest.jpg',
      link: 'https://www.viata-libera.ro/magazin/261219-festival-de-teatru,-cu-intrare-libera,-la-galati'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-['DM_Sans'] pb-24">
      
      {/* HEADER-UL PAGINII (Fundal Întunecat) */}
      <div className="bg-[#000b1e] text-white pt-36 pb-32 px-6 text-center">
         <ScrollReveal>
            <p className="text-[#d4af37] font-bold text-xs uppercase tracking-widest mb-4">Colaborări de Prestigiu</p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Scena e a Ta</h1>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
              Prin rețeaua noastră de parteneri instituționali, studenții beneficiază de oportunități reale de practică artistică, masterclass-uri și debuturi în producții profesioniste încă din anii de studiu.
            </p>
         </ScrollReveal>
      </div>

      {/* SECȚIUNEA DE CARDURI (Suprapusă peste header) */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-10">
        
        {/* Titlul Secțiunii */}
        <div className="mb-10 flex items-center gap-3">
           <div className="w-1.5 h-8 bg-[#d4af37]"></div>
           <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#d4af37]">Instituții Partenere</h2>
        </div>

        {/* Grila cu Parteneri */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {parteneri.map((partener, index) => (
            <ScrollReveal key={partener.id} delay={index * 0.2}>
              <a 
                href={partener.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-[#d4af37]/50 h-full flex flex-col"
              >
                {/* Zona cu Fotografia */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img 
                    src={partener.imagine} 
                    alt={partener.nume} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay care apare doar la hover */}
                  <div className="absolute inset-0 bg-[#000b1e]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="bg-[#d4af37] text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <i className="fa-solid fa-arrow-up-right-from-square text-lg"></i>
                    </div>
                  </div>
                </div>

                {/* Zona cu Textul */}
                <div className="p-8 text-center flex flex-col flex-1">
                  <h3 className="text-xl font-serif font-bold text-[#000b1e] mb-2 group-hover:text-[#d4af37] transition-colors">{partener.nume}</h3>
                  <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-6">{partener.tip}</p>
                  
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">
                    {partener.descriere}
                  </p>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>

    

        {/* Evenimente și Festivaluri */}
        <div className="max-w-7xl mx-auto px-6 mt-32 border-t border-gray-200 pt-20">
        <ScrollReveal>
          <div className="mb-12 flex items-center gap-4">
             <div className="w-2 h-10 bg-[#1e2a78]"></div>
             <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#000b1e]">Festivaluri</h2>
          </div>
        </ScrollReveal>

        {/* Grila aliniată perfect (items-stretch) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {festivaluri.map((festival, index) => (
            <ScrollReveal key={festival.id} delay={index * 0.1}>
              <a 
                href={festival.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-[#1e2a78]/50 h-full flex flex-col"
              >
                <div className="relative h-56 shrink-0 overflow-hidden bg-gray-100">
                  <img src={festival.imagine} alt={festival.nume} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-[#000b1e]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <div className="bg-[#1e2a78] text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <i className="fa-solid fa-arrow-up-right-from-square text-lg"></i>
                    </div>
                  </div>
                </div>

                <div className="p-8 text-center flex flex-col flex-1">
                  <h3 className="text-xl font-serif font-bold text-[#000b1e] mb-2 group-hover:text-[#1e2a78] transition-colors">{festival.nume}</h3>
                  <p className="text-[#1e2a78] text-xs font-bold uppercase tracking-wider mb-6 shrink-0">{festival.tip}</p>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1 flex items-center justify-center">
                    {festival.descriere}
                  </p>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>

      </div>
  );
}