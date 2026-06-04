const db = require('../config/db');
const puppeteer = require('puppeteer');
const crypto = require('crypto');

exports.scrapeTheatrePerformances = async (req, res) => {
    let browser;
    try {
        const [partners] = await db.execute('SELECT id FROM partners WHERE name LIKE ? LIMIT 1', ['%Leonard%']);
        const partnerId = partners.length > 0 ? partners[0].id : null;

        browser = await puppeteer.launch({ headless: "new" });
        const page = await browser.newPage();
        await page.goto('https://naeleonard.ro/', { waitUntil: 'networkidle0', timeout: 60000 });

        const spectacole = await page.evaluate(() => {
            const items = [];
            document.querySelectorAll('.wcs-class').forEach((el) => {
                const containerText = el.closest('.vc_row')?.innerText || '';
                // EXCLUDEM CASA ARTELOR - Rămâne doar Teatrul
                if (containerText.includes('Casa Artelor')) return;

                const title = el.querySelector('.wcs-class__title')?.innerText.trim();
                const imageUrl = el.querySelector('img')?.src;
                const link = el.querySelector('a')?.getAttribute('href');
                
                if (title) {
                    items.push({ 
                        id: crypto.randomUUID(), 
                        title, imageUrl, link, venue: 'Teatru', date: new Date() 
                    });
                }
            });
            return items;
        });

        await browser.close();

        // Salvare în DB
        await db.execute('DELETE FROM partner_performances');
        for (const s of spectacole) {
            await db.execute(
                'INSERT INTO partner_performances (id, partnerId, title, performanceDate, ticketUrl, imageUrl, venue, scrapedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                [s.id, partnerId, s.title, s.date, s.link || null, s.imageUrl || null, 'Teatru', new Date()]
            );
        }
        res.json({ success: true, data: spectacole });
    } catch (e) {
        if (browser) await browser.close();
        res.status(500).json({ success: false, message: e.message });
    }
};