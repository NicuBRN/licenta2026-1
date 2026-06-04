import ScrollReveal from './ScrollReveal';

export default function AlumniSection() {
  const alumni = [
    {
      id: 1,
      name: "Tudorel State",
      role: "Tenor",
      location: "Teatrul Național de Operă și Operetă „Nae Leonard”",
      quote: "Tehnica vocală și rigoarea scenei pe care le-am dobândit aici mi-au deschis porțile către marile roluri.",
      image: "/absolventi/tudorel.jpg"
    },
    {
      id: 2,
      name: "Constantin Lupu",
      role: "Bariton",
      location: "Teatrul Național de Operă și Operetă „Nae Leonard”",
      quote: "Scena nu iartă, dar profesorii de aici m-au învățat cum să o transform în cel mai bun prieten al meu.",
      image: "absolventi/costica.jpg"
    },
    {
      id: 3,
      name: "Bianca Dimian",
      role: "Soprană",
      location: "Teatrul Național de Operă și Operetă „Nae Leonard”",
      quote: "O școală care nu îți oferă doar o diplomă, ci un fundament tehnic absolut necesar pentru o carieră de succes.",
      image: "absolventi/bianca.jpg"
    }
  ];

  return (
    <section className="py-24 bg-[#000b1e] text-white font-['DM_Sans'] relative overflow-hidden">
      {/* Element de design fundal */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37] rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Povești de <span className="text-[#d4af37]">Succes</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm">
              Descoperă parcursul absolvenților noștri care astăzi dau viață personajelor pe marile scene ale țării și ale lumii.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {alumni.map((absolvent, index) => (
            <ScrollReveal key={absolvent.id} delay={index * 0.2}>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors h-full flex flex-col group">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={absolvent.image} 
                    alt={absolvent.name} 
                    className="w-16 h-16 object-cover rounded-full border-2 border-[#d4af37] group-hover:scale-110 transition-transform duration-500"
                  />
                  <div>
                    <h3 className="text-lg font-bold font-serif text-[#d4af37] leading-tight">{absolvent.name}</h3>
                    <p className="text-xs text-gray-300 font-bold uppercase tracking-wider">{absolvent.role}</p>
                  </div>
                </div>
                
                <p className="text-sm text-gray-400 italic mb-4 flex-1">
                  "{absolvent.quote}"
                </p>
                
                <div className="mt-auto pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-gray-300">
                  <i className="fa-solid fa-masks-theater text-[#1e2a78]"></i>
                  <span>{absolvent.location}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}