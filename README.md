<p align="center">
  <img src="assets/banner.svg" alt="Bug Hunters. A strategy game for two to four players. Hide bugs on a grid, then scan and debug to find your rivals' bugs." width="100%">
</p>

<p align="center"><b>Built by <a href="https://www.linkedin.com/in/zaidsuhail">Zaid Suhail</a></b>, Applied AI Engineer, London</p>

# Bug Hunters, a hot-seat browser game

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
3. For each player, place bugs and optimisation squares by clicking cells (cycle between B, O and empty).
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
