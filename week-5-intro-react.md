# Vecka 5 – React-grunder 

## User stories
- Som användare vill jag kunna se en lista av jobb.
- Som användare vill jag se tydlig information om varje jobb (titel, företag, ort, typ av tjänst etc.).

## Teknikfokus
- Intro till React
- JSX
- Komponenter
- Props
- Listor
- Events
- Local state

## Uppgift
1. Skapa ett nytt React-projekt för JobChaser.
2. Lägg till en statisk lista med jobb som JavaScript-array. Använd data.js och SVG-bilder under /assets 
3. Skapa komponenter:
   - `JobList` som tar emot en lista av jobb via props och renderar dem.
   - `JobCard` som visar information om ett jobb.
4. Rendera listan av jobb i UI:
   - Använd `map` för att skapa en lista med `JobCard`-komponenter.
   - Använd lämpliga HTML-element och enkel styling (CSS eller valfritt UI-bibliotek).
5. Implementera konditionell rendering:
   - Om listan är tom ska texten "Inga jobb" visas.
6. Lägg till minst ett enkelt event (t.ex. en knapp på varje jobb som loggar något i konsolen eller markerar jobbet som "intressant").

## Teori / reflektionsfrågor
Besvara kortfattat i denna fil eller i en separat `theory-week-5.md`:
- Hur och varför uppstod React?
  - React utvecklades av Facebook (Meta) runt 2011–2013 (skapat av Jordan Walke) för att hantera komplexa, interaktiva gränssnitt med mycket föränderlig data (t.ex. nyhetsflöden). Målet var att göra UI-uppdateringar förutsägbara och snabba genom deklarativa komponenter och en Virtual DOM.
- Vad är JSX?
  - JSX (JavaScript XML) är en syntaxutökning för JavaScript som låter oss skriva HTML-liknande markup direkt inne i JavaScript/TypeScript-kod, vilket sedan transpileras till vanliga `React.createElement`-anrop.
- Vad är en komponent i React?
  - En komponent är en fristående, återanvändbar byggsten i gränssnittet (vanligtvis en JavaScript/TypeScript-funktion) som tar emot data via `props` och returnerar JSX som beskriver vad som ska renderas.
- Vad är props och hur används de?
  - `props` (properties) är ett objekt med data och eventuella funktioner som skickas från en föräldrakomponent ner till en barnkomponent, ungefär som argument till en funktion. `props` är skrivskyddade (read-only) i barnkomponenten.
- Vad menas med "one-way data flow" i React?
  - Att data alltid flödar i en riktning: uppifrån och ner från föräldrakomponenter till barnkomponenter via `props`. Om ett barn behöver påverka data uppåt anropar det en callback-funktion som föräldern skickat ner.
- Hur kan man använda konditionell rendering i React?
  - Genom vanliga JavaScript-uttryck i JSX, till exempel `if`-satser före `return`, ternära operatorer (`condition ? <A /> : <B />`) eller logiska `&&` (`condition && <A />`), för att visa olika UI beroende på state eller props.
- Vad menas med en återanvändbar komponent?
  - En generell komponent som inte är hårdkodad för ett enda specifikt fall, utan styrs av sina `props` (t.ex. `JobCard` eller en `Button`) så att den kan användas på flera ställen med olika innehåll.
