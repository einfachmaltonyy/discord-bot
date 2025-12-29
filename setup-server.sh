#!/bin/bash

# Discord Bot Server Setup Script
# Server: 5.83.142.128 (Debian)

echo "=== Discord Bot Server Setup ==="

# Update system
echo "[1/6] Updating system..."
apt-get update && apt-get upgrade -y

# Install Node.js 22
echo "[2/6] Installing Node.js 22..."
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs git

# Create bot directory
echo "[3/6] Creating bot directory..."
mkdir -p /var/www/discord-bot
cd /var/www/discord-bot

# Clone repository
echo "[4/6] Cloning repository from GitHub..."
if [ -d ".git" ]; then
    echo "Repository already exists, pulling updates..."
    git pull
else
    git clone https://github.com/einfachmaltonyy/discord-bot.git .
fi

# Install dependencies
echo "[5/6] Installing dependencies..."
npm install

# Install PM2 for process management
echo "[6/6] Installing PM2..."
npm install -g pm2

echo ""
echo "=== Setup Complete! ==="
echo ""
echo "Next steps:"
echo "1. Edit the config: nano /var/www/discord-bot/build/core/resources/config.yml"
echo "2. Add your Bot Token"
echo "3. Start the bot: pm2 start index.js --name discord-bot"
echo "4. Save PM2 config: pm2 save && pm2 startup"
echo ""
echo "Useful commands:"
echo "  pm2 status           - Check bot status"
echo "  pm2 logs discord-bot - View logs"
echo "  pm2 restart discord-bot - Restart bot"
echo "  pm2 stop discord-bot - Stop bot"
