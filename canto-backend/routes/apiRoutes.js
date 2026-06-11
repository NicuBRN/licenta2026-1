const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// --- IMPORT MIDDLEWARE ---
const auth = require('../middleware/auth');

// --- IMPORT VALIDATORS ---
const { validate, contactSchema, loginSchema, chatSchema } = require('../validators/schemas');

// --- IMPORT CONTROLLERE ---
const contactController = require('../controllers/contactController');
const galleryController = require('../controllers/galleryController');
const chatController = require('../controllers/chatController');
const professorController = require('../controllers/professorController');
const settingsController = require('../controllers/settingsController');
const eventsController = require('../controllers/eventsController');

// ==========================================
// CONFIGURARE MULTER - PDF UPLOADS
// ==========================================
const docsPath = path.join(__dirname, '../../canto-frontend/public/docs');

if (!fs.existsSync(docsPath)) {
    fs.mkdirSync(docsPath, { recursive: true });
}

const pdfStorage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, docsPath),
    filename: (req, file, cb) => {
        const tip = req.body.tip || 'document';
        cb(null, `ghid-${tip}.pdf`);
    }
});

const uploadPDF = multer({
    storage: pdfStorage,
    fileFilter: (req, file, cb) => {
        // Verifică MIME type
        if (file.mimetype !== 'application/pdf') {
            return cb(new Error('Doar fișiere PDF sunt acceptate'));
        }
        cb(null, true);
    },
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB max
});

// ==========================================
// CONFIGURARE MULTER - IMAGE UPLOADS
// ==========================================
const galeriePath = path.join(__dirname, '../../canto-frontend/public/galerie');

if (!fs.existsSync(galeriePath)) {
    fs.mkdirSync(galeriePath, { recursive: true });
}

const imageStorage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, galeriePath),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, 'poza-' + uniqueSuffix + ext);
    }
});

const uploadImage = multer({
    storage: imageStorage,
    fileFilter: (req, file, cb) => {
        // Doar imagini sunt acceptate
        const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        if (!allowedMimes.includes(file.mimetype)) {
            return cb(new Error('Tip imagine nevalid. Acceptate: JPEG, PNG, WebP, GIF'));
        }
        cb(null, true);
    },
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB max
});

// ==========================================
// RUTE PUBLICE
// ==========================================

// --- Contact & Chat ---
router.post('/contact', contactController.submitContactForm);
router.post('/chat', async (req, res) => {
    const validation = validate(req.body, chatSchema);
    if (!validation.valid) {
        return res.status(400).json({ success: false, errors: validation.messages });
    }
    chatController.handleChat(req, res);
});

// --- Galerie ---
router.get('/gallery', galleryController.getGallery);

// --- Profesori ---
router.get('/professors', professorController.getProfessors);

// --- Setări ---
router.get('/admitere', settingsController.getAdmitere);
router.get('/footer', settingsController.getFooter);
router.get('/events', eventsController.getEvents);
router.post('/comments', eventsController.addComment);
router.get('/comments/approved', eventsController.getApprovedComments);

// ==========================================
// AUTENTIFICARE
// ==========================================

/**
 * Login endpoint - genereaza JWT
 * POST /api/auth/login
 * Body: { password: string }
 */
router.post('/auth/login', async (req, res) => {
    try {
        const validation = validate(req.body, loginSchema);
        if (!validation.valid) {
            return res.status(400).json({ success: false, errors: validation.messages });
        }

        const { password } = validation.value;
        const adminPassword = process.env.ADMIN_PASSWORD;

        // Verifyem parola (compara cu bcrypt hash din env)
        const isValid = await bcrypt.compare(password, adminPassword);

        if (!isValid) {
            return res.status(401).json({ success: false, message: 'Parolă incorectă' });
        }

        // Generam JWT token valid 24 ore
        const token = jwt.sign(
            { role: 'admin', iat: Date.now() },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(200).json({ success: true, token, expiresIn: '24h' });
    } catch (error) {
        console.error('Eroare la login:', error.message);
        res.status(500).json({ success: false, message: 'Eroare la autentificare' });
    }
});

// ==========================================
// RUTE PROTEJATE (ADMIN)
// ==========================================

// --- Profesori ---
router.post('/professors', auth, professorController.createProfessor);
router.put('/professors/:id', auth, professorController.updateProfessor);
router.delete('/professors/:id', auth, professorController.deleteProfessor);

// --- Setări ---
router.put('/admitere', auth, settingsController.updateAdmitere);
router.put('/footer', auth, settingsController.updateFooter);

// --- Galerie ---
router.post('/gallery', auth, uploadImage.single('image'), galleryController.addPhoto);
router.delete('/gallery/:id', auth, galleryController.deletePhoto);

// --- PDF Upload ---
router.post('/upload-pdf', auth, uploadPDF.single('pdf'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'Nu s-a încărcat nicio pdf.' });
    }
    res.status(200).json({ success: true, message: 'PDF încărcat cu succes' });
});

// --- Imagini Upload ---
router.post('/upload-image', auth, uploadImage.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'Nu s-a încărcat nicio imagine.' });
    }
    const publicPath = `/galerie/${req.file.filename}`;
    res.status(200).json({ success: true, filePath: publicPath });
});

// --- Evenimente ---
router.post('/events', auth, eventsController.addEvent);
router.put('/events/:id', auth, eventsController.updateEvent);
router.delete('/events/:id', auth, eventsController.deleteEvent);

// --- Comments Management ---
router.get('/comments/all', auth, eventsController.getAllComments);
router.put('/comments/:id/approve', auth, eventsController.approveComment);
router.delete('/comments/:id', auth, eventsController.deleteComment);

// --- Messages ---
router.get('/messages', auth, contactController.getMessages);
router.delete('/messages/:id', auth, contactController.deleteMessage);

// ==========================================
// ERROR HANDLING
// ==========================================

router.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'FILE_TOO_LARGE') {
            return res.status(400).json({ success: false, message: 'Fișierul e prea mare (max 10MB)' });
        }
        return res.status(400).json({ success: false, message: 'Eroare la upload' });
    }

    if (err.message && err.message.includes('Tip imagine')) {
        return res.status(400).json({ success: false, message: err.message });
    }

    next();
});

module.exports = router;
