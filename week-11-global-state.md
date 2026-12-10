# Vecka 11 – useReducer och globalt state med Zustand

## User stories
- Som användare vill jag kunna filtrera jobb efter flera villkor (t.ex. kategori, ort, fritext).
- Som användare vill jag att mina filterinställningar och inloggningsstatus ska gälla oavsett vilken sida jag är på.
- Som utvecklare vill jag strukturera mer komplex state-hantering på ett tydligt sätt.

## Teknikfokus
- `useReducer` för mer komplex state-logik
- Globalt state med Zustand
- Jämförelse med Context API

## Uppgift
1. Implementera avancerad filtrering av jobb:
   - Flera filter: t.ex. ort, kategori, anställningsform, fritext.
   - Använd `useReducer` för att hantera filter-state och actions (t.ex. `SET_TEXT_FILTER`, `SET_LOCATION`, `CLEAR_FILTERS`).
2. Introducera Zustand för globalt state:
   - Skapa en store för:
     - Inloggad användare och JWT.
     - Filtreringsinställningar för jobb.
   - Konsumera store i olika komponenter (t.ex. header, filterpanel, jobblista).
3. Låt tidigare Theme Context (dark/light) ligga kvar:
   - Så att appen visar både Context-lösning och Zustand-lösning.
4. (Frivilligt) Lägg till någon extra global funktionalitet:
   - T.ex. "favoritjobb" eller "sparade jobb" i Zustand.

## Teori / reflektionsfrågor
- När räcker lokal state (komponent-nivå) i React?
  - När datan bara används av en enskild komponent eller ett fåtal nära barnkomponenter (t.ex. om en meny är öppen, ett inputfält i ett formulär eller laddningsstatus för en lokal vy).
- När är Context API lämpligt och när blir det krångligt?
  - Context passar bra för data som ändras sällan och behövs brett i appen (som tema `light`/`dark` eller språk). Det blir krångligt när state ändras ofta eller innehåller många oberoende värden, eftersom alla komponenter som läser från samma Context renderas om vid varje ändring och man ofta får många nästlade Providers.
- Vilka fördelar har ett dedikerat state management-bibliotek (som Zustand eller Redux)?
  - Enkel åtkomst till globalt state utan att linda in appen i flera Providers, bättre prestanda tack vare selektorer (komponenter renderas bara om när just den del de prenumererar på ändras), tydlig struktur för actions/uppdateringar samt inbyggda verktyg som persistens och devtools.
- När är det motiverat att införa globalt state i ett projekt?
  - När samma data behöver läsas och uppdateras av många fristående komponenter på olika sidor (t.ex. inloggad användare/JWT, sparade favoriter eller aktiva filterinställningar som ska finnas kvar vid navigering).
