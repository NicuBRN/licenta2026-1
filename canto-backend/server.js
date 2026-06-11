require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const apiRoutes = require('./routes/apiRoutes');

const app = express();

// --- 1. Middleware Global (Securitate și Formatare) ---
app.use(helmet()); // Securitate headere HTTP
app.use(cors());   // Permite frontend-ului să comunice
app.use(express.json()); // Permite serverului să citească date în format JSON
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev')); // Jurnalizează request-urile în consolă

// Servim fișierele statice (pozele profesorilor) public
app.use('/uploads', express.static('uploads'));

// --- 2. Rutele API (Aici se conectează Frontend-ul) ---
app.use('/api', apiRoutes);

// --- 3. Tratarea Erorilor (Fallback Route) ---
app.use((req, res, next) => {
    res.status(404).json({ message: "Ruta nu a fost găsită pe acest server." });
});

// --- 4. Pornirea Serverului ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Serverul Backend rulează în modul [${process.env.NODE_ENV}] pe portul ${PORT}`);
    console.log(`📡 API endpoint de bază: http://localhost:${PORT}/api`);
});