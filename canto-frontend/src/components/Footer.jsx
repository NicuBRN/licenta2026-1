export default function Footer() {
  return (
    <footer className="bg-[#0f050d] text-[#e0cfb3] py-12 border-t border-[#d4af37]/30 mt-auto">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Branding și Copyright */}
        <div className="flex flex-col">
          <h3 className="text-2xl font-serif text-[#d4af37] mb-4">Facultatea de Arte | Muzică</h3>
          <p className="text-sm mb-6 text-gray-400">
            Tradiție și excelență în arta interpretativă vocală. Formăm generațiile viitoare de artiști lirici pe scenele naționale și internaționale.
          </p>
          <p className="text-xs text-gray-500 mt-auto">
            &copy; {new Date().getFullYear()} Facultatea de Arte. Toate drepturile rezervate.
          </p>
        </div>

        {/* Link-uri Externe Oficiale */}
        <div className="flex flex-col">
          <h4 className="text-lg font-bold text-white mb-4">Legături Utile</h4>
          <ul className="space-y-3">
            <li>
              <a href="https://www.ugal.ro" target="_blank" rel="noreferrer" className="hover:text-[#d4af37] transition-colors">
                Universitatea "Dunărea de Jos" Galați
              </a>
            </li>
            <li>
              <a href="https://arte.ugal.ro" target="_blank" rel="noreferrer" className="hover:text-[#d4af37] transition-colors">
                Facultatea de Arte
              </a>
            </li>
            <li>
              <a href="https://naeleonard.ro" target="_blank" rel="noreferrer" className="hover:text-[#d4af37] transition-colors">
                Teatrul Național de Operă și Operetă "Nae Leonard"
              </a>
            </li>
          </ul>
        </div>

        {/* Ghiduri Studenți (Descărcare PDF) */}
        <div className="flex flex-col">
          <h4 className="text-lg font-bold text-white mb-4">Resurse Studenți</h4>
          <div className="space-y-4">
            <a 
              href="/docs/ghid-licenta.pdf"
              target="_blank"
              download
              className="flex items-center gap-3 bg-[#1a0b16] border border-[#d4af37]/50 p-3 rounded hover:bg-[#d4af37] hover:text-black transition-all group"
            >
              <i className="fa-solid fa-file-pdf text-[#d4af37] group-hover:text-black"></i>
              <span className="font-medium">Ghid Student - Licență (PDF)</span>
            </a>
            <a 
              href="/docs/ghid-master.pdf" 
              download
              className="flex items-center gap-3 bg-[#1a0b16] border border-[#d4af37]/50 p-3 rounded hover:bg-[#d4af37] hover:text-black transition-all group"
            >
              <i className="fa-solid fa-file-pdf text-[#d4af37] group-hover:text-black"></i>
              <span className="font-medium">Ghid Student - Master (PDF)</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}