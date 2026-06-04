import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-[#f8fafc] font-['DM_Sans'] min-h-screen">
      
      {/* --- HERO SECTION (Afișul Principal) --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Imagine de fundal (Înlocuiește URL-ul cu poza ta în viitor) */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
          style={{ backgroundImage: "url('poze/pozafundal.jpg')" }}
        ></div>
        
        {/* Overlay gradient pentru a face textul lizibil */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#000b1e]/80 via-[#000b1e]/60 to-[#000b1e]/90"></div>

        {/* Conținutul text de peste imagine */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
          <p className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 text-sm md:text-base animate-fadeIn">
            Facultatea de Arte
          </p>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-2xl">
            Tradiție și Excelență în <br/>
            <span className="text-[#d4af37] italic">Arta Vocală</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Formăm generațiile viitoare de artiști lirici pentru marile scene naționale și internaționale. Descoperă-ți vocea alături de profesioniști desăvârșiți.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admitere" className="bg-[#d4af37] text-[#000b1e] px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              Admitere 2026
            </Link>
            <Link to="/despre-noi" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#000b1e] transition-all">
              Descoperă Facultatea
            </Link>
          </div>
        </div>
      </section>

      {/* --- SECȚIUNEA DE PREZENTARE (De ce noi?) --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1e2a78] mb-4 font-serif">O Scenă pentru Talentul Tău</h2>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Programul nostru de Canto îmbină rigoarea tehnică a școlii clasice cu expresivitatea scenică modernă, oferind studenților un mediu de dezvoltare complet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-16 h-16 bg-[#1e2a78]/10 text-[#1e2a78] rounded-full flex items-center justify-center text-2xl mb-6 group-hover:bg-[#1e2a78] group-hover:text-white transition-colors">
              <i className="fa-solid fa-microphone-lines"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 font-serif">Tehnică Vocală</h3>
            <p className="text-gray-600 leading-relaxed">
              Studiu aprofundat pentru dezvoltarea și protejarea aparatului vocal, axat pe respirație, emisie și dicție în limbile de circulație din repertoriul liric.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-16 h-16 bg-[#d4af37]/10 text-[#d4af37] rounded-full flex items-center justify-center text-2xl mb-6 group-hover:bg-[#d4af37] group-hover:text-white transition-colors">
              <i className="fa-solid fa-masks-theater"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 font-serif">Arta Scenică</h3>
            <p className="text-gray-600 leading-relaxed">
              Dezvoltarea prezenței scenice, mișcare, expresivitate corporală și construcția personajelor de operă și operetă sub îndrumarea regizorilor.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-16 h-16 bg-[#1e2a78]/10 text-[#1e2a78] rounded-full flex items-center justify-center text-2xl mb-6 group-hover:bg-[#1e2a78] group-hover:text-white transition-colors">
              <i className="fa-solid fa-chalkboard-user"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 font-serif">Maeștrii Canto</h3>
            <p className="text-gray-600 leading-relaxed">
              Corpul profesoral este format din soliști activi pe marile scene, oferind un transfer direct de experiență și profesionalism către noile generații.
            </p>
          </div>
        </div>
      </section>

      {/* --- SECȚIUNEA VIZUALĂ / REPERTORIU --- */}
      <section className="py-20 bg-[#000b1e] text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-[#d4af37] font-serif">De la Sală la Spectacol</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              Studenții noștri nu învață doar în sălile de curs. Prin parteneriatele strategice cu instituțiile de cultură, asigurăm practică directă pe scenă, în producții reale de operă, operetă și concerte vocal-simfonice.
            </p>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center gap-3"><i className="fa-solid fa-check text-[#d4af37]"></i> Masterclass-uri cu soliști internaționali</li>
              <li className="flex items-center gap-3"><i className="fa-solid fa-check text-[#d4af37]"></i> Recitaluri și concerte deschise publicului</li>
              <li className="flex items-center gap-3"><i className="fa-solid fa-check text-[#d4af37]"></i> Pregătire pentru audiții și concursuri de canto</li>
            </ul>
            <div className="pt-4">
              <Link to="/parteneri" className="text-white hover:text-[#d4af37] font-bold border-b-2 border-[#d4af37] pb-1 transition-colors inline-flex items-center gap-2">
                Vezi Instituțiile Partenere <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className="relative">
            {/* Imagine laterală (Unsplash) */}
            <img 
              src="poze/studenta.jpg" 
              alt="Studenta Canto" 
              className="rounded-2xl shadow-2xl z-10 relative object-cover h-[500px] w-full"
            />
            {/* Element de design decorativ (pătrat auriu sub poză) */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-[#d4af37] rounded-2xl z-0 hidden md:block"></div>
          </div>
        </div>
      </section>

    </div>
  );
}