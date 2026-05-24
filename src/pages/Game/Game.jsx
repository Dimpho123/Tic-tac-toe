import React, { useContext } from 'react';
import { Container } from '../../styles/General.styled';
import { GameBoardStyle } from './Game.styled';
import GameCell from '../../components/GameCell/GameCell';
import { GameContext } from '../../context/GameContext';
import Player from '../../components/Player/Player';


function Game() {
  const { game } = useContext(GameContext);
 // console.log(game);
  return (
    <Container>
      <Player 
      player={game.player1} 
      isPlayerActive={game.player1.choice === game.turn}/>
    <GameBoardStyle>
      {game.board.map((item, index) => (
          <GameCell key={index} CellItem={item} index={index} isWinningCell={game.winningCombo.includes(index)}/>
        ))
      }
      </GameBoardStyle>
      <Player 
      player={game.player2} 
      isPlayerActive={game.player2.choice === game.turn} />
      </Container>
  )
}

export default Game