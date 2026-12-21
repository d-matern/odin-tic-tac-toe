const winnerHtml = document.getElementById("winner");
const resetBtn = document.getElementById("resetBtn");

function Gameboard(htmlContainerId) {
  this.cells = [];

  let currentMarker = "X";
  let currentStep = 0;

  const cellsCount = 9;
  const gameboardHtml = document.getElementById(htmlContainerId);

  const playerWinner = (marker) => {
    const board = this.cells;

    const horizontalLine1 =
      board[0].textContent === marker &&
      board[1].textContent === marker &&
      board[2].textContent === marker;
    const horizontalLine2 =
      board[3].textContent === marker &&
      board[4].textContent === marker &&
      board[5].textContent === marker;
    const horizontalLine3 =
      board[6].textContent === marker &&
      board[7].textContent === marker &&
      board[8].textContent === marker;

    const verticalLine1 =
      board[0].textContent === marker &&
      board[3].textContent === marker &&
      board[6].textContent === marker;
    const verticalLine2 =
      board[1].textContent === marker &&
      board[4].textContent === marker &&
      board[7].textContent === marker;
    const verticalLine3 =
      board[2].textContent === marker &&
      board[5].textContent === marker &&
      board[8].textContent === marker;

    const diagonalLine1 =
      board[0].textContent === marker &&
      board[4].textContent === marker &&
      board[8].textContent === marker;
    const diagonalLine2 =
      board[2].textContent === marker &&
      board[4].textContent === marker &&
      board[6].textContent === marker;

    if (
      horizontalLine1 ||
      horizontalLine2 ||
      horizontalLine3 ||
      verticalLine1 ||
      verticalLine2 ||
      verticalLine3 ||
      diagonalLine1 ||
      diagonalLine2
    )
      return true;

    return false;
  };

  this.init = () => {
    if (gameboardHtml) {
      const player1 = new Player("Player 1", "X");
      const player2 = new Player("Player 2", "O");

      for (let i = 0; i < cellsCount; i++) {
        const cellDiv = document.createElement("div");
        cellDiv.dataset.position = `${i}`;
        this.cells.push(cellDiv);
      }

      gameboardHtml.append(...this.cells);

      gameboardHtml.addEventListener("click", (e) => {
        const position = e.target.dataset.position;

        if (position === undefined) return;

        if (!this.cells[position].textContent) {
          this.cells[position].textContent = currentMarker;
          currentStep++;

          const isWinnerPlayer1 = playerWinner(player1.marker);
          const isWinnerPlayer2 = playerWinner(player2.marker);

          if (isWinnerPlayer1) {
            gameboardHtml.style.pointerEvents = "none";
            winnerHtml.textContent = `Победил ${player1.name}`;
            player1.giveWin();
            return;
          }

          if (isWinnerPlayer2) {
            gameboardHtml.style.pointerEvents = "none";
            winnerHtml.textContent = `Победил ${player2.name}`;
            player2.giveWin();
            return;
          }

          if (currentStep === cellsCount) {
            gameboardHtml.style.pointerEvents = "none";
            winnerHtml.textContent = "Ничья";
            return;
          }

          currentMarker = currentMarker === "X" ? "O" : "X";
        }
      });

      resetBtn.addEventListener("click", (e) => {
        gameboardHtml.style.pointerEvents = "auto";
        this.cells.forEach((cell) => {
          cell.textContent = "";
        });
        winnerHtml.textContent = "";
        currentMarker = "X";
        currentStep = 0;
      });
    }
  };
}

function Player(name, marker) {
  this.name = name;
  this.marker = marker;

  let win = 0;

  this.getWin = () => win;
  this.giveWin = () => {
    win++;
  };
}

const gameboard = new Gameboard("gameboard");

gameboard.init();
