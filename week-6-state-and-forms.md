# Vecka 6 – State, datahämtning och formulär

## User stories
- Som användare ska jag kunna filtrera jobb i listan baserat på en sökterm.
- Som användare vill jag kunna se när jobben laddas in.
- Som användare ska jag kunna lägga till ett jobb via ett formulär (lagras i local state).

## Teknikfokus
- `useState`
- `useEffect` för datahämtning
- Formulär
- Kontrollerade komponenter
- Enkel loading-state

## Uppgift
1. Lägg till ett sökfält ovanför jobblistan:
   - Använd `useState` för att lagra sökterm.
   - Filtrera jobblistan baserat på söktermen (t.ex. på jobbtitel eller företag).
2. Gör sökfältet till en kontrollerad komponent:
   - Värdet styrs av state, `onChange` uppdaterar state.
3. Flytta jobbdatan till en separat JSON-fil eller en utforska ett externt API.
4. Använd `useEffect` för att hämta jobben:
   - Visa en loader eller texten "Laddar jobb…" medan data hämtas.
   - Hantera ev. fel (t.ex. visa ett felmeddelande).
5. Skapa ett formulär för att lägga till ett nytt jobb:
   - Kontrollerade inputs (titel, företag, ort, typ).
   - Vid submit: lägg till jobbet i jobblistan (local state).
   - Töm formuläret efter lyckad submit.

## Teori / reflektionsfrågor
- Vad är state i React?
  - State är intern, föränderlig data som ägs av en komponent (t.ex. via `useState`). När state uppdateras renderar React automatiskt om komponenten så att gränssnittet speglar den nya datan.
- Vad är skillnaden mellan state och props?
  - `props` skickas in utifrån (från en föräldrakomponent) och får inte ändras av komponenten själv, medan `state` hanteras internt inne i komponenten och kan uppdateras över tid via sin setter-funktion.
- Vad menas med en kontrollerad komponent?
  - Ett formulärelement (t.ex. `<input>` eller `<select>`) vars värde styrs helt av React-state via `value={state}` och uppdateras via `onChange`, så att React alltid är "single source of truth".
- Vad är en callback handler i React-sammanhang?
  - En funktion (ofta skickad som prop, t.ex. `onAddJob` eller `onSearchChange`) som anropas när en händelse inträffar (t.ex. `onClick` eller `onSubmit`) för att meddela eller uppdatera föräldrakomponenten.
- Vad menas med "lifting state up"?
  - När flera komponenter behöver dela eller påverka samma state flyttar man statet upp till deras närmaste gemensamma föräldrakomponent och skickar ner värden och uppdateringsfunktioner via `props`.
- Vad är syftet med `useEffect`?
  - Att köra sidoeffekter i funktionskomponenter efter rendering, såsom att hämta data från ett API, sätta upp eventlyssnare, timers eller synkronisera med `localStorage`/DOM.
- Vad är syftet med dependency-arrayen i `useEffect`?
  - Den styr när effekten ska köras om: en tom array `[]` kör effekten en gång vid mount, värden i arrayen `[dep]` kör den när något av värdena ändras, och utelämnad array kör den efter varje rendering.
