import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Verificăm pe ce pagină suntem pentru a colora butonul activ
  const isActive = (path) => location.pathname === path;

  // Efect pentru a schimba culoarea navbar-ului când dăm scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Acasă', path: '/' },
    { name: 'Despre Noi', path: '/despre-noi' },
    { name: 'Admitere', path: '/admitere' },
    { name: 'Galerie', path: '/galerie' },
    { name: 'Parteneri', path: '/parteneri' },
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
            <h1 className="text-white font-serif font-bold text-xl tracking-wide">Muzică <span className="text-[#d4af37]">Arte</span></h1>
            <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em]">Galați</p>
          </div>
        </Link>

        {/* MENIU DESKTOP */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${
                isActive(link.path) 
                  ? 'text-[#d4af37]' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {link.name}
              {/* Linie aurie sub link-ul activ */}
              {isActive(link.path) && (
                <div className="h-0.5 w-full bg-[#d4af37] mt-1 rounded-full animate-fadeIn"></div>
              )}
            </Link>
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
        mobileMenuOpen ? 'max-h-96 border-t border-gray-800' : 'max-h-0'
      }`}>
        <div className="flex flex-col px-6 py-4 space-y-4">
          {navLinks.map((link) => (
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
          ))}
        </div>
      </div>
    </nav>
  );
}