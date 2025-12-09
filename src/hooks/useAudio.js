import { useCallback } from 'react';

const sounds = {
  startup: 'https://www.myinstants.com/media/sounds/windows-95-startup.mp3',
  click: 'https://www.myinstants.com/media/sounds/mouse-click.mp3',
  error: 'https://www.myinstants.com/media/sounds/windows-error.mp3',
  chord: 'https://www.myinstants.com/media/sounds/windows-95-chord.mp3'
};

export const useAudio = () => {
  const play = useCallback((name) => {
    const audio = new Audio(sounds[name]);
    audio.volume = 0.5;
    audio.play().catch(e => console.log("Audio blocked", e));
  }, []);

  return { play };
};