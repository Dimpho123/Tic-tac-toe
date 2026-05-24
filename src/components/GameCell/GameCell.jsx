import React, { useContext } from 'react';
import { CellStyle } from './GameCell.styled';
import { GameContext } from '../../context/GameContext';
import { ModalContext } from '../../context/ModalContext';
import  RoundOverModal  from '../Modal/RoundOverModal/RoundOverModal';
import { checkForWinner } from '../../utils/GameUtils';
import { ReactComponent as IconX} from "../../assets/svgs/icon-x.svg";
import { ReactComponent as XIconOutline} from "../../assets/svgs/icon-x-outlined.svg";
import { ReactComponent as IconO} from "../../assets/svgs/icon-o.svg";
import { ReactComponent as OIconOutline} from "../../assets/svgs/icon-o-outlined.svg";
import { checkForDraw } from '../../utils/GameUtils';
import { SoundEffectsContext } from '../../context/SoundEffectsContext';


function GameCell({ CellItem, index, isWinningCell }) {

    const { updateBoard, game, roundComplete } = useContext(GameContext);
    const { hoverSfx, clickSfx, winSfx, completedSfx } = useContext(SoundEffectsContext)
    const { handleModal } = useContext(ModalContext);



    const cellClickHandler = () => {
    clickSfx();
  const updatedBoard = updateBoard(index);
  const result = checkForWinner(updatedBoard);
  console.log(result);
  // winner
  if(result) {
    roundComplete(result);
    if(result !== "draw") {
winSfx();
    } 
    setTimeout(() => {
      handleModal(<RoundOverModal />);
    }, 2000);
    

    return;
  }

  // draw
  if (checkForDraw(updatedBoard)) {

    handleModal(<RoundOverModal />);

  }
};
    if(CellItem === "x") {
      return (
        <CellStyle isWinningCell={isWinningCell ?? false}>
      <IconX className="markedItem"/>
      </CellStyle>
    );
    } else if (CellItem === "o") {
      return (
     <CellStyle isWinningCell={isWinningCell ?? false}>
      <IconO className="markedItem"/>
      </CellStyle>
    );

    }
  return (
    <CellStyle onClick={cellClickHandler} onMouseEnter={() => hoverSfx()}>
      
      {game.turn === "x" ? (
      <XIconOutline className='outlineIcon'/> 
  ) : (
      <OIconOutline className='outlineIcon' />
    )}
      </CellStyle>
  );
}

export default GameCell;