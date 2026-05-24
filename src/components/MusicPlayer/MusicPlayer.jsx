import React, { useEffect, useState, useRef, useContext } from 'react';
import { MusicPlayerWrapper } from './MusicPlayer.styled';
import {playlist}  from '../../utils/Music.Utils/playlist';
import { randomizeIndex } from '../../utils/Music.Utils';
import { PlayIcon, PauseIcon, NextIcon } from './MusicPlayer.styled';
import { SoundEffectsContext } from '../../context/SoundEffectsContext';
import { click } from '@testing-library/user-event/dist/click';

function MusicPlayer() {
const {hoverSfx, clickSfx } = useContext(SoundEffectsContext);
  const [isPlaying, setIsPlaying] = useState(false);
const [currentSong, setCurrentSong] = useState(randomizeIndex(playlist));
const [playPromise, setPlayPromise] = useState(null);
  const playerRef = useRef(null);

  useEffect(() => {

    if (isPlaying) {
const promise = playerRef.current?.play();
setPlayPromise(promise);
      if(playerRef.current?.volume)
        playerRef.current.volume = 0.1;
       

      return;
    }

    playerRef.current?.pause();

  }, [isPlaying, currentSong]);

  const shuffleHandler = async () => {
    clickSfx();
    setIsPlaying(false);
    await playPromise.then(() => {
        playerRef.current.pause();
        })
    setCurrentSong(randomizeIndex(playlist));
    setIsPlaying(true);
  };

  return (

    <MusicPlayerWrapper>
      { isPlaying ? (
        <PauseIcon onClick={() => {setIsPlaying(false);
       clickSfx();
      }} 
      onMouseEnter={() => hoverSfx()}
       />
        ) : (
       <PlayIcon onClick={() => {setIsPlaying(true);
      clickSfx();
       }} onMouseEnter={() => hoverSfx()}/>
          )}

      <NextIcon onClick={shuffleHandler} onMouseEnter={() => hoverSfx()}/>

      <audio ref={playerRef} src={playlist[currentSong]} onEnded={shuffleHandler}
      />
      


    </MusicPlayerWrapper>
  );
}

export default MusicPlayer;