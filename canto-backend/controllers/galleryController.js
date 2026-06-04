const db = require('../config/db');

exports.getGallery = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM gallery ORDER BY id DESC');
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Eroare la obținerea galeriei." });
    }
};

exports.addPhoto = async (req, res) => {
    try {
        const { imagePath } = req.body;
        await db.execute('INSERT INTO gallery (imagePath) VALUES (?)', [imagePath]);
        res.json({ success: true, message: "Fotografie adăugată!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Eroare la adăugarea fotografiei." });
    }
};

exports.deletePhoto = async (req, res) => {
    try {
        const { id } = req.params;
        await db.execute('DELETE FROM gallery WHERE id = ?', [id]);
        res.json({ success: true, message: "Fotografie ștearsă!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Eroare la ștergere." });
    }
};