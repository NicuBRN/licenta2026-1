const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// --- IMPORT MIDDLEWARE ---
const auth = require('../middleware/auth');

// --- IMPORT CONTROLLERE ---
// (Asigură-te că ai aceste fișiere în folderul controllers)
const contactController = require('../controllers/contactController');
const galleryController = require('../controllers/galleryController');
const chatController = require('../controllers/chatController');
const professorController = require('../controllers/professorController');
const settingsController = require('../controllers/settingsController'); // Pentru admitere/footer

// ==========================================
// CONFIGURARE MULTER PENTRU UPLOAD PDF
// ==========================================
// Calea relativă din backend/routes către frontend/public/docs
const docsPath = path.join(__dirname, '../../canto-frontend/public/docs');

// Creăm folderul automat dacă nu există pe disc
if (!fs.existsSync(docsPath)) {
    fs.mkdirSync(docsPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, docsPath);
    },
    filename: function (req, file, cb) {
        // Preluăm tipul (licenta/master) din cererea frontend-ului pentru a denumi corect fișierul
        const tip = req.body.tip || 'document'; 
        cb(null, `ghid-${tip}.pdf`);
    }
});

const upload = multer({ storage: storage });


// ==========================================
// RUTE PUBLICE (Accesibile vizitatorilor)
// ==========================================

// --- Contact & Chat ---
router.post('/contact', contactController.submitContactForm);
router.post('/chat', chatController.handleChat);

// --- Galerie ---
router.get('/gallery', galleryController.getGallery);

// --- Profesori ---
router.get('/professors', professorController.getProfessors);

// --- Setări (Admitere & Footer) ---
router.get('/admitere', settingsController.getAdmitere);
router.get('/footer', settingsController.getFooter);

// --- Autentificare Admin ---
// (Presupunând că ai o funcție de login în settingsController sau authController)
// router.post('/auth/login', settingsController.login); 


// ==========================================
// RUTE PROTEJATE (Doar pentru Admin - necesită middleware-ul 'auth')
// ==========================================

// --- Mesaje (Inbox Admin) ---
router.get('/messages', auth, contactController.getMessages);
router.delete('/messages/:id', auth, contactController.deleteMessage);

// --- Galerie Foto ---
router.post('/gallery', auth, galleryController.addPhoto);
router.delete('/gallery/:id', auth, galleryController.deletePhoto);

// --- Încărcare PDF (Ghiduri) ---
router.post('/upload-pdf', auth, upload.single('pdf'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'Nu s-a încărcat niciun fișier.' });
    }
    res.status(200).json({ success: true, message: 'Ghidul a fost încărcat cu succes!' });
});

router.post('/auth/login', (req, res) => {
    const { password } = req.body;
    
    // Parola ta de acces este 'canto2026' (o poți modifica aici oricând)
    if (password === 'canto2026') {
        res.json({ success: true, token: 'token_de_acces_aprobat' });
    } else {
        res.status(401).json({ success: false, message: 'Parolă incorectă' });
    }
});

// --- Profesori ---
router.post('/professors', auth, professorController.createProfessor);
router.put('/professors/:id', auth, professorController.updateProfessor);
router.delete('/professors/:id', auth, professorController.deleteProfessor);

// --- Setări (Admitere & Footer) ---
router.put('/admitere', auth, settingsController.updateAdmitere);
router.put('/footer', auth, settingsController.updateFooter);

module.exports = router;