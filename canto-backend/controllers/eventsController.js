const db = require('../config/db');
const crypto = require('crypto');

// --- EVENIMENTE ---
exports.getEvents = async (req, res) => {
    try {
        // MECANISM AUTOMAT: Actualizăm în MySQL toate evenimentele a căror dată a trecut
        // CURDATE() este o funcție nativă MySQL care returnează data de astăzi
        await db.execute(`
            UPDATE events 
            SET type = 'trecut' 
            WHERE type = 'viitor' AND eventDate <= CURDATE() AND eventTime < CURTIME()
        `);

        // După ce baza de date a fost actualizată, extragem lista finală
        const [rows] = await db.execute('SELECT * FROM events ORDER BY eventDate DESC');
        res.status(200).json({ success: true, data: rows });
    } catch (err) { 
        console.error("Eroare la actualizarea/extragerea evenimentelor:", err);
        res.status(500).json({ success: false }); 
    }
};

exports.addEvent = async (req, res) => {
    try {
        // Am adăugat 'link' în lista de date preluate
        const { title, eventDate, eventTime, type, description, imagePath, link } = req.body; 
        const id = crypto.randomUUID();
        
        await db.execute(
            'INSERT INTO events (id, title, eventDate, eventTime, type, description, imagePath, link) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id, title, eventDate, eventTime || '', type, description, imagePath, link || '']
        );
        res.status(201).json({ success: true });
    } catch (err) { 
        console.error(err);
        res.status(500).json({ success: false, message: 'Eroare la salvare eveniment.' }); 
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const { title, eventDate, eventTime, type, description, imagePath, link } = req.body;
        const eventId = req.params.id;

        await db.execute(
            'UPDATE events SET title = ?, eventDate = ?, eventTime = ?, type = ?, description = ?, imagePath = ?, link = ? WHERE id = ?',
            [title, eventDate, eventTime || '', type, description, imagePath, link || '', eventId]
        );
        res.status(200).json({ success: true, message: 'Eveniment actualizat' });
    } catch (err) { 
        console.error("Eroare la update:", err);
        res.status(500).json({ success: false, message: 'Eroare la actualizare.' }); 
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        await db.execute('DELETE FROM events WHERE id = ?', [req.params.id]);
        // Ștergem și comentariile asociate evenimentului
        await db.execute('DELETE FROM comments WHERE eventId = ?', [req.params.id]);
        res.status(200).json({ success: true });
    } catch (err) { res.status(500).json({ success: false }); }
};

// --- COMENTARII ---
exports.getAllComments = async (req, res) => { // Pentru panoul Admin
    try {
        const [rows] = await db.execute('SELECT c.*, e.title as eventTitle FROM comments c JOIN events e ON c.eventId = e.id ORDER BY c.createdAt DESC');
        res.status(200).json({ success: true, data: rows });
    } catch (err) { res.status(500).json({ success: false }); }
};

exports.addComment = async (req, res) => { // Pentru vizitatori (Public)
    try {
        const { eventId, authorName, content } = req.body;
        const id = crypto.randomUUID();
        await db.execute(
            'INSERT INTO comments (id, eventId, authorName, content, isApproved) VALUES (?, ?, ?, ?, false)',
            [id, eventId, authorName, content]
        );
        res.status(201).json({ success: true });
    } catch (err) { res.status(500).json({ success: false }); }
};

exports.approveComment = async (req, res) => {
    try {
        await db.execute('UPDATE comments SET isApproved = true WHERE id = ?', [req.params.id]);
        res.status(200).json({ success: true });
    } catch (err) { res.status(500).json({ success: false }); }
};

exports.deleteComment = async (req, res) => {
    try {
        await db.execute('DELETE FROM comments WHERE id = ?', [req.params.id]);
        res.status(200).json({ success: true });
    } catch (err) { res.status(500).json({ success: false }); }
};

exports.getApprovedComments = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM comments WHERE isApproved = true ORDER BY createdAt ASC');
        res.status(200).json({ success: true, data: rows });
    } catch (err) { res.status(500).json({ success: false }); }
};