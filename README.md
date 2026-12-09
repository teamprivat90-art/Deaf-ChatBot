# Deaf ChatBot 4.0 EXTREME
Funktionsfähiger Projektkern, keine 150 implementierten Funktionen. KI benötigt API-Schlüssel und Internet. Keine automatische DGS-Übersetzung, Bildanalyse, PDF-Verarbeitung oder Admin-Oberfläche enthalten. PWA-Installation hängt vom Browser ab; kein Offline-Chat.

## Einrichtung
1. Supabase-Projekt erstellen. Im SQL Editor `supabase/schema.sql` einmal ausführen. E-Mail-Bestätigung aktiviert lassen. Öffentliche Registrierung für private Tests gegebenenfalls deaktivieren und Testnutzer im Dashboard anlegen.
2. Neues GitHub-Repository erstellen, ZIP entpacken und alle Projektdateien inklusive versteckter Dateien hochladen. Niemals echte Schlüssel hochladen.
3. In Vercel Repository importieren, Framework Vite, Build `npm run build`, Output `dist`.
4. Alle Variablen aus `.env.example` in Vercel Settings > Environment Variables eintragen. Supabase URL und öffentlichen anon key jeweils zweimal eintragen. OpenAI API-Key ausschließlich serverseitig, niemals mit VITE_ Präfix. API-Abrechnung separat aktivieren. Modell bei Bedarf anpassen.
5. Deploy. Supabase Authentication > URL Configuration: Vercel-Adresse als Site URL setzen. Registrieren, E-Mail bestätigen, anmelden, Chat testen.
6. Lokal: `npm install`, `.env.example` nach `.env.local` kopieren und Werte eintragen, `npx vercel dev` für Frontend und API. `npm run dev` startet nur die Oberfläche.

## Sicherheit und Grenzen
RLS schützt Chatdaten pro Konto. API prüft Supabase-Token und begrenzt auf 30 Anfragen pro Konto und Tag. Das ist kein globales Kostenlimit. Vor öffentlichem Start Registrierung gegen Missbrauch schützen, globales Budget/Rate-Limit, Moderation, Datenschutzerklärung, Löschkonzept und Jugendschutz prüfen. Chattexte werden an den KI-Anbieter übertragen. Keine vertraulichen Daten eingeben. Keine medizinische oder rechtliche Beratung als verlässlich ansehen. Admin-Aufgaben zunächst im Supabase-Dashboard durchführen; keine Service-Role-Schlüssel im Browser.
