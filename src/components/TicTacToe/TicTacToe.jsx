import React, { useState } from "react";
import "./TicTacToe.css";
import cross_icon from "../../Assets/cross.png";
import circle_icon from "../../Assets/circle.png";

const TicTacToe = () => {
  // Game state management
  const [boardData, setBoardData] = useState(Array(9).fill(""));
  const [moveCount, setMoveCount] = useState(0);
  const [isGameLocked, setIsGameLocked] = useState(false);
  const [winnerMessage, setWinnerMessage] = useState("");

  // All possible winning combinations on the board
  const winningCombinations = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal top-left to bottom-right
    [2, 4, 6], // diagonal top-right to bottom-left
  ];

  // Handle box click event
  const handleBoxClick = (event, boxIndex) => {
    // Don't allow clicks if game is over or box is already filled
    if (isGameLocked || boardData[boxIndex] !== "") {
      return;
    }

    // Create a copy of the current board state
    const updatedBoard = [...boardData];

    // Determine which player's turn it is (even = X, odd = O)
    const isPlayerX = moveCount % 2 === 0;

    if (isPlayerX) {
      updatedBoard[boxIndex] = "x";
      event.target.innerHTML = `<img src='${cross_icon}' alt='X' />`;
    } else {
      updatedBoard[boxIndex] = "o";
      event.target.innerHTML = `<img src='${circle_icon}' alt='O' />`;
    }

    // Update state
    setBoardData(updatedBoard);
    setMoveCount(moveCount + 1);
    
    // Check if this move resulted in a win
    checkForWinner(updatedBoard);
  };

  // Check if there's a winner after each move
  const checkForWinner = (currentBoard) => {
    for (let i = 0; i < winningCombinations.length; i++) {
      const [position1, position2, position3] = winningCombinations[i];
      
      // Check if all three positions have the same non-empty value
      if (
        currentBoard[position1] &&
        currentBoard[position1] === currentBoard[position2] &&
        currentBoard[position2] === currentBoard[position3]
      ) {
        // We have a winner!
        setIsGameLocked(true);
        
        const winningPlayer = currentBoard[position1] === "x" ? "X" : "O";
        setWinnerMessage(`${winningPlayer} Wins 🎉`);
        return;
      }
    }
  };

  // Reset the game to initial state
  const resetGame = () => {
    setBoardData(Array(9).fill(""));
    setMoveCount(0);
    setIsGameLocked(false);
    setWinnerMessage("");
    
    // Clear all box contents in the DOM
    const allBoxes = document.querySelectorAll(".boxes");
    allBoxes.forEach((box) => {
      box.innerHTML = "";
    });
  };

  // Render the game board
  const renderGameBoard = () => {
    const rows = [];
    
    for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
      const boxes = [];
      
      for (let colIndex = 0; colIndex < 3; colIndex++) {
        const boxIndex = rowIndex * 3 + colIndex;
        
        boxes.push(
          <div
            key={boxIndex}
            className="boxes"
            onClick={(e) => handleBoxClick(e, boxIndex)}
          ></div>
        );
      }
      
      rows.push(
        <div className="row" key={rowIndex}>
          {boxes}
        </div>
      );
    }
    
    return rows;
  };

  return (
    <div className="container">
      <h1 className="title">
        Tic Tac Toe Game in <span>React</span>
      </h1>

      {winnerMessage && <h2 className="winner">{winnerMessage}</h2>}

      <div className="board">
        {renderGameBoard()}
      </div>

      <button className="reset" onClick={resetGame}>
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;