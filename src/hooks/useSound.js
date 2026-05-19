import { useEffect, useState } from "react";

const useSound = (url, options = {}) => {

  const [sound, setSound] = useState(null);

  useEffect(() => {

    const audio = new Audio(url);

    audio.volume = options.volume || 1;

    setSound(audio);  //eslint-disable-line react-hooks/exhaustive-deps

    return () => {
      audio.pause();
    };

  }, [url, options.volume]);

  const playSound = () => {

    if (sound) {

      sound.currentTime = 0;

      sound.play().catch((err) => {
        console.log(err);
      });

      if (options.timeout) {

        setTimeout(() => {

          sound.pause();

          sound.currentTime = 0;

        }, options.timeout);
      }
    }
  };

  return playSound;
};

export default useSound;