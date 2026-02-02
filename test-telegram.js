// Test script für Telegram-Konfiguration
// Führen Sie aus: node test-telegram.js

const https = require('https');
const fs = require('fs');
const path = require('path');

// Lese .env.local Datei direkt
function loadEnvFile() {
  const envPath = path.join(__dirname, '.env.local');
  if (!fs.existsSync(envPath)) {
    return {};
  }

  const envContent = fs.readFileSync(envPath, 'utf8');
  const envVars = {};

  envContent.split('\n').forEach(line => {
    const trimmedLine = line.trim();
    if (trimmedLine && !trimmedLine.startsWith('#')) {
      const [key, ...valueParts] = trimmedLine.split('=');
      if (key && valueParts.length > 0) {
        envVars[key.trim()] = valueParts.join('=').trim();
      }
    }
  });

  return envVars;
}

const envVars = loadEnvFile();
const TELEGRAM_BOT_TOKEN = envVars.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = envVars.TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID;

console.log('🔍 Teste Telegram-Konfiguration...\n');

// Überprüfe, ob die Umgebungsvariablen gesetzt sind
if (!TELEGRAM_BOT_TOKEN || TELEGRAM_BOT_TOKEN === 'your_telegram_bot_token_here' || TELEGRAM_BOT_TOKEN === 'IHR_BOT_TOKEN_HIER_EINFÜGEN') {
  console.log('❌ TELEGRAM_BOT_TOKEN ist nicht konfiguriert oder hat den Standardwert');
  console.log('   Bitte setzen Sie Ihren Bot-Token in der .env.local Datei');
  process.exit(1);
}

if (!TELEGRAM_CHAT_ID || TELEGRAM_CHAT_ID === 'your_telegram_chat_id_here' || TELEGRAM_CHAT_ID === 'IHR_CHAT_ID_HIER_EINFÜGEN') {
  console.log('❌ TELEGRAM_CHAT_ID ist nicht konfiguriert oder hat den Standardwert');
  console.log('   Bitte setzen Sie Ihre Chat-ID in der .env.local Datei');
  process.exit(1);
}

console.log('✅ Umgebungsvariablen sind konfiguriert');
console.log(`   Token: ${TELEGRAM_BOT_TOKEN.substring(0, 10)}...`);
console.log(`   Chat ID: ${TELEGRAM_CHAT_ID}`);

// Teste Bot-Token mit getMe API
console.log('\n🔍 Teste Bot-Token...');

const testBotToken = () => {
  return new Promise((resolve, reject) => {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`;

    https.get(url, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.ok) {
            console.log('✅ Bot-Token ist gültig!');
            console.log(`   Bot Name: ${response.result.first_name}`);
            console.log(`   Bot Username: @${response.result.username}`);
            resolve(true);
          } else {
            console.log('❌ Bot-Token ist ungültig!');
            console.log(`   Fehler: ${response.description}`);
            reject(false);
          }
        } catch (error) {
          console.log('❌ Fehler beim Parsen der Antwort');
          reject(error);
        }
      });
    }).on('error', (error) => {
      console.log('❌ Netzwerkfehler beim Testen des Bot-Tokens');
      console.log(`   Fehler: ${error.message}`);
      reject(error);
    });
  });
};

// Teste Chat-ID durch Senden einer Test-Nachricht
const testChatId = () => {
  return new Promise((resolve, reject) => {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const postData = JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: '🧪 Test-Nachricht von BarberShop\n\nWenn Sie diese Nachricht erhalten haben, ist Ihre Konfiguration korrekt! ✅',
      parse_mode: 'Markdown'
    });

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = https.request(url, options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.ok) {
            console.log('✅ Chat-ID ist gültig!');
            console.log('✅ Test-Nachricht wurde erfolgreich gesendet!');
            console.log('   Überprüfen Sie Ihren Telegram-Chat für die Test-Nachricht.');
            resolve(true);
          } else {
            console.log('❌ Chat-ID ist ungültig!');
            console.log(`   Fehler: ${response.description}`);
            reject(false);
          }
        } catch (error) {
          console.log('❌ Fehler beim Parsen der Antwort');
          reject(error);
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ Netzwerkfehler beim Testen der Chat-ID');
      console.log(`   Fehler: ${error.message}`);
      reject(error);
    });

    req.write(postData);
    req.end();
  });
};

// Führe die Tests sequentiell aus
testBotToken()
  .then(() => {
    console.log('\n🔍 Teste Chat-ID...');
    return testChatId();
  })
  .then(() => {
    console.log('\n🎉 Alle Tests erfolgreich! Ihre Telegram-Konfiguration ist korrekt.');
    console.log('\n📝 Nächste Schritte:');
    console.log('   1. Starten Sie die Anwendung: npm run dev');
    console.log('   2. Testen Sie die Buchungs- und Kontaktformulare');
    console.log('   3. Überprüfen Sie, ob Telegram-Benachrichtigungen funktionieren');
  })
  .catch(() => {
    console.log('\n❌ Ein oder mehrere Tests sind fehlgeschlagen.');
    console.log('\n🔧 Überprüfen Sie Ihre Konfiguration:');
    console.log('   1. Stellen Sie sicher, dass der Bot-Token korrekt ist');
    console.log('   2. Stellen Sie sicher, dass die Chat-ID korrekt ist');
    console.log('   3. Stellen Sie sicher, dass der Bot zu Ihrem Chat hinzugefügt wurde');
    process.exit(1);
  });