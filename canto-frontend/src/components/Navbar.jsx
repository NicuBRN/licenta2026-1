import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Verificăm pe ce pagină suntem pentru a colora butonul activ
  const isActive = (path) => location.pathname === path;
  
  // Verificăm dacă suntem pe oricare dintre paginile de evenimente pentru a ține dropdown-ul aprins
  const isEventsActive = location.pathname.includes('/evenimente');

  // Efect pentru a schimba culoarea navbar-ului când dăm scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Am modificat array-ul ca să suporte dropdown pentru Evenimente
  const navLinks = [
    { name: 'Acasă', path: '/' },
    { name: 'Despre Noi', path: '/despre-noi' },
    { name: 'Admitere', path: '/admitere' },
    { name: 'Galerie', path: '/galerie' },
    { name: 'Parteneri', path: '/parteneri' },
    { 
      name: 'Evenimente', 
      dropdown: [
        { name: 'Spectacole Viitoare', path: '/evenimente-viitoare', icon: 'fa-regular fa-calendar-check' },
        { name: 'Arhiva spectacolelor', path: '/evenimente-trecute', icon: 'fa-solid fa-clock-rotate-left' }
      ]
    },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 font-['DM_Sans'] ${
      isScrolled ? 'bg-[#000b1e]/95 backdrop-blur-md shadow-lg py-3' : 'bg-[#000b1e] py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#d4af37] rounded-full flex items-center justify-center text-[#000b1e] text-xl transform group-hover:rotate-12 transition-transform">
            <i className="fa-solid fa-music"></i>
          </div>
          <div>
            <h1 className="text-white font-serif font-bold text-xl tracking-wide">Arte | <span className="text-[#d4af37]">Muzică</span></h1>
            <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em]">Galați</p>
          </div>
        </Link>

        {/* MENIU DESKTOP */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            link.dropdown ? (
              // --- RANDARE PENTRU DROPDOWN (Evenimente) ---
              <div key={link.name} className="relative group py-2">
                <button className={`flex items-center gap-1 text-sm font-bold uppercase tracking-wider transition-colors ${
                  isEventsActive ? 'text-[#d4af37]' : 'text-gray-300 hover:text-white'
                }`}>
                  {link.name} <i className="fa-solid fa-chevron-down text-[10px] ml-1"></i>
                </button>
                
                {/* Linia aurie sub buton (dacă suntem pe oricare pagină de evenimente) */}
                {isEventsActive && (
                  <div className="absolute bottom-0 left-0 h-0.5 w-full bg-[#d4af37] rounded-full animate-fadeIn"></div>
                )}

                {/* Sub-meniul ascuns */}
                <div className="absolute top-full left-0 mt-0 w-56 bg-white text-black rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100 z-50 overflow-hidden">
                  {link.dropdown.map(drop => (
                    <Link 
                      key={drop.name} 
                      to={drop.path} 
                      className={`block px-5 py-4 transition-colors font-bold border-b border-gray-50 last:border-0 ${
                        isActive(drop.path) ? 'bg-[#f8f9fa] text-[#d4af37]' : 'hover:bg-[#f8f9fa] hover:text-[#d4af37]'
                      }`}
                    >
                      <i className={`${drop.icon} mr-2`}></i> {drop.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              // --- RANDARE PENTRU LINK-URI NORMALE ---
              <div key={link.name} className="relative py-2">
                <Link 
                  to={link.path} 
                  className={`text-sm font-bold uppercase tracking-wider transition-colors ${
                    isActive(link.path) ? 'text-[#d4af37]' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
                {/* Linie aurie sub link-ul activ */}
                {isActive(link.path) && (
                  <div className="absolute bottom-0 left-0 h-0.5 w-full bg-[#d4af37] rounded-full animate-fadeIn"></div>
                )}
              </div>
            )
          ))}
        </div>

        {/* BUTON MENIU MOBIL */}
        <button 
          className="md:hidden text-white text-2xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>

      </div>

      {/* MENIU MOBIL (Dropdown) */}
      <div className={`md:hidden absolute w-full bg-[#000b1e] transition-all duration-300 overflow-hidden ${
        mobileMenuOpen ? 'max-h-[500px] border-t border-gray-800' : 'max-h-0'
      }`}>
        <div className="flex flex-col px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            link.dropdown ? (
              // Structură pentru dropdown pe mobil
              <div key={link.name} className="flex flex-col space-y-3">
                <span className="text-gray-500 text-sm font-bold uppercase tracking-widest border-b border-gray-800 pb-2">{link.name}</span>
                {link.dropdown.map(drop => (
                  <Link 
                    key={drop.name} 
                    to={drop.path} 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-lg font-bold pl-4 transition-colors flex items-center ${
                      isActive(drop.path) ? 'text-[#d4af37]' : 'text-gray-300'
                    }`}
                  >
                    <i className={`${drop.icon} mr-3 text-sm opacity-70`}></i> {drop.name}
                  </Link>
                ))}
              </div>
            ) : (
              // Link normal pe mobil
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg font-bold transition-colors ${
                  isActive(link.path) ? 'text-[#d4af37]' : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            )
          ))}
        </div>
      </div>
    </nav>
  );
}