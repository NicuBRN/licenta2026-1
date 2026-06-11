const crypto = require('crypto');
const db = require('../config/db');
const { professorSchema, validate } = require('../validators/schemas');

/**
 * @desc    Obține toți profesorii activi
 * @route   GET /api/professors
 */
exports.getProfessors = async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT id, firstName, lastName, academicTitle, specialization, biography, profileImagePath, isDean FROM professors WHERE isActive = 1 ORDER BY lastName ASC'
        );
        res.status(200).json({ success: true, count: rows.length, data: rows });
    } catch (error) {
        console.error('Eroare GET profesori:', error.message);
        res.status(500).json({ success: false, message: 'Eroare internă de server' });
    }
};

/**
 * @desc    Adaugă un profesor nou
 * @route   POST /api/professors
 */
exports.createProfessor = async (req, res) => {
    try {
        // Validare input
        const validation = validate(req.body, professorSchema);
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                message: 'Validare eșuată',
                errors: validation.messages
            });
        }

        const { firstName, lastName, academicTitle, specialization, biography, profileImagePath, isDean } = validation.value;
        const id = crypto.randomUUID();

        await db.execute(
            'INSERT INTO professors (id, firstName, lastName, academicTitle, specialization, biography, profileImagePath, isDean, isActive) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)',
            [id, firstName, lastName, academicTitle, specialization, biography || '', profileImagePath || '', isDean ? 1 : 0]
        );

        res.status(201).json({ success: true, message: 'Profesor adăugat cu succes', professorId: id });
    } catch (error) {
        console.error('Eroare la crearea profesorului:', error.message);
        res.status(500).json({ success: false, message: 'Eroare la crearea profesorului' });
    }
};

/**
 * @desc    Actualizează datele unui profesor
 * @route   PUT /api/professors/:id
 */
exports.updateProfessor = async (req, res) => {
    try {
        const { id } = req.params;

        // Validare input
        const validation = validate(req.body, professorSchema);
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                message: 'Validare eșuată',
                errors: validation.messages
            });
        }

        const { firstName, lastName, academicTitle, specialization, biography, profileImagePath, isDean } = validation.value;

        // Verifyem că profesorul există
        const [existing] = await db.execute('SELECT id FROM professors WHERE id = ?', [id]);
        if (existing.length === 0) {
            return res.status(404).json({ success: false, message: 'Profesor nu găsit' });
        }

        await db.execute(
            'UPDATE professors SET firstName = ?, lastName = ?, academicTitle = ?, specialization = ?, biography = ?, profileImagePath = ?, isDean = ? WHERE id = ?',
            [firstName, lastName, academicTitle, specialization, biography || '', profileImagePath || '', isDean ? 1 : 0, id]
        );

        res.status(200).json({ success: true, message: 'Profesor actualizat cu succes' });
    } catch (error) {
        console.error('Eroare la actualizarea profesorului:', error.message);
        res.status(500).json({ success: false, message: 'Eroare la actualizare' });
    }
};

/**
 * @desc    Șterge (soft delete) un profesor
 * @route   DELETE /api/professors/:id
 */
exports.deleteProfessor = async (req, res) => {
    try {
        const { id } = req.params;

        // Soft delete - marcheaza ca inactiv
        const [result] = await db.execute('UPDATE professors SET isActive = 0 WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Profesor nu găsit' });
        }

        res.status(200).json({ success: true, message: 'Profesor șters cu succes' });
    } catch (error) {
        console.error('Eroare DELETE profesor:', error.message);
        res.status(500).json({ success: false, message: 'Eroare la ștergere' });
    }
};
