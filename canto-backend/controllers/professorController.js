const db = require('../config/db');

// @desc    Obține toți profesorii
// @route   GET /api/professors
exports.getProfessors = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM professors WHERE isActive = 1 ORDER BY lastName ASC');
        res.status(200).json({ success: true, count: rows.length, data: rows });
    } catch (error) {
        console.error('Eroare GET profesori:', error);
        res.status(500).json({ success: false, message: 'Eroare internă de server' });
    }
};

// @desc    Adaugă un profesor nou
// @route   POST /api/professors
exports.createProfessor = async (req, res) => {
    try {
        const { firstName, lastName, academicTitle, specialization, biography, profileImagePath } = req.body;
        
        const [result] = await db.execute(
            'INSERT INTO professors (firstName, lastName, academicTitle, specialization, biography, profileImagePath, isActive) VALUES (?, ?, ?, ?, ?, ?, 1)',
            [firstName, lastName, academicTitle, specialization, biography, profileImagePath || null]
        );
        
        res.status(201).json({ success: true, message: 'Profesor adăugat.', insertId: result.insertId });
    } catch (error) {
        console.error('Eroare POST profesor:', error);
        res.status(500).json({ success: false, message: 'Eroare la adăugare' });
    }
};

// @desc    Actualizează un profesor
// @route   PUT /api/professors/:id
exports.updateProfessor = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, academicTitle, specialization, biography, profileImagePath } = req.body;

        await db.execute(
            'UPDATE professors SET firstName=?, lastName=?, academicTitle=?, specialization=?, biography=?, profileImagePath=? WHERE id=?',
            [firstName, lastName, academicTitle, specialization, biography, profileImagePath || null, id]
        );
        
        res.status(200).json({ success: true, message: 'Profesor actualizat.' });
    } catch (error) {
        console.error('Eroare PUT profesor:', error);
        res.status(500).json({ success: false, message: 'Eroare la actualizare' });
    }
};

// @desc    Șterge (ascunde) un profesor
// @route   DELETE /api/professors/:id
exports.deleteProfessor = async (req, res) => {
    try {
        const { id } = req.params;
        // Am schimbat UPDATE cu DELETE definitiv:
        await db.execute('DELETE FROM professors WHERE id = ?', [id]);
        res.status(200).json({ success: true, message: 'Profesor șters definitiv din baza de date.' });
    } catch (error) {
        console.error('Eroare DELETE profesor:', error);
        res.status(500).json({ success: false, message: 'Eroare la ștergere' });
    }
};