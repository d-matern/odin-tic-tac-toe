(() => {
  "use strict";

  const gameboardElement = document.getElementById("gameboard");
  const winnerElement = document.getElementById("winner");
  const resetButton = document.getElementById("resetBtn");

  if (!gameboardElement || !winnerElement || !resetButton) return;

  const Player = (name, marker) => ({ name, marker });

  const Gameboard = () => {
    const winningLines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    let cells = Array(9).fill("");

    const getCells = () => [...cells];

    const placeMark = (position, marker) => {
      if (!Number.isInteger(position) || cells[position] !== "") return false;

      cells[position] = marker;
      return true;
    };

    const hasWinner = (marker) =>
      winningLines.some((line) =>
        line.every((position) => cells[position] === marker),
      );

    const isFull = () => cells.every((cell) => cell !== "");

    const reset = () => {
      cells = Array(9).fill("");
    };

    return { getCells, placeMark, hasWinner, isFull, reset };
  };

  const board = Gameboard();
  const players = [Player("Player 1", "X"), Player("Player 2", "O")];

  let currentPlayerIndex = 0;
  let gameOver = false;

  const render = () => {
    const cells = board.getCells();

    cells.forEach((marker, position) => {
      const cell = gameboardElement.querySelector(
        `[data-position="${position}"]`,
      );
      cell.textContent = marker;
    });
  };

  const showResult = (message) => {
    winnerElement.textContent = message;
  };

  const playRound = (position) => {
    if (gameOver) return;

    const player = players[currentPlayerIndex];

    if (!board.placeMark(position, player.marker)) return;

    render();

    if (board.hasWinner(player.marker)) {
      gameOver = true;
      showResult(`Победил ${player.name}`);
      return;
    }

    if (board.isFull()) {
      gameOver = true;
      showResult("Ничья");
      return;
    }

    currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
  };

  const createBoard = () => {
    gameboardElement.replaceChildren();

    for (let position = 0; position < 9; position++) {
      const cell = document.createElement("div");
      cell.dataset.position = String(position);
      gameboardElement.append(cell);
    }
  };

  gameboardElement.addEventListener("click", (e) => {
    const cell = e.target.closest("[data-position]");

    if (!cell || !gameboardElement.contains(cell)) return;

    playRound(Number(cell.dataset.position));
  });

  resetButton.addEventListener("click", () => {
    board.reset();
    currentPlayerIndex = 0;
    gameOver = false;
    showResult("");
    render();
  });

  createBoard();
  render();
})();
