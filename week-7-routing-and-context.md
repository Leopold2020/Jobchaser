# Vecka 7 – Routing och Context

## User stories
- Som användare vill jag kunna besöka sidan `/jobs` där jag ser listan av jobb.
- Som användare vill jag kunna besöka `/signup` där det finns ett formulär för att registrera konto.
- Som användare vill jag kunna besöka `/signin` där det finns ett formulär för inloggning.
- Som användare vill jag kunna växla mellan dark mode och light mode, och se valet slå igenom på alla sidor.

## Teknikfokus
- Routing med React Router (kodbaserad routing)
- Intro till filbaserad routing (konceptuellt/TanStack Router)
- Context API
- Globalt tema (dark/light)

## Uppgift
1. Installera och konfigurera React Router ELLER Tanstack Router i frontend-projektet.
2. Skapa följande routes:
   - `/jobs` – visar jobblistan från tidigare veckor.
   - `/signup` – visar ett registreringsformulär (ingen riktig backend-koppling ännu).
   - `/signin` – visar ett login-formulär.
3. Skapa en `Header`/`Nav`-komponent:
   - Länkar till `/jobs`, `/signup`, `/signin`.
   - Visas på alla sidor.
4. Skapa ett Theme Context:
   - Global state för `theme` (`"light"`/`"dark"`).
   - En knapp i headern/nav som växlar tema.
   - Tillämpa tema på hela appen (t.ex. via CSS-klasser på `body` eller en wrapper-komponent).
5. Förklara i kommentar eller kort text i slutet av filen hur filbaserad routing fungerar (t.ex. i Next/TanStack Router) och hur det skiljer sig från att definiera routes i kod.

## Teori / reflektionsfrågor
- Vad menas med routing i en webapp?
  - Routing innebär att koppla olika URL-sökvägar (t.ex. `/jobs`, `/signup`, `/signin`) till specifika vyer eller komponenter så att användaren kan navigera mellan sidor, använda bakåt/framåt-knappar och dela länkar utan att hela sidan laddas om i en SPA.
- Hur kan applicera kodbaserad routing vs. filbaserad?
  - Vid kodbaserad routing (t.ex. React Router) definieras alla routes uttryckligen i koden med `<Routes>` och `<Route>`. Vid filbaserad routing (t.ex. Next.js eller TanStack Router-plugin) skapas routes automatiskt utifrån fil- och mappstrukturen i projektet.
- Vad är syftet med Context API?
  - Context API gör det möjligt att dela global eller halvglobal data (t.ex. tema, språk eller inloggad användare) genom hela komponentträdet utan att behöva skicka props manuellt genom varje nivå.
- Vilket problem med props löser Context?
  - Det löser så kallad "prop drilling", alltså att man tvingas skicka props vidare genom flera mellankomponenter som egentligen inte behöver datan själva bara för att nå en komponent längre ner i trädet.
