# Azegon SMP Website

Professional Minecraft-themed website for **Azegon SMP** with:

- Gradient-heavy visual style and Minecraft-inspired texture
- Live server status widget (online/offline + players online)
- Full admin panel to edit website content, colors, server details, and hero image

## Server Details

- Server IP: `138.201.142.118:25692`
- Version: `1.21+`
- Discord: [https://discord.gg/z2Cc5pQb6b](https://discord.gg/z2Cc5pQb6b)

## Admin Panel

- URL: `/admin`
- Password: `Hope3434`

After login, you can edit:

- Site text and sections
- Feature cards and FAQ (JSON editors)
- Theme colors
- Server host/port
- Hero image upload (PNG/JPG/WEBP/GIF)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Notes

- Website config is saved to `data/site-config.json`.
- Uploaded images are saved to `public/uploads`.
- For production, set `ADMIN_SESSION_SECRET` in environment variables.
