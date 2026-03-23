const puppeteer = require('puppeteer');
(async () => {
    try {
        console.log('Starting Puppeteer test...');
        const browser = await puppeteer.launch({
            args: ['--no-sandbox'],
            headless: true
        });
        console.log('Browser launched successfully!');
        const page = await browser.newPage();
        await page.goto('https://www.google.com');
        console.log('Page loaded successfully!');
        await browser.close();
        console.log('Puppeteer test finished successfully!');
    } catch (err) {
        console.error('PUPPETEER TEST FAILED:', err.message);
        process.exit(1);
    }
})();
