const db = require('../config/db');
const crypto = require('crypto'); // Pentru a genera ID-uri unice (UUID)

// @desc    Trimite un mesaj de contact nou
// @route   POST /api/contact
// @access  Public
exports.submitContactForm = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validare simplă
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ success: false, message: 'Toate câmpurile sunt obligatorii!' });
        }

        const id = crypto.randomUUID();
        const now = new Date();

        // Inserăm în baza de date folosind coloanele generate de noi anterior
        // Numele coloanelor trebuie să se potrivească cu cele din MySQL (camelCase din schema Prisma)
        const query = `
            INSERT INTO contact_messages 
            (id, senderName, senderEmail, subject, messageBody, status, submittedAt, updatedAt) 
            VALUES (?, ?, ?, ?, ?, 'Nou', ?, ?)
        `;
        
        await db.execute(query, [id, name, email, subject, message, now, now]);
        
        res.status(201).json({
            success: true,
            message: 'Mesajul a fost trimis cu succes! Vă vom contacta în curând.'
        });
    } catch (error) {
        console.error('Eroare la salvarea mesajului:', error);
        res.status(500).json({ success: false, message: 'Eroare internă de server.' });
    }
};

// @desc    Preia toate mesajele pentru panoul de Admin
// @route   GET /api/messages
// @access  Private (Admin)
exports.getMessages = async (req, res) => {
    try {
        // Preluăm datele și le redenumim (AS) direct din SQL pentru a se potrivi perfect cu Admin.jsx
        const query = `
            SELECT 
                id, 
                senderName AS name, 
                senderEmail AS email, 
                subject, 
                messageBody AS message, 
                submittedAt AS createdAt 
            FROM contact_messages 
            ORDER BY submittedAt DESC
        `;
        const [rows] = await db.execute(query);
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        console.error('Eroare la preluarea mesajelor:', error);
        res.status(500).json({ success: false, message: 'Eroare la citirea mesajelor din baza de date.' });
    }
};

// @desc    Șterge un mesaj din panoul de Admin
// @route   DELETE /api/messages/:id
// @access  Private (Admin)
exports.deleteMessage = async (req, res) => {
    try {
        const { id } = req.params;
        await db.execute('DELETE FROM contact_messages WHERE id = ?', [id]);
        res.status(200).json({ success: true, message: 'Mesaj șters cu succes.' });
    } catch (error) {
        console.error('Eroare la ștergerea mesajului:', error);
        res.status(500).json({ success: false, message: 'Eroare la ștergerea mesajului.' });
    }
};