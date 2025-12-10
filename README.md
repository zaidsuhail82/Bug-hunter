# Bug Hunters — Web Game (Local Hot-seat)

This is a simple web implementation of the "Bug Hunters" paper game.

Features:
- 2–4 local players (hot-seat).
- Each player places a configurable number of bugs (B) and optimisation squares (O).
- On your turn you pick a target player and SCAN or DEBUG a clicked cell.
- SCAN returns YES if any bug exists in the 8 neighboring squares.
- DEBUG hits a bug exactly on the chosen cell (if present) and awards a point.
- Optimisation squares grant single-use bonuses (randomly Double DEBUG or Reveal Hint) when scanned or debugged.

How to run:
1. Open `index.html` in any modern browser.
2. Configure number of players and counts, then click **Start Game / Placement**.
3. For each player, place bugs and optimisation squares by clicking cells (cycle between B → O → empty).
4. After all placements finish the hot-seat gameplay begins.

Notes / limitations:
- This is a local-only version (no networking).
- Abilities are tracked but not fully integrated as action options (Double DEBUG use is not automated).
- The UI intentionally stays simple for clarity and to be a starting point; feel free to extend it.

Files:
- index.html
- style.css
- script.js
- README.md
