const db = require('../config/db');
const { OpenAI } = require('openai');

// Secretul: Folosim pachetul OpenAI, dar redirecționăm către serverele extrem de rapide ale GROQ
const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

exports.handleChat = async (req, res) => {
    try {
        const { userMessage } = req.body;

        // 1. Extragem datele de admitere
        const [admitereRows] = await db.execute('SELECT * FROM admitere_settings');
        const licenta = admitereRows.find(r => r.tip === 'licenta') || {};
        const master = admitereRows.find(r => r.tip === 'master') || {};

        // 2. Extragem profesorii activi
        const [professorRows] = await db.execute(
            'SELECT firstName, lastName, academicTitle, specialization, biography FROM professors WHERE isActive = 1'
        );
        
        const profesoriText = professorRows.map(p => 
            `- ${p.academicTitle} ${p.firstName} ${p.lastName} | Specializare: ${p.specialization}. Biografie: ${p.biography || 'Nespecificat.'}`
        ).join('\n');

        // 3. Extragem EVENIMENTELE (Noi!)
        const [eventRows] = await db.execute(
            'SELECT title, eventDate, eventTime, type, description FROM events ORDER BY eventDate DESC'
        );

        // Separam evenimentele pentru claritate
        const evenimenteViitoare = eventRows.filter(e => e.type === 'viitor').map(e => 
            `- Spectacol: "${e.title}" | Data: ${new Date(e.eventDate).toLocaleDateString('ro-RO')} ${e.eventTime ? '| Ora: ' + e.eventTime : ''} | Detalii: ${e.description}`
        ).join('\n');

        const evenimenteTrecute = eventRows.filter(e => e.type === 'trecut').map(e => 
            `- Spectacol (Trecut): "${e.title}" | A avut loc la: ${new Date(e.eventDate).toLocaleDateString('ro-RO')} | Detalii: ${e.description}`
        ).join('\n');

        // 4. Construim contextul (instrucțiunile pentru asistent)
        const systemPrompt = `
            Ești asistentul virtual oficial al Facultății de Arte (secția Muzică). Răspunzi politicos, prietenos și concis, strict în limba română.
            
            Iată informațiile oficiale extrase în timp real din baza de date a facultății:
            
            --- DATE ADMITERE LICENȚĂ ---
            - Sesiune: ${licenta.sesiune || 'Nespecificat'}
            - Înscrieri: ${licenta.inscrieri || 'Nespecificat'}
            - Dată probă: ${licenta.probaPractica || 'Nespecificat'}
            - Locuri: ${licenta.locuriBuget || 0} Buget / ${licenta.locuriTaxa || 0} Taxă
            - Dosar: ${licenta.dosar || 'Nespecificat'}
            - Repertoriu: ${licenta.repertoriu || 'Nespecificat'}
            - Evaluare: ${licenta.evaluare || 'Nespecificat'}
            
            --- DATE ADMITERE MASTER ---
            - Sesiune: ${master.sesiune || 'Nespecificat'}
            - Înscrieri: ${master.inscrieri || 'Nespecificat'}
            - Dată probă: ${master.probaPractica || 'Nespecificat'}
            - Locuri: ${master.locuriBuget || 0} Buget / ${master.locuriTaxa || 0} Taxă
            
            --- CORP PROFESORAL ---
            ${profesoriText || 'Niciun profesor adăugat momentan.'}

            --- EVENIMENTE ȘI SPECTACOLE VIITOARE (STAGIUNEA CURENTĂ) ---
            ${evenimenteViitoare || 'Nu sunt spectacole programate în perioada următoare.'}

            --- ARHIVĂ SPECTACOLE TRECUTE ---
            ${evenimenteTrecute || 'Nu există evenimente în arhivă.'}
            
            REGULI ABSOLUTE:
            1. Oferă răspunsuri bazate în mare parte pe datele de mai sus.
            2. Dacă utilizatorul întreabă de spectacole/evenimente, folosește lista de mai sus. Fii atent la diferența dintre spectacole viitoare și cele din arhivă.
            3. Dacă informația lipsește, direcționează utilizatorul spre secretariat/contact. Nu inventa informații. Poți menționa că unele date nu sunt disponibile în acest moment.
        `;

        // 5. Generăm răspunsul folosind modelul Llama 3.1
        const completion = await openai.chat.completions.create({
            model: "llama-3.1-8b-instant", 
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userMessage }
            ],
            temperature: 0.2, // Răspunsuri la obiect, fără aberații creative
        });

        const botReply = completion.choices[0].message.content;
        res.status(200).json({ success: true, reply: botReply });

    } catch (error) {
        console.error("Eroare completă Chatbot:", error);
        res.status(500).json({ success: false, message: "Eroare la procesarea mesajului." });
    }
};