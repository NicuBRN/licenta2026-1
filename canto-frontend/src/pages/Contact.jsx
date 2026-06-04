import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        // Resetăm mesajul de succes după 5 secunde
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('idle');
        alert('Eroare: ' + data.message);
      }
    } catch (error) {
      console.error(error);
      setStatus('idle');
      alert('Eroare de conexiune la server. Te rugăm să încerci mai târziu.');
    }
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen font-['DM_Sans'] pb-20">
      
      {/* --- HEADER SECȚIUNE --- */}
      <section className="bg-[#000b1e] text-white pt-32 pb-32 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#1e2a78] rounded-full mix-blend-screen filter blur-[100px] opacity-50"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white drop-shadow-md">
            Suntem Aici Pentru <span className="text-[#d4af37]">Tine</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light">
            Ai întrebări despre procesul de admitere, repertoriu sau organizarea cursurilor? Contactează secretariatul Facultății de Arte.
          </p>
        </div>
      </section>

      {/* --- ZONA PRINCIPALĂ DE CONTACT --- */}
      <section className="max-w-7xl mx-auto px-6 -mt-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* COLOANA STÂNGA: Informații de Contact + Harta */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Card Adresă */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-start gap-6 hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-[#1e2a78]/10 rounded-full flex items-center justify-center shrink-0">
                <i className="fa-solid fa-location-dot text-2xl text-[#1e2a78]"></i>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-gray-800 mb-2">Adresă Secretariat</h3>
                <p className="text-gray-600 leading-relaxed">
                  Strada Domnească nr. 111<br/>
                  Galați, România
                </p>
              </div>
            </div>

            {/* Card Telefon */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-start gap-6 hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-[#d4af37]/10 rounded-full flex items-center justify-center shrink-0">
                <i className="fa-solid fa-phone text-2xl text-[#d4af37]"></i>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-gray-800 mb-2">Telefon</h3>
                <p className="text-gray-600 leading-relaxed">
                  0236 412 123<br/>
                  <span className="text-sm text-gray-400">Luni - Vineri: 09:00 - 15:00</span>
                </p>
              </div>
            </div>

            {/* Card Email */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-start gap-6 hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-[#1e2a78]/10 rounded-full flex items-center justify-center shrink-0">
                <i className="fa-solid fa-envelope text-2xl text-[#1e2a78]"></i>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-gray-800 mb-2">Email Oficial</h3>
                <p className="text-gray-600 leading-relaxed">
                  contact@arte-canto.ro
                </p>
              </div>
            </div>

            {/* --- HARTA GOOGLE MAPS --- */}
            <div className="bg-white p-2 rounded-3xl shadow-lg border border-gray-100 overflow-hidden h-72 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2780.999238914041!2d28.053158076634713!3d45.43735163711902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b6dee59a43a6d5%3A0xc62bbda115a30d5b!2sStrada%20Domneasc%C4%83%20111%2C%20Gala%C8%9Bi%20800201!5e0!3m2!1sen!2sro!4v1717528345123!5m2!1sen!2sro" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl"
                title="Harta Locație Facultate"
              ></iframe>
            </div>

          </div>

          {/* COLOANA DREAPTA: Formular de Mesaj */}
          <div className="lg:col-span-7">
            <div className="bg-white p-10 rounded-3xl shadow-xl border-t-4 border-[#1e2a78] h-full flex flex-col">
              <h2 className="text-3xl font-serif font-bold text-[#1e2a78] mb-8">Lasă-ne un mesaj</h2>
              
              {status === 'success' ? (
                <div className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-2xl text-center animate-fadeIn flex-1 flex flex-col items-center justify-center">
                  <i className="fa-solid fa-circle-check text-5xl mb-4 text-green-500"></i>
                  <h3 className="text-2xl font-bold mb-2">Mesaj Trimis!</h3>
                  <p>Îți mulțumim! Vom reveni cu un răspuns pe adresa ta de email în cel mai scurt timp.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600 uppercase tracking-wide">Nume Complet</label>
                      <input 
                        type="text" name="name" required value={formData.name} onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl outline-none focus:border-[#d4af37] focus:bg-white transition-colors" 
                        placeholder="ex: Popescu Ion"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600 uppercase tracking-wide">Adresă de Email</label>
                      <input 
                        type="email" name="email" required value={formData.email} onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl outline-none focus:border-[#d4af37] focus:bg-white transition-colors" 
                        placeholder="ex: ion@email.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-600 uppercase tracking-wide">Subiect</label>
                    <input 
                      type="text" name="subject" required value={formData.subject} onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl outline-none focus:border-[#d4af37] focus:bg-white transition-colors" 
                      placeholder="ex: Întrebare probă practică admitere"
                    />
                  </div>

                  <div className="space-y-2 flex-1 flex flex-col">
                    <label className="text-sm font-bold text-gray-600 uppercase tracking-wide mb-2">Mesajul tău</label>
                    <textarea 
                      name="message" required value={formData.message} onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl outline-none focus:border-[#d4af37] focus:bg-white transition-colors resize-none flex-1" 
                      placeholder="Scrie mesajul tău aici..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === 'sending'}
                    className="w-full bg-[#1e2a78] text-white p-5 rounded-xl font-bold text-lg hover:bg-blue-900 transition-colors shadow-lg flex justify-center items-center gap-3 disabled:opacity-70 mt-auto"
                  >
                    {status === 'sending' ? (
                      <><i className="fa-solid fa-circle-notch fa-spin"></i> Se trimite...</>
                    ) : (
                      <><i className="fa-regular fa-paper-plane"></i> Trimite Mesajul</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}