<p align="center">
  <img src="assets/banner.svg" alt="Bug Hunters. A strategy game for two to four players. Hide bugs on a grid, then scan and debug to find your rivals' bugs." width="100%">
</p>

<p align="center"><b>Built by <a href="https://www.linkedin.com/in/zaidsuhail">Zaid Suhail</a></b>, Applied AI Engineer, London</p>

<p align="center">
  <a href="https://zaidsuhail82.github.io/Bug-hunter/"><img src="assets/play-button.svg" alt="Live game: play Bug Hunters" width="380"></a>
</p>

# Bug Hunters, a hot-seat browser game

Play it in your browser: **[zaidsuhail82.github.io/Bug-hunter](https://zaidsuhail82.github.io/Bug-hunter/)**. Nothing to install. Two to four people share one screen and pass it between turns.

## How to play

1. Choose the number of players, bugs and optimisation squares, then press **Start**.
2. Each player secretly places their bugs (B) and optimisation squares (O) on a 10 by 10 grid. A cover screen hides each board while the next player takes over.
3. On your turn, pick a rival, choose **SCAN** or **DEBUG**, click a cell on their board and press the button.
   - **SCAN** says YES if any of their bugs is in the 8 cells around it.
   - **DEBUG** fixes a bug on exactly that cell and scores a point.
   - Hitting an optimisation square gives a bonus: an extra DEBUG, or a hint about which row hides a bug.
4. When only one player still has bugs left, the player with the most points wins.

## Files

- `index.html`: the page
- `style.css`: the look
- `script.js`: the game rules and turns
