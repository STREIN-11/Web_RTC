# Nginx Setup Instructions

## Quick Setup Steps:

1. **Install Nginx on Windows:**
   - Download from: https://nginx.org/en/download.html
   - Extract to C:\nginx

2. **Copy your files:**
   - Copy index.html to C:\nginx\html\
   - Or update nginx.conf root path to your current directory

3. **Update Nginx config:**
   - Replace C:\nginx\conf\nginx.conf with the provided nginx.conf
   - Or add the server block to existing config

4. **Start Nginx:**
   ```
   cd C:\nginx
   nginx.exe
   ```

5. **Access your app:**
   - Open browser: http://localhost
   - For HTTPS: Enable SSL in nginx.conf (required for camera access on remote domains)

## Important Notes:

- **HTTPS Required:** For production/remote access, you MUST use HTTPS for camera/microphone permissions
- **Firewall:** Ensure port 80 (or 443 for HTTPS) is open
- **Domain:** Update server_name in nginx.conf for your domain

## Commands:
- Start: `nginx.exe`
- Stop: `nginx.exe -s stop`
- Reload: `nginx.exe -s reload`