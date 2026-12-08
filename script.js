// Bug Hunters: local hot-seat game for 2 to 4 players on 10 x 10 grids.
(() => {
  const SIZE = 10;
  const $ = (id) => document.getElementById(id);
  const show = (id) => ["setup", "placement", "game", "end"].forEach((s) => $(s).classList.toggle("hidden", s !== id));

  let players = [];
  let cfg = { bugs: 5, opts: 3 };
  let placing = 0;
  let current = 0;
  let selected = null;
  let actionsLeft = 0;

  const emptyGrid = () => Array.from({ length: SIZE * SIZE }, () => "");
  const name = (i) => `Player ${i + 1}`;
  const log = (msg) => {
    const p = document.createElement("div");
    p.textContent = msg;
    $("log").prepend(p);
  };

  // A full-screen card between turns, so the next player does not see the last player's board.
  function handover(text, then) {
    const cover = document.createElement("div");
    cover.className = "cover";
    cover.innerHTML = `<div class="cover-card"><p>${text}</p><button>Ready</button></div>`;
    cover.querySelector("button").onclick = () => { cover.remove(); then(); };
    document.body.appendChild(cover);
  }

  // Setup ------------------------------------------------------------------------------------------
  $("startBtn").onclick = () => {
    const n = Number($("playerCount").value);
    cfg = { bugs: Math.max(1, Math.min(10, Number($("bugsPerPlayer").value) || 5)), opts: Math.max(0, Math.min(6, Number($("optPerPlayer").value) || 0)) };
    players = Array.from({ length: n }, () => ({ board: emptyGrid(), marks: emptyGrid(), score: 0, found: 0, double: 0 }));
    placing = 0;
    handover(`${name(0)}, place your bugs. Everyone else, look away.`, startPlacement);
  };

  // Placement --------------------------------------------------------------------------------------
  function startPlacement() {
    show("placement");
    $("placingPlayerName").textContent = name(placing);
    drawPlacement();
  }

  function counts(board) {
    return { b: board.filter((c) => c === "B").length, o: board.filter((c) => c === "O").length };
  }

  function drawPlacement() {
    const p = players[placing];
    const grid = $("placementGrid");
    grid.innerHTML = "";
    p.board.forEach((v, i) => {
      const cell = document.createElement("div");
      cell.className = "cell" + (v === "B" ? " bug" : v === "O" ? " opt" : "");
      cell.textContent = v;
      cell.onclick = () => {
        const c = counts(p.board);
        if (v === "") p.board[i] = c.b < cfg.bugs ? "B" : c.o < cfg.opts ? "O" : "";
        else if (v === "B") p.board[i] = c.o < cfg.opts ? "O" : "";
        else p.board[i] = "";
        drawPlacement();
      };
      grid.appendChild(cell);
    });
    const c = counts(p.board);
    $("placementStatus").textContent = `Bugs ${c.b} of ${cfg.bugs}. Optimisation squares ${c.o} of ${cfg.opts}.`;
    $("finishPlacement").disabled = c.b !== cfg.bugs;
  }

  $("clearPlacement").onclick = () => { players[placing].board = emptyGrid(); drawPlacement(); };
  $("finishPlacement").onclick = () => {
    placing += 1;
    if (placing < players.length) handover(`${name(placing)}, place your bugs. Everyone else, look away.`, startPlacement);
    else { current = 0; handover(`${name(0)} goes first.`, startTurn); }
  };

  // Game -------------------------------------------------------------------------------------------
  const alive = () => players.map((p, i) => i).filter((i) => players[i].found < cfg.bugs);

  function startTurn() {
    show("game");
    actionsLeft = 1;
    selected = null;
    $("currentPlayerName").textContent = name(current);
    const sel = $("targetPlayer");
    const keep = Number(sel.value);
    sel.innerHTML = "";
    players.forEach((p, i) => {
      if (i !== current && p.found < cfg.bugs) sel.add(new Option(name(i), i));
    });
    if ([...sel.options].some((o) => Number(o.value) === keep)) sel.value = keep;
    draw();
  }

  function draw() {
    const me = players[current];
    const target = players[Number($("targetPlayer").value)];
    const mine = $("myBoard");
    mine.innerHTML = "";
    me.board.forEach((v, i) => {
      const cell = document.createElement("div");
      const hit = me.marks[i] === "X";
      cell.className = "cell" + (v === "B" ? (hit ? " hit" : " bug") : v === "O" ? " opt" : "");
      cell.textContent = v;
      mine.appendChild(cell);
    });
    const board = $("targetBoard");
    board.innerHTML = "";
    target.marks.forEach((m, i) => {
      const cell = document.createElement("div");
      cell.className = "cell" + (m === "X" ? " hit" : m === "-" ? " markX" : m === "o" ? " opt" : "") + (selected === i ? " selected" : "");
      cell.textContent = { X: "B", "-": "·", Y: "Y", N: "N", o: "O" }[m] || "";
      cell.onclick = () => { selected = i; draw(); };
      board.appendChild(cell);
    });
    $("scoresBox").innerHTML = players.map((p, i) =>
      `<div${i === current ? ' class="me"' : ""}>${name(i)}: <b>${p.score}</b> points, ${cfg.bugs - p.found} bugs left` +
      (p.double ? ", 1 extra debug" : "") + "</div>").join("");
    $("performAction").disabled = actionsLeft <= 0 || selected === null;
    $("performAction").textContent = selected === null ? "Pick a cell on the target board" : `${$("actionSelect").value.toUpperCase()} ${String.fromCharCode(65 + (selected % SIZE))}${Math.floor(selected / SIZE) + 1}`;
  }

  $("targetPlayer").onchange = () => { selected = null; draw(); };
  $("actionSelect").onchange = draw;

  function bonus(scorer, tIndex) {
    const t = players[tIndex];
    if (Math.random() < 0.5) {
      scorer.double += 1;
      log(`${name(current)} found an optimisation square: an extra DEBUG this turn or later.`);
    } else {
      const left = t.board.map((v, i) => i).filter((i) => t.board[i] === "B" && t.marks[i] !== "X");
      if (left.length) {
        const i = left[Math.floor(Math.random() * left.length)];
        log(`${name(current)} found an optimisation square. Hint: ${name(tIndex)} has a bug in row ${Math.floor(i / SIZE) + 1}.`);
      }
    }
  }

  $("performAction").onclick = () => {
    if (selected === null || actionsLeft <= 0) return;
    const tIndex = Number($("targetPlayer").value);
    const t = players[tIndex];
    const me = players[current];
    const i = selected;
    const label = `${String.fromCharCode(65 + (i % SIZE))}${Math.floor(i / SIZE) + 1}`;
    const action = $("actionSelect").value;
    if (action === "scan") {
      const r = Math.floor(i / SIZE), c = i % SIZE;
      let near = false;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const rr = r + dr, cc = c + dc;
        if (rr < 0 || cc < 0 || rr >= SIZE || cc >= SIZE) continue;
        const j = rr * SIZE + cc;
        if (t.board[j] === "B" && t.marks[j] !== "X") near = true;
      }
      log(`${name(current)} scanned ${label} on ${name(tIndex)}'s board: ${near ? "YES, a bug is next to it" : "NO bugs next to it"}.`);
      if (t.board[i] === "O" && t.marks[i] !== "o") { t.marks[i] = "o"; bonus(me, tIndex); }
      else if (t.marks[i] !== "X") t.marks[i] = near ? "Y" : "N";
      actionsLeft -= 1;
    } else {
      if (t.board[i] === "B" && t.marks[i] !== "X") {
        t.marks[i] = "X"; t.found += 1; me.score += 1;
        log(`${name(current)} debugged ${label} on ${name(tIndex)}'s board: bug found, 1 point.`);
      } else if (t.board[i] === "O" && t.marks[i] !== "o") {
        t.marks[i] = "o"; bonus(me, tIndex);
      } else if (t.marks[i] !== "X") {
        t.marks[i] = "-";
        log(`${name(current)} debugged ${label} on ${name(tIndex)}'s board: nothing there.`);
      }
      actionsLeft -= 1;
      if (actionsLeft === 0 && me.double > 0) { me.double -= 1; actionsLeft = 1; log(`${name(current)} uses an extra DEBUG.`); }
    }
    selected = null;
    if (alive().length <= 1) return finish();
    if (t.found >= cfg.bugs) { log(`All of ${name(tIndex)}'s bugs are fixed.`); startTurn(); return; }
    draw();
  };

  $("endTurn").onclick = () => {
    const order = alive();
    if (order.length <= 1) return finish();
    let next = current;
    do { next = (next + 1) % players.length; } while (players[next].found >= cfg.bugs);
    current = next;
    handover(`Pass to ${name(current)}.`, startTurn);
  };

  function finish() {
    show("end");
    const ranked = players.map((p, i) => ({ i, score: p.score })).sort((a, b) => b.score - a.score);
    $("finalScores").innerHTML = ranked.map((r, k) => `<p>${k === 0 ? "<b>Winner:</b> " : ""}${name(r.i)}, ${r.score} points</p>`).join("");
  }

  $("restart").onclick = () => { $("log").innerHTML = ""; show("setup"); };
})();
