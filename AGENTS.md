# Ons Weekend Weg ❤️

Een luxe, romantische verjaardagswebsite voor Noëmi. Met een geldige
vouchercode ontgrendelt zij de verrassing en stelt ze in vijf stappen onze
romantische stedentrip samen: bestemming, verblijfsduur, datum, extra's en
bevestiging. De keuze wordt opgeslagen in Supabase.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS 4
- shadcn/ui-stijl componenten (button, input, textarea, calendar)
- Framer Motion (animaties) + canvas-confetti (viermoment)
- Supabase (opslag van de reisaanvraag)
- React Hook Form + Zod (validatie)
- date-fns + react-day-picker (kalender, Nederlandse locale)
- Lucide Icons
- Afbeeldingen gegenereerd met Higgsfield (Soul v2, 2K)

## Snel starten

1. **Dependencies installeren**

   ```bash
   npm install
   ```

2. **Supabase instellen**

   - Maak een project aan op [supabase.com](https://supabase.com).
   - Open de SQL Editor en voer [`supabase/schema.sql`](supabase/schema.sql)
     uit. Dit maakt de tabel `trip_requests` aan met Row Level Security:
     de website mag alleen invoegen; lezen doe je zelf via de Table Editor.

3. **Omgevingsvariabelen**

   Kopieer `.env.example` naar `.env.local` en vul de waarden in
   (Project Settings → API):

   ```bash
   cp .env.example .env.local
   ```

4. **Ontwikkelen / bouwen**

   ```bash
   npm run dev    # lokaal ontwikkelen op http://localhost:3000
   npm run build  # productie-build
   npm start      # productie-server
   ```

## Vouchercodes

De geldige codes staan in [`lib/vouchers.ts`](lib/vouchers.ts):
`NOEMI2026`, `HAPPYBIRTHDAY`, `OURLOVE`, `ROMANTICTRIP`.
Invoer is niet hoofdlettergevoelig; spaties en streepjes worden genegeerd.

## Afbeeldingen

De hero- en bestemmingsfoto's zijn gegenereerd met Higgsfield en worden
geserveerd vanaf de Higgsfield CDN (toegestaan via `remotePatterns` in
`next.config.ts`). Wil je ze zelf hosten? Download de vier URL's uit
[`lib/images.ts`](lib/images.ts) naar `public/images/` en verwijs daar naartoe.

## Inzendingen bekijken

Er is bewust geen admin-dashboard: open in Supabase de **Table Editor** en
bekijk de tabel `trip_requests`.
