import React, { useEffect, useState, useRef } from 'react';
import { MusicPlayerWrapper } from './MusicPlayer.styled';
import {playlist}  from '../../utils/Music.Utils/playlist';
import { randomizeIndex } from '../../utils/Music.Utils';
import { PlayIcon, PauseIcon, NextIcon } from './MusicPlayer.styled';

function MusicPlayer() {

  const [isPlaying, setIsPlaying] = useState(false);
const [currentSong, setCurrentSong] = useState(randomizeIndex(playlist));
const [playPromise, setPlayPromise] = useState(null);
  const playerRef = useRef(null);

  useEffect(() => {

    if (isPlaying) {
const promise = playerRef.current?.play();
setPlayPromise(promise);
      
       

      return;
    }

    playerRef.current?.pause();

  }, [isPlaying, currentSong]);

  const shuffleHandler = async () => {
    await playPromise.then(() => {
        playerRef.current.pause()
        setIsPlaying(false);
    })
    setCurrentSong(randomizeIndex(playlist));
    setIsPlaying(true);
  };

  return (

    <MusicPlayerWrapper>
      { isPlaying ? (
        <PauseIcon onClick={() => setIsPlaying(false)} />
        ) : (
       <PlayIcon onClick={() => setIsPlaying(true)}/>
          )}

      <NextIcon onClick={shuffleHandler} />

      <audio ref={playerRef} src={playlist[currentSong]} onEnded={shuffleHandler}
      />
      


    </MusicPlayerWrapper>
  );
}

export default MusicPlayer;