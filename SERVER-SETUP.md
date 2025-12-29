# Discord Bot - Automatische Synchronisierung

## Setup abgeschlossen ✓

### Dein Server: 5.83.142.128 (Debian)
### GitHub: https://github.com/einfachmaltonyy/discord-bot

---

## Auf deinem Debian Server ausführen:

```bash
# 1. Mit Server verbinden
ssh root@5.83.142.128

# 2. Setup-Script herunterladen und ausführen
curl -o setup.sh https://raw.githubusercontent.com/einfachmaltonyy/discord-bot/main/setup-server.sh
chmod +x setup.sh
./setup.sh

# 3. Bot Token eintragen
nano /var/www/discord-bot/build/core/resources/config.yml
# Ersetze "BOT_TOKEN" mit deinem echten Token

# 4. Bot starten
cd /var/www/discord-bot
pm2 start index.js --name discord-bot
pm2 save
pm2 startup
```

---

## Wenn du Code lokal änderst:

```powershell
# In VS Code Terminal (Windows):
cd "c:\Users\einfa\Downloads\ItsMyBot (1)"
git add .
git commit -m "Beschreibung der Änderung"
git push
```

## Auf dem Server aktualisieren:

```bash
# Auf Debian Server:
cd /var/www/discord-bot
git pull
pm2 restart discord-bot
```

---

## Automatisches Update-Script für Server:

Erstelle auf dem Server: `/usr/local/bin/update-bot.sh`

```bash
#!/bin/bash
cd /var/www/discord-bot
git pull
npm install
pm2 restart discord-bot
echo "Bot wurde aktualisiert!"
```

Dann ausführen mit: `bash /usr/local/bin/update-bot.sh`

---

## PM2 Befehle:

- `pm2 status` - Status anzeigen
- `pm2 logs discord-bot` - Logs anzeigen
- `pm2 restart discord-bot` - Bot neu starten
- `pm2 stop discord-bot` - Bot stoppen
- `pm2 delete discord-bot` - Bot entfernen
