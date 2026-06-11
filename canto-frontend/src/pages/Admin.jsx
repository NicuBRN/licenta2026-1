import { useState, useEffect } from 'react';

export default function Admin() {
  // --- AICI TREBUIE SĂ STEA STATE-URILE NOI ---
  const [selectedGalleryFile, setSelectedGalleryFile] = useState(null);
  const [selectedProfFile, setSelectedProfFile] = useState(null);

  // --- STATE PENTRU AUTENTIFICARE ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // --- STATE-URI PENTRU BAZA DE DATE ---
  const [activeTab, setActiveTab] = useState('profesori');
  const [editingProf, setEditingProf] = useState(null);
  const [profesori, setProfesori] = useState([]); 
  const [profForm, setProfForm] = useState({ firstName: '', lastName: '', academicTitle: '', specialization: '', biography: '', profileImagePath: '', isDean: false });

  const [photoDescription, setPhotoDescription] = useState(''); // PENTRU GALERIE
  const [evenimente, setEvenimente] = useState([]);
  const [comentarii, setComentarii] = useState([]);
  const [selectedEventFile, setSelectedEventFile] = useState(null);
  const [eventForm, setEventForm] = useState({ title: '', eventDate: '', eventTime: '', type: 'viitor', description: '', imagePath: '', link: '' });
  const [editingEvent, setEditingEvent] = useState(null);

  const [admitere, setAdmitere] = useState({
    licenta: { sesiune: "", inscrieri: "", probaPractica: "", locuriBuget: "", locuriTaxa: "", dosar: "", repertoriu: "", evaluare: "" },
    master: { sesiune: "", inscrieri: "", probaPractica: "", locuriBuget: "", locuriTaxa: "", dosar: "", repertoriu: "", evaluare: "" }
  });

  const [galerie, setGalerie] = useState([]);
  // Am scos newPhotoPath pentru că acum folosești selectedGalleryFile
  const [mesaje, setMesaje] = useState([]);

  // ==========================================
  // FUNCȚII DE AUTENTIFICARE
  // ==========================================
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: loginPassword })
      });
      const data = await res.json();
      
      if (data.success) {
        localStorage.setItem('adminToken', data.token);
        setIsAuthenticated(true);
        setLoginError('');
      } else {
        setLoginError(data.message || 'Parolă incorectă!');
      }
    } catch (err) {
      setLoginError('Eroare de conexiune la server.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
  };

  // ==========================================
  // ÎNCĂRCARE DATE
  // ==========================================
  useEffect(() => {
    if (isAuthenticated) {
      fetchProfessors();
      fetchAdmitereData();
      fetchGallery();
      fetchMessages();
      fetchEvents();
      fetchComments();
    }
  }, [isAuthenticated]);

  const fetchEvents = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/events');
      const data = await res.json();
      if (data.success) setEvenimente(data.data);
    } catch (err) { console.error(err); }
  };

  const fetchComments = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('http://localhost:5000/api/comments/all', { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setComentarii(data.data);
    } catch (err) { console.error(err); }
  };

  const handleAdmitereChange = (nivel, field, value) => {
    setAdmitere(prev => ({ ...prev, [nivel]: { ...prev[nivel], [field]: value } }));
  };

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

  const fetchGallery = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/gallery');
      const data = await res.json();
      if (data.success) setGalerie(data.data);
    } catch (err) { console.error("Eroare galerie:", err); }
  };

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('http://localhost:5000/api/messages', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) setMesaje(data.data);
    } catch (err) { console.error("Eroare mesaje:", err); }
  };

  // ==========================================
  // FUNCȚII SALVARE (POST / PUT / DELETE)
  // ==========================================

  const handleOpenForm = (prof = null) => {
    setSelectedProfFile(null);
    if (prof) { 
      setEditingProf(prof); 
      setProfForm({ ...prof, isDean: prof.isDean === 1 || prof.isDean === true }); 
    } 
    else { 
      setEditingProf('new'); 
      setProfForm({ firstName: '', lastName: '', academicTitle: '', specialization: '', biography: '', profileImagePath: '', isDean: false }); 
    }
  };
  const handleChange = (e) => setProfForm({ ...profForm, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    const token = localStorage.getItem('adminToken');
    
    let currentImagePath = profForm.profileImagePath;

    if (selectedProfFile) {
      try {
        const imgData = new FormData();
        imgData.append('image', selectedProfFile);
        
        const uploadRes = await fetch('http://localhost:5000/api/upload-image', {
          method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: imgData
        });
        const uploadResult = await uploadRes.json();

        if (uploadResult.success) {
          currentImagePath = uploadResult.filePath; // Preluăm calea de pe server
        } else {
          alert("Eroare la încărcare imagine: " + uploadResult.message);
          return; // Oprim salvarea profesorului dacă poza a eșuat
        }
      } catch (error) {
        console.error("Eroare la upload poză profesor:", error);
        alert("Eroare de conexiune la încărcarea imaginii.");
        return;
      }
    }

    const finalProfData = { ...profForm, profileImagePath: currentImagePath };
    const url = editingProf === 'new' ? 'http://localhost:5000/api/professors' : `http://localhost:5000/api/professors/${editingProf.id}`;
    const method = editingProf === 'new' ? 'POST' : 'PUT';

    try {
      const res = await fetch(url, { 
        method: method, 
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, 
        body: JSON.stringify(finalProfData) 
      });
      const data = await res.json();
      if (data.success) { 
        setEditingProf(null); 
        setSelectedProfFile(null); 
        fetchProfessors(); 
      } 
      else { alert("Eroare: " + data.message); }
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Sigur vrei să ștergi acest profesor?")) return;
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch(`http://localhost:5000/api/professors/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) fetchProfessors();
    } catch (err) { console.error(err); }
  };

  const handleSaveAdmitere = async () => {
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch('http://localhost:5000/api/admitere', {
        method: 'PUT', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(admitere)
      });
      const data = await res.json();
      if (data.success) alert("Datele de admitere au fost salvate pe site!");
    } catch (err) { console.error(err); }
  };

  // Galerie - Upload și Salvare
  const handleAddPhoto = async (e) => {
    e.preventDefault();
    if (!selectedGalleryFile) { alert('Te rog selectează o imagine!'); return; }
    
    const token = localStorage.getItem('adminToken');
    try {
      const imgData = new FormData();
      imgData.append('image', selectedGalleryFile);
      
      const uploadRes = await fetch('http://localhost:5000/api/upload-image', {
        method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: imgData
      });
      const uploadResult = await uploadRes.json();

      if (uploadResult.success) {
         const res = await fetch('http://localhost:5000/api/gallery', {
            method: 'POST', 
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, 
            body: JSON.stringify({ imagePath: uploadResult.filePath, description: photoDescription }) // AM ADĂUGAT DESCRIEREA
        });
        if (res.ok) { 
          setSelectedGalleryFile(null); 
          document.getElementById('galleryFileInput').value = ''; 
          fetchGallery(); 
        }
      } else {
        alert("Eroare la încărcare imagine: " + uploadResult.message);
      }
    } catch (error) { console.error(error); }
  };

  const handleDeletePhoto = async (id) => {
    if (!window.confirm('Sigur vrei să ștergi această poză?')) return;
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch(`http://localhost:5000/api/gallery/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      if (res.ok) fetchGallery();
    } catch (error) { console.error(error); }
  };

  const handleOpenEventEdit = (ev) => {
    setSelectedEventFile(null);
    setEditingEvent(ev.id);
    
    const d = new Date(ev.eventDate);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;

    setEventForm({ 
      title: ev.title, 
      eventDate: formattedDate, 
      eventTime: ev.eventTime || '', 
      type: ev.type, 
      description: ev.description, 
      imagePath: ev.imagePath, 
      link: ev.link || '' 
    });
    
    // Facem scroll automat sus, la formular
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEventEdit = () => {
    setEditingEvent(null);
    setEventForm({ title: '', eventDate: '', eventTime: '', type: 'viitor', description: '', imagePath: '', link: '' });
    setSelectedEventFile(null);
  };

  const handleEventSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    let currentImagePath = eventForm.imagePath; // Păstrăm imaginea veche inițial

    if (selectedEventFile) {
      const imgData = new FormData();
      imgData.append('image', selectedEventFile);
      try {
        const uploadRes = await fetch('http://localhost:5000/api/upload-image', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: imgData
        });
        const uploadResult = await uploadRes.json();
        if (uploadResult.success) {
          currentImagePath = uploadResult.filePath;
        } else {
          alert('Eroare la încărcare imagine: ' + uploadResult.message);
          return;
        }
      } catch (error) {
        console.error('Eroare la upload imagine eveniment:', error);
        alert('Eroare de conexiune la încărcarea imaginii.');
        return;
      }
    }

    const finalData = { ...eventForm, imagePath: currentImagePath };
    const url = editingEvent ? `http://localhost:5000/api/events/${editingEvent}` : 'http://localhost:5000/api/events';
    const method = editingEvent ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(finalData)
      });

      if (res.ok) {
        fetchEvents();
        cancelEventEdit();
        if (!editingEvent) {
          setEventForm({ title: '', eventDate: '', eventTime: '', type: 'viitor', description: '', imagePath: '', link: '' });
          setSelectedEventFile(null);
          alert('Eveniment adăugat!');
        } else {
          alert('Eveniment actualizat cu succes!');
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddEvent = handleEventSubmit;

  const handleApproveComment = async (id) => {
    const token = localStorage.getItem('adminToken');
    await fetch(`http://localhost:5000/api/comments/${id}/approve`, { method: 'PUT', headers: { 'Authorization': `Bearer ${token}` }});
    fetchComments();
  };

  const handleDeleteComment = async (id) => {
    const token = localStorage.getItem('adminToken');
    await fetch(`http://localhost:5000/api/comments/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }});
    fetchComments();
  };

  // Mesaje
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

  // Încărcare PDF
  const handleFileUpload = async (e, tip) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf') { 
      alert('Te rog să selectezi doar un fișier PDF!'); 
      return; 
    }

    const formData = new FormData();
    formData.append('tip', tip);
    formData.append('pdf', file);

    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch('http://localhost:5000/api/upload-pdf', { 
        method: 'POST', 
        headers: { 'Authorization': `Bearer ${token}` }, 
        body: formData 
      });
      
      const data = await res.json();
      if (data.success) {
        alert(`Ghidul pentru ${tip} a fost actualizat cu succes pe server! \nCalea fișierului este acum: /docs/ghid-${tip}.pdf`);
      } else {
        alert('Eroare la încărcare (din backend): ' + data.message);
      }
    } catch (err) { 
      console.error("Eroare upload:", err); 
      alert('Eroare la conexiunea cu serverul. Verifică dacă backend-ul rulează.'); 
    }
  };

  // ==========================================
  // RENDER PENTRU ECRANUL DE LOGIN
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#000b1e] flex flex-col items-center justify-center font-['DM_Sans'] px-6">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#1e2a78] rounded-full mix-blend-screen filter blur-[100px] opacity-50 pointer-events-none"></div>
        <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md relative z-10 border-t-4 border-[#d4af37]">
          <div className="text-center mb-8">
            <i className="fa-solid fa-lock text-4xl text-[#1e2a78] mb-4"></i>
            <h2 className="text-3xl font-serif font-bold text-gray-800">Canto Admin</h2>
            <p className="text-gray-500 mt-2 text-sm">Autentificare necesară pentru acces</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase block mb-2">Parolă de acces</label>
              <input 
                type="password" 
                value={loginPassword} 
                onChange={(e) => setLoginPassword(e.target.value)} 
                className="w-full border-2 border-gray-100 p-4 rounded-xl outline-none focus:border-[#d4af37] transition-colors"
                placeholder="Introdu parola..."
                required
              />
            </div>
            {loginError && <p className="text-red-500 text-sm font-bold text-center bg-red-50 py-2 rounded-lg">{loginError}</p>}
            <button type="submit" className="w-full bg-[#1e2a78] text-white py-4 rounded-xl font-bold hover:bg-blue-900 transition-colors shadow-lg">
              Deblochează Panoul
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================
  // RENDER PENTRU PANOUL DE ADMINISTRARE
  // ==========================================
  return (
    <div className="flex min-h-screen bg-[#f1f5f9] font-['DM_Sans']">
      
      {/* SIDEBAR */}
      <aside className="w-72 bg-[#000b1e] text-white flex flex-col shadow-2xl fixed h-full z-50">
        <div className="p-8 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-2xl font-serif text-[#d4af37] font-bold">Canto Admin</h2>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          {['profesori', 'admitere', 'galerie', 'ghiduri', 'evenimente', 'comentarii', 'mesaje'].map(tab => (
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
                tab === 'evenimente' ? 'fa-calendar' :
                tab === 'comentarii' ? 'fa-comments' : 
                'fa-file-pdf'
              }`}></i>
              {tab === 'ghiduri' ? 'Ghiduri PDF' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              
              {tab === 'mesaje' && mesaje.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {mesaje.length}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-white/10">
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 bg-white/10 text-white py-3 rounded-xl hover:bg-red-500 transition-colors font-bold text-sm">
            <i className="fa-solid fa-arrow-right-from-bracket"></i> Deconectare
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-72 p-12 overflow-y-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold text-[#1e2a78] uppercase tracking-tight">
            {activeTab === 'profesori' ? 'Management Profesori' : 
             activeTab === 'admitere' ? 'Configurare Admitere' : 
             activeTab === 'galerie' ? 'Galerie Foto' : 
             activeTab === 'mesaje' ? 'Inbox Mesaje' : 
             activeTab === 'comentarii' ? 'Comentarii' : 
             'Încărcare Ghiduri'}
          </h1>
          {activeTab === 'profesori' && !editingProf && (
            <button onClick={() => handleOpenForm(null)} className="bg-[#1e2a78] text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-blue-900 transition flex items-center gap-2">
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
                  <button onClick={() => handleDeleteMessage(msg.id)} className="absolute top-8 right-8 text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100" title="Șterge Mesajul">
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'evenimente' && (
          <div className="space-y-10 animate-fadeIn max-w-5xl">
            {/* Formular Adăugare Eveniment */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#1e2a78]">
              <h3 className="text-xl font-bold mb-6 text-gray-800">Adaugă Eveniment / Spectacol Nou</h3>
              <form onSubmit={handleEventSubmit} className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#1e2a78]">
              <h3 className="text-xl font-bold mb-6 text-[#1e2a78]">
                  {editingEvent ? 'Editează Evenimentul' : 'Adaugă Eveniment Nou'}
              </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-700 text-sm">Titlu Eveniment</label>
                  <input type="text" value={eventForm.title} onChange={(e) => setEventForm({...eventForm, title: e.target.value})} className="border p-3 rounded-xl outline-none" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-700 text-sm">Data Evenimentului</label>
                  <input type="date" value={eventForm.eventDate} onChange={(e) => setEventForm({...eventForm, eventDate: e.target.value})} className="border p-3 rounded-xl outline-none" required />
                </div>
                {/* CÂMPUL NOU PENTRU ORĂ */}
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-700 text-sm">Ora Evenimentului</label>
                  <input type="text" placeholder="ex: 18:30 sau 19:00" value={eventForm.eventTime} onChange={(e) => setEventForm({...eventForm, eventTime: e.target.value})} className="border p-3 rounded-xl outline-none" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-700 text-sm">Link Extern / Bilete (Opțional)</label>
                  <input 
                    type="url" 
                    placeholder="ex: https://www.naeleonard.ro/bilete" 
                    value={eventForm.link} 
                    onChange={(e) => setEventForm({...eventForm, link: e.target.value})} 
                    className="border p-3 rounded-xl outline-none" 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-700 text-sm">Tipul Evenimentului</label>
                  <select value={eventForm.type} onChange={(e) => setEventForm({...eventForm, type: e.target.value})} className="border p-3 rounded-xl outline-none bg-white font-medium">
                    <option value="viitor">Spectacol Viitor (Apare ca Card)</option>
                    <option value="trecut">Spectacol Trecut (Apare în Blog/Recenzii)</option>
                  </select>
                </div>
              </div>

                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-700 text-sm">Imagine Spectacol</label>
                  <input type="file" accept="image/*" onChange={e => setSelectedEventFile(e.target.files[0])} className="border p-2 rounded bg-gray-50 text-sm" />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-700 text-sm">Descriere / Detalii Program</label>
                  <textarea rows="4" value={eventForm.description} onChange={(e) => setEventForm({...eventForm, description: e.target.value})} className="border p-3 rounded-xl outline-none" required></textarea>
                </div>

                <div className="flex gap-4">
                  <button type="submit" className="bg-[#1e2a78] text-white px-8 py-3 rounded font-bold">
                      {editingEvent ? 'Salvează Modificările' : 'Publică Eveniment'}
                  </button>
                  {editingEvent && (
                      <button type="button" onClick={cancelEventEdit} className="bg-gray-200 text-gray-700 px-8 py-3 rounded font-bold hover:bg-gray-300">
                          Anulează Editarea
                      </button>
                  )}
              </div>
              </form>
            </div>

            {/* Listă Evenimente Existente */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="p-6 text-[#1e2a78]">Eveniment</th>
                    <th className="p-6 text-[#1e2a78]">Data</th>
                    <th className="p-6 text-[#1e2a78]">Categorie</th>
                    <th className="p-6 text-[#1e2a78] text-right">Acțiuni</th>
                  </tr>
                </thead>
                <tbody>
                  {evenimente.map(ev => (
                    <tr key={ev.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="p-6 font-bold text-gray-800">{ev.title}</td>
                      <td className="p-6 text-gray-600">{new Date(ev.eventDate).toLocaleDateString('ro-RO')}</td>
                      <td className="p-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${ev.type === 'viitor' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                          {ev.type === 'viitor' ? 'Viitor' : 'Trecut'}
                        </span>
                      </td>
                      <td className="p-6 text-right">
                        {/* BUTONUL NOU DE EDITARE */}
                        <button 
                          onClick={() => handleOpenEventEdit(ev)} 
                          className="text-blue-600 hover:underline font-bold mr-4"
                        >
                          Editează
                        </button>

                        {/* BUTONUL TĂU EXISTENT DE ȘTERGERE */}
                        <button 
                          onClick={async () => {
                            if(window.confirm("Ștergi acest eveniment și toate comentariile lui?")) {
                              const token = localStorage.getItem('adminToken');
                              await fetch(`http://localhost:5000/api/events/${ev.id}`, { 
                                method: 'DELETE', 
                                headers: { 'Authorization': `Bearer ${token}` }
                              });
                              fetchEvents();
                            }
                          }} 
                          className="text-red-600 hover:underline font-bold"
                        >
                          Șterge
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- TAB: COMENTARII (MODERARE ADMIN) --- */}
        {activeTab === 'comentarii' && (
          <div className="animate-fadeIn max-w-5xl space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 mb-4">
              <p className="text-gray-500 text-sm font-medium">Toate comentariile lăsate de vizitatori apar aici. Ele trebuie aprobate manual înainte de a deveni publice pe site.</p>
            </div>
            {comentarii.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl text-center text-gray-500 font-medium border">
                Nu există comentarii scrise momentan.
              </div>
            ) : (
              comentarii.map(com => (
                <div key={com.id} className={`bg-white p-6 rounded-2xl shadow-sm border-l-4 ${com.isApproved ? 'border-green-500' : 'border-amber-500'} flex justify-between items-center`}>
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex items-center gap-3">
                      <h4 className="font-bold text-gray-800 text-lg">{com.authorName}</h4>
                      <span className="text-xs text-gray-400 font-bold">{new Date(com.createdAt).toLocaleDateString('ro-RO')}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${com.isApproved ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                        {com.isApproved ? 'Publicat' : 'Așteaptă Aprobare'}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#1e2a78] uppercase tracking-wider">La spectacolul: {com.eventTitle}</p>
                    <p className="text-gray-600 bg-gray-50 p-4 rounded-xl border italic text-sm">"{com.content}"</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    {!com.isApproved && (
                      <button onClick={() => handleApproveComment(com.id)} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-xs hover:bg-green-700 transition">
                        Aprobă
                      </button>
                    )}
                    <button onClick={() => handleDeleteComment(com.id)} className="text-red-500 bg-red-50 px-4 py-2 rounded-lg font-bold text-xs hover:bg-red-100 transition">
                      Șterge
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* --- TAB: ADMITERE --- */}
        {activeTab === 'admitere' && (
          <div className="space-y-12 animate-fadeIn">
            {/* SECȚIUNEA LICENȚĂ */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#1e2a78]">
              <h3 className="text-2xl font-bold text-[#1e2a78] mb-8 flex items-center gap-3"><i className="fa-solid fa-graduation-cap"></i> Studii de Licență</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div><label className="text-xs font-bold text-gray-500 uppercase">Titlu Sesiune</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.sesiune || ""} onChange={(e) => handleAdmitereChange('licenta', 'sesiune', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Perioadă Înscrieri</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.inscrieri || ""} onChange={(e) => handleAdmitereChange('licenta', 'inscrieri', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Dată Probă Practică</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.probaPractica || ""} onChange={(e) => handleAdmitereChange('licenta', 'probaPractica', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Locuri Buget</label><input type="number" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.locuriBuget || ""} onChange={(e) => handleAdmitereChange('licenta', 'locuriBuget', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Locuri Taxă</label><input type="number" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]" value={admitere.licenta.locuriTaxa || ""} onChange={(e) => handleAdmitereChange('licenta', 'locuriTaxa', e.target.value)} /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Acte Dosar Înscriere</label><textarea rows="4" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.licenta.dosar || ""} onChange={(e) => handleAdmitereChange('licenta', 'dosar', e.target.value)}></textarea></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Repertoriu Solicitat</label><textarea rows="4" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.licenta.repertoriu || ""} onChange={(e) => handleAdmitereChange('licenta', 'repertoriu', e.target.value)}></textarea></div>
                <div className="md:col-span-2"><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Criterii Evaluare Comisie</label><textarea rows="3" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.licenta.evaluare || ""} onChange={(e) => handleAdmitereChange('licenta', 'evaluare', e.target.value)}></textarea></div>
              </div>
            </div>

            {/* SECȚIUNEA MASTER */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#d4af37]">
              <h3 className="text-2xl font-bold text-[#1e2a78] mb-8 flex items-center gap-3"><i className="fa-solid fa-award"></i> Studii de Master</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div><label className="text-xs font-bold text-gray-500 uppercase">Titlu Sesiune</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.master.sesiune || ""} onChange={(e) => handleAdmitereChange('master', 'sesiune', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Perioadă Înscrieri</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.master.inscrieri || ""} onChange={(e) => handleAdmitereChange('master', 'inscrieri', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Dată Probă Practică</label><input type="text" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.master.probaPractica || ""} onChange={(e) => handleAdmitereChange('master', 'probaPractica', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Locuri Buget</label><input type="number" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.master.locuriBuget || ""} onChange={(e) => handleAdmitereChange('master', 'locuriBuget', e.target.value)} /></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase">Locuri Taxă</label><input type="number" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.master.locuriTaxa || ""} onChange={(e) => handleAdmitereChange('master', 'locuriTaxa', e.target.value)} /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Acte Dosar Înscriere</label><textarea rows="4" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.master.dosar || ""} onChange={(e) => handleAdmitereChange('master', 'dosar', e.target.value)}></textarea></div>
                <div><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Repertoriu Solicitat</label><textarea rows="4" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.master.repertoriu || ""} onChange={(e) => handleAdmitereChange('master', 'repertoriu', e.target.value)}></textarea></div>
                <div className="md:col-span-2"><label className="text-xs font-bold text-gray-500 uppercase block mb-2">Criterii Evaluare Comisie</label><textarea rows="3" className="w-full border p-3 rounded-lg outline-none focus:border-[#d4af37]" value={admitere.master.evaluare || ""} onChange={(e) => handleAdmitereChange('master', 'evaluare', e.target.value)}></textarea></div>
              </div>
            </div>

            <button onClick={handleSaveAdmitere} className="w-full bg-[#1e2a78] text-white py-4 rounded-full font-bold shadow-xl hover:bg-blue-900 transition-all text-lg cursor-pointer">
              <i className="fa-solid fa-floppy-disk mr-2"></i> Salvează Datele de Admitere
            </button>
          </div>
        )}

        {/* --- TAB GALERIE --- */}
        {activeTab === 'galerie' && (
          <div className="animate-fadeIn max-w-5xl">
            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-[#1e2a78] mb-10">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Încarcă Poză Nouă</h3>
              <form onSubmit={handleAddPhoto} className="flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-1 w-full">
                  <label className="block text-sm font-bold text-gray-600 mb-2">Selectează imaginea</label>
                  {/* AICI ESTE INPUTUL CORECT PENTRU FIȘIERE */}
                  <input 
                    type="file" 
                    id="galleryFileInput" 
                    accept="image/*" 
                    onChange={(e) => setSelectedGalleryFile(e.target.files[0])} 
                    className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl outline-none focus:border-[#d4af37]" 
                    required 
                  />
                 <div className="w-full mt-4">
                  <label className="block text-sm font-bold text-gray-600 mb-2">Descriere / Detalii scurte despre poză</label>
                  <input type="text" value={photoDescription} onChange={(e) => setPhotoDescription(e.target.value)} className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl outline-none focus:border-[#d4af37]" />
                </div>
                </div>
                <button type="submit" className="bg-[#1e2a78] text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-900 transition-colors shadow-md w-full md:w-auto">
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
                    <button onClick={() => handleDeletePhoto(foto.id)} className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors" title="Șterge"><i className="fa-solid fa-trash"></i></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB: GHIDURI PDF --- */}
        {activeTab === 'ghiduri' && (
          <div className="bg-white p-10 rounded-2xl shadow-sm max-w-3xl animate-fadeIn border-t-4 border-[#1e2a78]">
            <h3 className="text-2xl font-bold text-[#1e2a78] mb-2">Ghiduri pentru Candidați</h3>
            <p className="text-gray-500 mb-8 text-sm">Încarcă documentele PDF. Acestea vor suprascrie automat fișierele vechi de pe server.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center gap-4 text-center hover:border-[#1e2a78] transition-colors group">
                <i className="fa-solid fa-file-pdf text-5xl text-gray-300 group-hover:text-red-500 transition-colors"></i>
                <div>
                  <span className="block text-lg font-bold text-gray-800">Ghid Licență</span>
                  <span className="text-xs text-gray-400">Format acceptat: .pdf</span>
                </div>
                <label className="bg-[#1e2a78] text-white px-6 py-3 rounded-xl cursor-pointer hover:bg-blue-900 transition-colors shadow-md font-bold text-sm w-full">
                  <i className="fa-solid fa-upload mr-2"></i> Încarcă Fișier
                  <input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleFileUpload(e, 'licenta')} />
                </label>
              </div>

              <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center gap-4 text-center hover:border-[#1e2a78] transition-colors group">
                <i className="fa-solid fa-file-pdf text-5xl text-gray-300 group-hover:text-red-500 transition-colors"></i>
                <div>
                  <span className="block text-lg font-bold text-gray-800">Ghid Master</span>
                  <span className="text-xs text-gray-400">Format acceptat: .pdf</span>
                </div>
                <label className="bg-[#1e2a78] text-white px-6 py-3 rounded-xl cursor-pointer hover:bg-blue-900 transition-colors shadow-md font-bold text-sm w-full">
                  <i className="fa-solid fa-upload mr-2"></i> Încarcă Fișier
                  <input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleFileUpload(e, 'master')} />
                </label>
              </div>
            </div>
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
                <h3 className="text-2xl font-bold text-[#1e2a78] mb-8">{editingProf === 'new' ? 'Adăugare Profesor Nou' : 'Editare Profil'}</h3>
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2"><label className="font-bold text-gray-700">Prenume</label><input type="text" name="firstName" value={profForm.firstName} onChange={handleChange} required className="border p-3 rounded-lg outline-none" /></div>
                    <div className="flex flex-col gap-2"><label className="font-bold text-gray-700">Nume</label><input type="text" name="lastName" value={profForm.lastName} onChange={handleChange} required className="border p-3 rounded-lg outline-none" /></div>
                    <div className="flex flex-col gap-2"><label className="font-bold text-gray-700">Titlu Academic</label><input type="text" name="academicTitle" value={profForm.academicTitle} onChange={handleChange} className="border p-3 rounded-lg outline-none" /></div>
                    <div className="flex flex-col gap-2"><label className="font-bold text-gray-700">Specializare</label><input type="text" name="specialization" value={profForm.specialization} onChange={handleChange} className="border p-3 rounded-lg outline-none" /></div>
                    <div className="flex flex-col gap-2 col-span-2">
                    <label className="font-bold text-gray-700">Imagine Profil (Selectează un fișier)</label>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => setSelectedProfFile(e.target.files[0])} 
                      className="border p-3 rounded-lg outline-none bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-[#1e2a78] file:text-white hover:file:bg-blue-900 cursor-pointer" 
                    />
                    {/* Afișăm un mic text dacă edităm un profesor care are deja o poză, ca să nu ne speriem că a dispărut */}
                    {profForm.profileImagePath && !selectedProfFile && (
                      <span className="text-sm text-green-600 font-bold mt-1">
                        <i className="fa-solid fa-check mr-1"></i> Are deja o poză setată pe server. (Încarcă alta doar dacă vrei să o schimbi)
                      </span>
                    )}
                  </div>
                    <div className="flex items-center gap-3 col-span-2 bg-gray-50 p-4 rounded-xl border border-gray-200 mt-2">
                      <input 
                        type="checkbox" 
                        id="isDeanCheckbox"
                        checked={profForm.isDean} 
                        onChange={(e) => setProfForm({...profForm, isDean: e.target.checked})} 
                        className="w-5 h-5 accent-[#1e2a78] cursor-pointer"
                      />
                      <label htmlFor="isDeanCheckbox" className="font-bold text-gray-700 text-sm cursor-pointer select-none">
                        Acest profesor deține funcția de Decan (Va apărea primul în listă)
                      </label>
                    </div>
                    <div className="flex flex-col gap-2 col-span-2"><label className="font-bold text-gray-700">Biografie</label><textarea name="biography" value={profForm.biography} onChange={handleChange} rows="5" className="border p-3 rounded-lg outline-none"></textarea></div>
                  </div>
                  <div className="mt-10 flex gap-4">
                    <button type="submit" className="bg-[#1e2a78] text-white px-10 py-3 rounded-full font-bold shadow-md hover:bg-blue-900 transition-colors">Salvează</button>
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