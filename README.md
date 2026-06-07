# FuerZA — App de Entrenamiento de Fuerza

App mobile-first de entrenamiento con protocolos Heavy Duty, 5×5, HIT y PPL.
Voz guía JARVIS integrada. PWA instalable. Sin backend.

## Stack
- HTML + CSS + Vanilla JS (sin frameworks)
- localStorage para persistencia
- Web Speech API (voz JARVIS)
- PWA (manifest + service worker)

## Deploy en Vercel (3 pasos)

### Opción A — GitHub + Vercel (recomendado)

1. Subí esta carpeta a un repositorio GitHub
2. Entrá a vercel.com → New Project → Import tu repo
3. Vercel detecta el static site automáticamente → Deploy

### Opción B — Vercel CLI

```bash
npm install -g vercel
cd fuerza
vercel --prod
```

### Opción C — Drag & Drop

1. Entrá a vercel.com
2. Arrastrá la carpeta `public/` directamente
3. Deploy instantáneo

## Estructura del proyecto

```
fuerza/
├── public/
│   ├── index.html      # App completa (HTML + CSS)
│   ├── app.js          # Lógica completa (JS)
│   ├── sw.js           # Service Worker (PWA)
│   ├── manifest.json   # PWA manifest
│   └── icons/
│       ├── icon-192.png
│       └── icon-512.png
├── vercel.json         # Configuración Vercel
├── package.json
└── README.md
```

## Módulos

| Módulo | Descripción |
|--------|-------------|
| Perfil | Onboarding + protocolo recomendado |
| Protocolos | HD / 5×5 / HIT / PPL con 3 niveles |
| Ejercicios | Biblioteca con SVG muscular animado |
| Sesión | Tracker + cronómetro + voz JARVIS |
| Historial | Registro + export CSV + descarga automática |
| Macros | Calculadora Harris-Benedict |
| Voz | Config JARVIS + presets de efecto + Spotify |

## Próximos pasos (Fase C)

- Notificaciones push nativas (requiere HTTPS — listo con Vercel)
- Voz ElevenLabs de alta calidad (requiere API key)
- Sync cloud (Supabase / Firebase)
- Modo offline completo (ya tiene SW básico)

## Datos

Todo persiste en `localStorage` del browser:
- `fuerza_perfil` — perfil del usuario
- `fuerza_splits` — rutina personalizada
- `fuerza_pesos` — pesos por ejercicio
- `fuerza_historial` — sesiones registradas
- `fuerza_macros` — datos de macros
- `fuerza_voz` — config de voz JARVIS
