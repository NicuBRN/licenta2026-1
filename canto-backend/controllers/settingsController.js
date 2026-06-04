const db = require('../config/db');

// --- ADMITERE ---
exports.getAdmitere = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM admitere_settings');
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateAdmitere = async (req, res) => {
    try {
        const { licenta, master } = req.body;
        
        // Update Licență
        await db.execute(
            'UPDATE admitere_settings SET sesiune=?, inscrieri=?, probaPractica=?, locuriBuget=?, locuriTaxa=?, dosar=?, repertoriu=?, evaluare=? WHERE tip="licenta"',
            [licenta.sesiune, licenta.inscrieri, licenta.probaPractica, licenta.locuriBuget, licenta.locuriTaxa, licenta.dosar, licenta.repertoriu, licenta.evaluare]
        );

        // Update Master
        await db.execute(
            'UPDATE admitere_settings SET sesiune=?, inscrieri=?, probaPractica=?, locuriBuget=?, locuriTaxa=?, dosar=?, repertoriu=?, evaluare=? WHERE tip="master"',
            [master.sesiune, master.inscrieri, master.probaPractica, master.locuriBuget, master.locuriTaxa, master.dosar, master.repertoriu, master.evaluare]
        );

        res.status(200).json({ success: true, message: 'Datele de admitere au fost actualizate.' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- FOOTER ---
exports.getFooter = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM footer_settings LIMIT 1');
        res.status(200).json({ success: true, data: rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateFooter = async (req, res) => {
    try {
        const { telefon, email, adresa } = req.body;
        await db.execute(
            'UPDATE footer_settings SET telefon=?, email=?, adresa=? WHERE id=1',
            [telefon, email, adresa]
        );
        res.status(200).json({ success: true, message: 'Datele din footer au fost actualizate.' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};