const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcodeTerminal = require('qrcode-terminal');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// Load story
const story = JSON.parse(fs.readFileSync(path.join(__dirname, 'public', 'story.json'), 'utf-8'));

// Clean debug logging
function debugLog(msg) {
    const time = new Date().toISOString();
    fs.appendFileSync(path.join(__dirname, 'whatsapp_bot.log'), `[${time}] ${msg}\n`);
    console.log(msg);
}

debugLog('Starting WhatsApp Client initialization...');
const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: path.join(__dirname, 'session_data'),
        clientId: 'bot_session'
    }),
    puppeteer: {
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--disable-gpu'
        ],
        headless: true,
        executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
    }
});

let currentGameState = {
    chapterId: 'intro',
    playerChoice: null
};

let roles = {
    gm: null,
    player: null
};

client.on('qr', (qr) => {
    debugLog('QR RECEIVED. Scan this with WhatsApp:');
    qrcodeTerminal.generate(qr, { small: true });
    
    // Save QR as image for user convenience
    QRCode.toFile(path.join(__dirname, 'public', 'qr.png'), qr, {
        color: {
            dark: '#000',
            light: '#fff'
        }
    }, function (err) {
        if (err) {
            debugLog('Error saving QR code: ' + err.message);
            throw err;
        }
        debugLog('QR code saved as public/qr.png');
    });
});

client.on('ready', () => {
    debugLog('Client is ready!');
});

client.on('authenticated', () => {
    debugLog('AUTHENTICATED successfully!');
});

client.on('auth_failure', (msg) => {
    debugLog('AUTHENTICATION FAILURE: ' + msg);
});

client.on('loading_screen', (percent, message) => {
    debugLog(`LOADING SCREEN: ${percent}% - ${message}`);
});

client.on('change_state', (state) => {
    debugLog('STATE CHANGED: ' + state);
});

async function sendChapter(role, chapterId, roleType) {
    const chat = roles[roleType];
    if (!chat) return;

    const chapter = story[chapterId][roleType];
    let message = `*--- ${chapter.title || 'Chapitre'} ---*\n\n${chapter.text}\n\n`;

    if (chapter.choices && chapter.choices.length > 0) {
        message += "*Choix :*\n" + chapter.choices.map(c => `- ${c.text}`).join('\n');
    }

    if (chapter.image) {
        const imagePath = path.join(__dirname, 'public', chapter.image);
        if (fs.existsSync(imagePath)) {
            const media = MessageMedia.fromFilePath(imagePath);
            await client.sendMessage(chat, media, { caption: message });
        } else {
            await client.sendMessage(chat, message);
        }
    } else {
        await client.sendMessage(chat, message);
    }
}

client.on('message', async (msg) => {
    const contactId = msg.from;
    const body = msg.body.trim().toLowerCase();

    // Command: Join
    if (body === '!join gm') {
        roles.gm = contactId;
        msg.reply('Vous êtes maintenant le Maître du Jeu.');
    } else if (body === '!join player') {
        roles.player = contactId;
        msg.reply('Vous êtes maintenant le Joueur.');
    }

    // Command: Start
    if (body === '!start' && contactId === roles.gm) {
        currentGameState.chapterId = 'intro';
        currentGameState.playerChoice = null;
        await sendChapter(roles.gm, 'intro', 'gm');
        await sendChapter(roles.player, 'intro', 'player');
    }

    // Command: Choice (Player)
    if (contactId === roles.player && (body === 'a' || body === 'b' || body === 'c' || body.startsWith('!choice'))) {
        const choice = body.replace('!choice ', '').toUpperCase();
        currentGameState.playerChoice = choice;
        msg.reply(`Choix ${choice} enregistré. Attente du MJ...`);
        if (roles.gm) {
            client.sendMessage(roles.gm, `Le joueur a fait le choix : *${choice}*`);
        }
    }

    // Command: Next (GM)
    if (body === '!next' && contactId === roles.gm) {
        const nextChapters = story[currentGameState.chapterId].gm.nextChapters;
        if (nextChapters && nextChapters.length > 0) {
            currentGameState.chapterId = nextChapters[0].id; // Simple flow: pick the first one
            currentGameState.playerChoice = null;
            await sendChapter(roles.gm, currentGameState.chapterId, 'gm');
            await sendChapter(roles.player, currentGameState.chapterId, 'player');
        } else {
            msg.reply('Fin de l\'histoire.');
        }
    }
    
    // Help
    if (body === '!help') {
        msg.reply('*Commandes disponibles :*\n!join gm\n!join player\n!start (MJ seulement)\n!next (MJ seulement)\nA, B ou C (Joueur)');
    }
});

client.on('disconnected', (reason) => {
    debugLog('Client was logged out: ' + reason);
});

debugLog('Initializing WhatsApp Client...');
client.initialize().catch(err => {
    debugLog('INITIALIZATION ERROR: ' + err.message);
});
