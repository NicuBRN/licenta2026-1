import { useState, useEffect } from 'react';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('profesori');
  const [editingProf, setEditingProf] = useState(null);
  
  // --- STATE-URI PENTRU BAZA DE DATE ---
  const [profesori, setProfesori] = useState([]); 
  const [profForm, setProfForm] = useState({      
    firstName: '', lastName: '', academicTitle: '', specialization: '', biography: '', profileImagePath: ''
  });

  const [admitere, setAdmitere] = useState({
    licenta: { sesiune: "", inscrieri: "", probaPractica: "", locuriBuget: "", locuriTaxa: "", dosar: "", repertoriu: "", evaluare: "" },
    master: { sesiune: "", inscrieri: "", probaPractica: "", locuriBuget: "", locuriTaxa: "", dosar: "", repertoriu: "", evaluare: "" }
  });

  const [footerData, setFooterData] = useState({ telefon: "", email: "", adresa: "" });
  const [galerie, setGalerie] = useState([]);
  const [newPhotoPath, setNewPhotoPath] = useState('');
  
  // --- NOU: STATE PENTRU MESAJE ---
  const [mesaje, setMesaje] = useState([]);

  const handleAdmitereChange = (nivel, field, value) => {
    setAdmitere(prev => ({ ...prev, [nivel]: { ...prev[nivel], [field]: value } }));
  };

  // ==========================================
  // FUNCȚII DE CONEXIUNE LA BAZA DE DATE
  // ==========================================

  useEffect(() => {
    fetchProfessors();
    fetchAdmitereData();
    fetchFooterData();
    fetchGallery();
    fetchMessages(); // Apelăm și mesajele
  }, []);

  const fetchProfessors = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/professors');
      const data = await res.json();
      if (data.success) setProfesori(data.data);
    } catch (err) { console.error("Eroare la încărcare profesori:", err); }
  };

  const fetchAdmitereData = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/admitere');
      const data = await res.json();
      if (data.success && data.data.length > 0) {
        const licentaData = data.data.find(d => d.tip === 'licenta');
        const masterData = data.data.find(d => d.tip === 'master');
        setAdmitere({ licenta: licentaData || admitere.licenta, master: masterData || admitere.master });
      }
    } catch (err) { console.error("Eroare admitere:", err); }
  };

  const fetchFooterData = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/footer');
      const data = await res.json();
      if (data.success && data.data) setFooterData(data.data);
    } catch (err) { console.error("Eroare footer:", err); }
  };

  const fetchGallery = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/gallery');
      const data = await res.json();
      if (data.success) setGalerie(data.data);
    } catch (err) { console.error("Eroare la încărcare galerie:", err); }
  };

  // --- NOU: Extragere Mesaje ---
  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('adminToken'); // Token necesar pentru rute securizate
      const res = await fetch('http://localhost:5000/api/messages', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) setMesaje(data.data);
    } catch (err) { console.error("Eroare la încărcare mesaje:", err); }
  };

  // ==========================================
  // FUNCȚII SALVARE (POST / PUT / DELETE)
  // ==========================================

  // Profesori
  const handleOpenForm = (prof = null) => {
    if (prof) { setEditingProf(prof); setProfForm({ ...prof }); } 
    else { setEditingProf('new'); setProfForm({ firstName: '', lastName: '', academicTitle: '', specialization: '', biography: '', profileImagePath: '' }); }
  };

  const handleChange = (e) => setProfForm({ ...profForm, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    const url = editingProf === 'new' ? 'http://localhost:5000/api/professors' : `http://localhost:5000/api/professors/${editingProf.id}`;
    const method = editingProf === 'new' ? 'POST' : 'PUT';

    try {
      const res = await fetch(url, { method: method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(profForm) });
      const data = await res.json();
      if (data.success) { setEditingProf(null); fetchProfessors(); } 
      else { alert("Eroare: " + data.message); }
    } catch (err) { console.error("Eroare la salvare:", err); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Sigur vrei să ștergi acest profesor?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/professors/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) fetchProfessors();
    } catch (err) { console.error("Eroare la ștergere:", err); }
  };

  // Admitere
  const handleSaveAdmitere = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/admitere', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(admitere)
      });
      const data = await res.json();
      if (data.success) alert("Datele de admitere au fost salvate pe site!");
    } catch (err) { console.error(err); }
  };

  // Footer
  const handleSaveFooter = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/footer', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(footerData)
      });
      const data = await res.json();
      if (data.success) alert("Informațiile din footer au fost actualizate!");
    } catch (err) { console.error(err); }
  };

  const handleFooterChange = (e) => setFooterData({ ...footerData, [e.target.name]: e.target.value });

  // Galerie
  const handleAddPhoto = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/gallery', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ imagePath: newPhotoPath })
      });
      if (res.ok) { setNewPhotoPath(''); fetchGallery(); }
    } catch (error) { console.error(error); }
  };

  const handleDeletePhoto = async (id) => {
    if (!window.confirm('Sigur vrei să ștergi această poză?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/gallery/${id}`, { method: 'DELETE' });
      if (res.ok) fetchGallery();
    } catch (error) { console.error(error); }
  };

  // --- NOU: Upload PDF ---
  const handleFileUpload = async (e, tip) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf') { alert('Te rog să selectezi doar un fișier PDF!'); return; }

    const formData = new FormData();
    formData.append('pdf', file);
    formData.append('tip', tip);

    try {
      const res = await fetch('http://localhost:5000/api/upload-pdf', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) alert(`Ghidul pentru ${tip} a fost actualizat cu succes pe site!`);
      else alert('Eroare la încărcare: ' + data.message);
    } catch (err) { console.error(err); alert('Eroare la conexiunea cu serverul.'); }
  };

  // --- NOU: Ștergere Mesaj ---
  const handleDeleteMessage = async (id) => {
    if (!window.confirm("Ești sigur că vrei să ștergi definitiv acest mesaj?")) return;
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(`http://localhost:5000/api/messages/${id}`, {
        method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) fetchMessages();
    } catch (err) { console.error("Eroare la ștergere mesaj:", err); }
  };


  return (
    <div className="flex min-h-screen bg-[#f1f5f9] font-['DM_Sans']">
      
      {/* SIDEBAR */}
      <aside className="w-72 bg-[#000b1e] text-white flex flex-col shadow-2xl fixed h-full z-50">
        <div className="p-8 border-b border-white/10">
          <h2 className="text-2xl font-serif text-[#d4af37] font-bold">Canto Admin</h2>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          {/* Am adăugat 'mesaje' în listă */}
          {['profesori', 'admitere', 'galerie', 'resurse', 'mesaje'].map(tab => (
            <button 
              key={tab}
              onClick={() => {setActiveTab(tab); setEditingProf(null);}}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${activeTab === tab ? 'bg-[#d4af37] text-black font-bold' : 'hover:bg-white/5 text-gray-400'}`}
            >
              <i className={`fa-solid ${
                tab === 'profesori' ? 'fa-user-tie' : 
                tab === 'admitere' ? 'fa-calendar-check' : 
                tab === 'galerie' ? 'fa-images' : 
                tab === 'mesaje' ? 'fa-inbox' : 
                'fa-file-pdf'
              }`}></i>
              {tab === 'resurse' ? 'Ghiduri & Footer' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              
              {/* Notificare număr mesaje */}
              {tab === 'mesaje' && mesaje.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {mesaje.length}
                </span>
              )}
            </button>
          ))}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-72 p-12 overflow-y-auto">
        
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold text-[#1e2a78] uppercase tracking-tight">
            {activeTab === 'profesori' ? 'Management Profesori' : 
             activeTab === 'admitere' ? 'Configurare Admitere' : 
             activeTab === 'galerie' ? 'Galerie Foto' : 
             activeTab === 'mesaje' ? 'Inbox Mesaje' : 
             'Ghiduri & Footer'}
          </h1>
          {activeTab === 'profesori' && !editingProf && (
            <button 
              onClick={() => handleOpenForm(null)} 
              className="bg-[#1e2a78] text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-blue-900 transition flex items-center gap-2"
            >
              <i className="fa-solid fa-plus"></i> Adaugă Profesor
            </button>
          )}
        </div>

        {/* --- TAB: MESAJE --- */}
        {activeTab === 'mesaje' && (
          <div className="animate-fadeIn max-w-5xl space-y-6">
            {mesaje.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 text-center text-gray-500 font-medium">
                <i className="fa-regular fa-envelope-open text-6xl text-gray-200 mb-4 block"></i>
                Momentan nu există mesaje noi în inbox.
              </div>
            ) : (
              mesaje.map((msg) => (
                <div key={msg.id} className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-[#1e2a78] relative group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{msg.name}</h3>
                      <a href={`mailto:${msg.email}`} className="text-[#d4af37] text-sm hover:underline font-bold flex items-center gap-2 mt-1">
                        <i className="fa-solid fa-envelope"></i> {msg.email}
                      </a>
                    </div>
                    <span className="text-xs text-gray-400 font-bold bg-gray-50 px-3 py-1 rounded-full">
                      {new Date(msg.createdAt).toLocaleString('ro-RO')}
                    </span>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <p className="font-bold text-[#1e2a78] mb-2 uppercase text-xs tracking-wider border-b border-gray-200 pb-2">Subiect: {msg.subject}</p>
                    <p className="text-gray-700 whitespace-pre-line leading-relaxed">{msg.message}</p>
                  </div>
                  {/* Butonul de ștergere (apare la hover) */}
                  <button 
                    onClick={() => handleDeleteMessage(msg.id)}
                    className="absolute top-8 right-8 text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    title="Șterge Mesajul"
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* --- TAB: ADMITERE --- */}
        {activeTab === 'admitere' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#1e2a78]">
              <h3 className="text-2xl font-bold text-[#1e2a78] mb-8 flex items-center gap-3"><i className="fa-solid fa-graduation-cap"></i> Editare Informații: Studii de Licență</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div><label className="text-xs font-bold text-gray-500 uppercase">Titlu Sesiune</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.sesiune || ""} onChange={(e) => handleAdmitereChange('licenta', 'sesiune', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Perioadă Înscrieri</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.inscrieri || ""} onChange={(e) => handleAdmitereChange('licenta', 'inscrieri', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Dată Probă Practică</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.probaPractica || ""} onChange={(e) => handleAdmitereChange('licenta', 'probaPractica', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Locuri Buget</label><input type="number" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.locuriBuget || ""} onChange={(e) => handleAdmitereChange('licenta', 'locuriBuget', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Locuri Taxă</label><input type="number" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.locuriTaxa || ""} onChange={(e) => handleAdmitereChange('licenta', 'locuriTaxa', e.target.value)} /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Acte Dosar Înscriere (Câte unul pe rând)</label><textarea rows="4" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.dosar || ""} onChange={(e) => handleAdmitereChange('licenta', 'dosar', e.target.value)}></textarea></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Repertoriu Solicitat (Câte unul pe rând)</label><textarea rows="4" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.repertoriu || ""} onChange={(e) => handleAdmitereChange('licenta', 'repertoriu', e.target.value)}></textarea></div>
                <div className="md:col-span-2"><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Criterii Evaluare Comisie</label><textarea rows="3" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.evaluare || ""} onChange={(e) => handleAdmitereChange('licenta', 'evaluare', e.target.value)}></textarea></div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#d4af37]">
              <h3 className="text-2xl font-bold text-[#1e2a78] mb-8 flex items-center gap-3"><i className="fa-solid fa-award"></i> Editare Informații: Studii de Master</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div><label className="text-xs font-bold text-gray-500 uppercase">Titlu Sesiune</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.master.sesiune || ""} onChange={(e) => handleAdmitereChange('master', 'sesiune', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Perioadă Înscrieri</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.master.inscrieri || ""} onChange={(e) => handleAdmitereChange('master', 'inscrieri', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Dată Probă Practică</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.master.probaPractica || ""} onChange={(e) => handleAdmitereChange('master', 'probaPractica', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Locuri Buget</label><input type="number" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.master.locuriBuget || ""} onChange={(e) => handleAdmitereChange('master', 'locuriBuget', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Locuri Taxă</label><input type="number" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.master.locuriTaxa || ""} onChange={(e) => handleAdmitereChange('master', 'locuriTaxa', e.target.value)} /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Acte Dosar Înscriere</label><textarea rows="4" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.master.dosar || ""} onChange={(e) => handleAdmitereChange('master', 'dosar', e.target.value)}></textarea></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Repertoriu Solicitat</label><textarea rows="4" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.master.repertoriu || ""} onChange={(e) => handleAdmitereChange('master', 'repertoriu', e.target.value)}></textarea></div>
                <div className="md:col-span-2"><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Criterii Evaluare Comisie</label><textarea rows="3" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.master.evaluare || ""} onChange={(e) => handleAdmitereChange('master', 'evaluare', e.target.value)}></textarea></div>
              </div>
            </div>

            <button onClick={handleSaveAdmitere} className="w-full bg-[#1e2a78] text-white py-4 rounded-full font-bold shadow-xl hover:bg-blue-900 transition-all text-lg cursor-pointer">
              <i className="fa-solid fa-floppy-disk mr-2"></i> Salvează Toate Datele de Admitere pe Site
            </button>
          </div>
        )}

        {/* --- TAB GALERIE --- */}
        {activeTab === 'galerie' && (
          <div className="animate-fadeIn max-w-5xl">
            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#1e2a78] mb-10">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Adaugă Poză Nouă</h3>
              <form onSubmit={handleAddPhoto} className="flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-1 w-full">
                  <label className="block text-sm font-bold text-gray-600 mb-2">Calea imaginii (ex: /galerie/spectacol.jpg)</label>
                  <input type="text" value={newPhotoPath} onChange={(e) => setNewPhotoPath(e.target.value)} className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl outline-none focus:border-[#d4af37]" required />
                </div>
                <button type="submit" className="bg-[#1e2a78] text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-900 transition-colors shadow-md w-full md:w-auto whitespace-nowrap">
                  Adaugă Poză
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {galerie.map((foto) => (
                <div key={foto.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group relative">
                  <img src={foto.imagePath} alt="Galerie" className="w-full h-40 object-cover" />
                  <div className="p-3 flex justify-between items-center bg-gray-50 border-t border-gray-100">
                    <span className="text-xs text-gray-500 font-mono truncate mr-2" title={foto.imagePath}>{foto.imagePath}</span>
                    <button onClick={() => handleDeletePhoto(foto.id)} className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors" title="Șterge">
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB: RESURSE & FOOTER --- */}
        {activeTab === 'resurse' && (
          <div className="bg-white p-10 rounded-2xl shadow-sm space-y-10 animate-fadeIn">
            <div>
              <h3 className="text-xl font-bold text-[#1e2a78] mb-6 border-b pb-2">Ghiduri Student (PDF)</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 border-2 border-dashed rounded-xl flex flex-col items-center gap-3 relative overflow-hidden group hover:border-[#1e2a78] transition-colors"><i className="fa-solid fa-cloud-arrow-up text-3xl text-gray-300 group-hover:text-[#1e2a78] transition-colors"></i><span className="text-sm font-bold">Ghid Licență</span><label className="text-xs bg-[#1e2a78] text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-900 transition-colors shadow-md"><i className="fa-solid fa-upload mr-1"></i> Încarcă PDF<input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleFileUpload(e, 'licenta')} /></label></div>
                <div className="p-6 border-2 border-dashed rounded-xl flex flex-col items-center gap-3 relative overflow-hidden group hover:border-[#1e2a78] transition-colors"><i className="fa-solid fa-cloud-arrow-up text-3xl text-gray-300 group-hover:text-[#1e2a78] transition-colors"></i><span className="text-sm font-bold">Ghid Master</span><label className="text-xs bg-[#1e2a78] text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-900 transition-colors shadow-md"><i className="fa-solid fa-upload mr-1"></i> Încarcă PDF<input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleFileUpload(e, 'master')} /></label></div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1e2a78] mb-6 border-b pb-2">Informații Contact Footer</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <input type="text" name="telefon" placeholder="Telefon" className="border p-3 rounded outline-none focus:border-[#d4af37]" value={footerData.telefon || ""} onChange={handleFooterChange} />
                <input type="text" name="email" placeholder="Email" className="border p-3 rounded outline-none focus:border-[#d4af37]" value={footerData.email || ""} onChange={handleFooterChange} />
                <input type="text" name="adresa" placeholder="Adresă" className="border p-3 rounded col-span-1 md:col-span-3 outline-none focus:border-[#d4af37]" value={footerData.adresa || ""} onChange={handleFooterChange} />
              </div>
            </div>
            <button onClick={handleSaveFooter} className="w-full bg-[#1e2a78] text-white py-4 rounded-xl font-bold cursor-pointer hover:bg-blue-900 transition-all">
               Actualizează Footer & Resurse
            </button>
          </div>
        )}

        {/* --- TAB: PROFESORI --- */}
        {activeTab === 'profesori' && (
          <section className="animate-fadeIn">
            {!editingProf ? (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="p-6 text-[#1e2a78]">Nume Profesor</th>
                      <th className="p-6 text-[#1e2a78]">Titlu & Specializare</th>
                      <th className="p-6 text-[#1e2a78] text-right">Acțiuni</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profesori.length === 0 ? (
                       <tr><td colSpan="3" className="p-6 text-center text-gray-500">Niciun profesor adăugat momentan.</td></tr>
                    ) : (
                      profesori.map(prof => (
                        <tr key={prof.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                          <td className="p-6 font-bold">{prof.firstName} {prof.lastName}</td>
                          <td className="p-6 text-gray-600 italic">{prof.academicTitle} | {prof.specialization}</td>
                          <td className="p-6 text-right">
                            <button onClick={() => handleOpenForm(prof)} className="text-blue-600 hover:underline mr-4">Editează</button>
                            <button onClick={() => handleDelete(prof.id)} className="text-red-600 hover:underline">Șterge</button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-4xl">
                <h3 className="text-2xl font-bold text-[#1e2a78] mb-8">
                  {editingProf === 'new' ? 'Adăugare Profesor Nou' : 'Editare Profil'}
                </h3>
                
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-gray-700">Prenume</label>
                      <input type="text" name="firstName" value={profForm.firstName} onChange={handleChange} required className="border p-3 rounded-lg focus:ring-2 focus:ring-[#d4af37] outline-none" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-gray-700">Nume</label>
                      <input type="text" name="lastName" value={profForm.lastName} onChange={handleChange} required className="border p-3 rounded-lg focus:ring-2 focus:ring-[#d4af37] outline-none" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-gray-700">Titlu Academic</label>
                      <input type="text" name="academicTitle" value={profForm.academicTitle} onChange={handleChange} placeholder="ex: Prof. Univ. Dr." className="border p-3 rounded-lg focus:ring-2 focus:ring-[#d4af37] outline-none" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-bold text-gray-700">Specializare</label>
                      <input type="text" name="specialization" value={profForm.specialization} onChange={handleChange} placeholder="ex: Soprană / Tenor" className="border p-3 rounded-lg focus:ring-2 focus:ring-[#d4af37] outline-none" />
                    </div>
                    <div className="flex flex-col gap-2 col-span-2">
                      <label className="font-bold text-gray-700">Imagine Profil (URL / Cale Locală)</label>
                      <input type="text" name="profileImagePath" value={profForm.profileImagePath} onChange={handleChange} className="border p-3 rounded-lg focus:ring-2 focus:ring-[#d4af37] outline-none" />
                    </div>
                    <div className="flex flex-col gap-2 col-span-2">
                      <label className="font-bold text-gray-700">Biografie / Realizări</label>
                      <textarea name="biography" value={profForm.biography} onChange={handleChange} rows="5" className="border p-3 rounded-lg focus:ring-2 focus:ring-[#d4af37] outline-none"></textarea>
                    </div>
                  </div>
                  <div className="mt-10 flex gap-4">
                    <button type="submit" className="bg-[#1e2a78] text-white px-10 py-3 rounded-full font-bold shadow-md hover:bg-blue-900 transition-colors">Salvează Modificări</button>
                    <button type="button" onClick={() => setEditingProf(null)} className="bg-gray-100 text-gray-700 px-10 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">Anulează</button>
                  </div>
                </form>
              </div>
            )}
          </section>
        )}

      </main>
    </div>
  );
}