const checkForSequence = (option1, option2, option3) => {
    if(option1 === null || option2 ===null || option3 === null ) {
        return false;
    }

  return (
    option1 === option2 &&
    option2 === option3 &&
    (option1 === "x" || option1 === "o")
  );
};

export const checkForDraw = (board) => {

  return board.every(
    (cell) => cell === "x" || cell === "o"
  );
};
export const checkForWinner = (board) => {

  // Rows
  for (let i = 0; i < 9; i += 3) {

    if (checkForSequence(board[i], board[i + 1], board[i + 2])) {

      console.log("Row winner");

      return [i, i + 1, i + 2];
    }
  }

  // Columns
  for (let i = 0; i < 3; i += 1) {

    if (checkForSequence(board[i], board[i + 3], board[i + 6])) {

      console.log("Column winner");

      return [i, i + 3, i + 6];;
    }
  }

  // Diagonal 1
  if  (checkForSequence(board[0], board[4], board[8])) {
     console.log("Diagonal winner");
     return [0, 4, 8];;
  }

  // Diagonal 2
 if  (checkForSequence(board[2], board[4], board[6])) {
     console.log("Diagonal winner");
     return [2, 4, 6];;
  }
  //if (checkForSequence(board[2], board[4], board[6])) {
 //return true;
  //}

 
  //Check if the game has drawing
  console.log(board);
if(!board.includes(null)) {
    return "draw"
}

   return false;
};