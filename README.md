# EKOA Medical and Beauty

Sito vetrina per la clinica EKOA Medical and Beauty: tricologia, medicina estetica, chirurgia estetica e cosmetologia.

## Stack

- **Frontend:** Vite + React + TypeScript + Tailwind CSS
- **Animazioni:** Framer Motion + Lenis (smooth scroll)
- **Backend form:** Express + Resend

## Sviluppo locale

```bash
npm install
cp .env.example .env
```

Avvia frontend e API in due terminali:

```bash
npm run dev:server   # API su http://localhost:3001
npm run dev          # Frontend su http://localhost:5173
```

Il proxy Vite inoltra `/api/*` al server Express.

### Variabili ambiente

| Variabile | Descrizione |
|-----------|-------------|
| `RESEND_API_KEY` | Chiave API Resend |
| `CONTACT_TO_EMAIL` | Email destinatario richieste |
| `CONTACT_FROM_EMAIL` | Email mittente (dominio verificato su Resend) |
| `ALLOWED_ORIGIN` | Origine CORS consentita (es. `http://localhost:5173`) |
| `PORT` | Porta API (default `3001`) |

## Build

```bash
npm run build
```

Output in `dist/`.

## Deploy su Linux (nginx + PM2)

### 1. Build frontend

```bash
npm ci
npm run build
```

Copia `dist/` sul server, es. `/var/www/ekoa/dist`.

### 2. Avvia API con PM2

```bash
cp .env.example .env
# modifica .env con chiavi reali
pm2 start server/index.js --name ekoa-api
pm2 save
```

### 3. Configurazione nginx

```nginx
server {
    listen 80;
    server_name tuodominio.it;
    root /var/www/ekoa/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Imposta `ALLOWED_ORIGIN=https://tuodominio.it` nel `.env` del server.

## Contenuti

I testi e le immagini placeholder sono in `src/data/content.ts`. Sostituiscili con i contenuti reali della clinica (indirizzo, telefono, servizi, foto).

## Pagine

| Route | Descrizione |
|-------|-------------|
| `/` | Homepage |
| `/servizi/:slug` | Dettaglio servizio |
| `/contatti` | Modulo contatti |
