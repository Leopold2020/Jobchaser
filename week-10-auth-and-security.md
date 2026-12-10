# Vecka 10 – Autentisering, säkerhet och JWT

## User stories
- Som användare vill jag kunna skapa ett konto (signup) och logga in (signin).
- Som inloggad användare vill jag bara kunna se och manipulera mina egna jobb.
- Som utvecklare vill jag skydda känsliga routes i API:et med autentisering.

## Teknikfokus
- Autentisering med JWT
- Lösenordshantering (hashning)
- Middleware i Express
- Grundläggande säkerhetstänk (tokens, skyddade routes)

## Uppgift
1. Skapa auth-endpoints:
   - `POST /auth/signup` – skapa en ny användare:
     - Hasha lösenordet innan det sparas i databasen.
   - `POST /auth/signin` – logga in användare:
     - Verifiera lösenord.
     - Generera och returnera en JWT.
2. Skapa middleware för auth:
   - Läser `Authorization`-header med bearer token.
   - Verifierar JWT.
   - Lägger användarinfo på `req.user` om token är giltig.
3. Skydda relevanta routes:
   - T.ex. `POST/PUT/DELETE /jobs` får bara användas av inloggade användare.
   - Knyt skapade jobb till `req.user.id`.
4. Koppla frontend-formulären från `/signup` och `/signin`:
   - Skicka data till backend-auth-endpoints.
   - Spara JWT i frontend (t.ex. `localStorage`).
   - Skicka token i `Authorization`-header vid skyddade anrop.

## Teori / reflektionsfrågor
- Vad är skillnaden mellan autentisering och auktorisering?
  - Autentisering (*authentication*) handlar om att bevisa *vem* användaren är (t.ex. via e-post + lösenord eller JWT). Auktorisering (*authorization*) handlar om att kontrollera *vad* den inloggade användaren har rätt att göra (t.ex. att man bara får uppdatera eller radera sina egna jobb).
- Vad är en JWT och vilka för- och nackdelar finns?
  - En JWT (JSON Web Token) är en digitalt signerad token i tre delar (`header.payload.signature`) som innehåller användarinfo/claims. **Fördelar:** Stateless (servern behöver inte lagra sessioner i databas/minne) och enkel att skicka mellan olika tjänster. **Nackdelar:** Svår att ogiltigförklara i förtid före utgångstid utan en extra blocklist, och payloaden är Base64-kodad (inte krypterad) så känslig data får inte läggas i den.
- Vilka risker finns kring hantering av tokens i frontend?
  - Om tokens sparas i `localStorage` kan de läsas av JavaScript vid en XSS-attack (Cross-Site Scripting). Sparas de i cookies utan rätt flaggor finns i stället risk för CSRF-attacker, så man bör alltid skydda mot XSS, använda HTTPS och gärna korta giltighetstider eller `HttpOnly`-cookies i produktion.
- Varför ska lösenord aldrig sparas i klartext?
  - Om databasen läcker skulle en angripare omedelbart få tillgång till alla användares riktiga lösenord (som ofta dessutom återanvänds på andra tjänster). Genom att hasha lösenord med en långsam, saltad algoritm som `bcrypt` går det inte att läsa ut ursprungslösenorden ur databasen.
