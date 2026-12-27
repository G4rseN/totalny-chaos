# TOTALNY CHAOS — multiplayer 3D

## Publikacja online (Render + GitHub)
1. Rozpakuj ZIP.
2. Utwórz repozytorium na GitHub i wgraj do niego CAŁĄ zawartość folderu (w tym `package.json`, `server.js`, `public/` i `render.yaml`).
3. Zaloguj się do Render i połącz konto GitHub.
4. Wybierz New → Blueprint, wskaż repozytorium z plikiem `render.yaml` i zatwierdź utworzenie usługi.
   Jeśli wolisz ręcznie: New → Web Service, wybierz repozytorium, Build Command `npm install`, Start Command `npm start`, plan Free.
5. Poczekaj na zakończenie deployu. Render pokaże adres w rodzaju `https://totalny-chaos.onrender.com`.
6. Otwórz adres. Utwórz pokój i wyślij znajomym TEN SAM adres strony. Znajomi wpisują kod pokoju, który poda im gospodarz.

## Ważne
- Nie otwieraj `public/index.html` dwuklikiem. Gra wymaga serwera.
- Free Render usypia usługę po 15 minutach bez ruchu; pierwsze wejście po uśpieniu może czekać około minuty.
- Pokój i gracze są przechowywani w pamięci serwera. Restart lub redeploy usunie aktywne pokoje.
- Prototyp jest przeznaczony do testów dla znajomych, nie jest jeszcze wersją produkcyjną.

## Test lokalny
Wymagany Node.js LTS:
```bash
npm install
npm start
```
Otwórz http://localhost:3000.
