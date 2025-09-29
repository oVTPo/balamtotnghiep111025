import React, { useRef, useState } from "react";

import xin500k from '../assets/xin500k.mp3'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from '@fortawesome/free-solid-svg-icons'

const Sound = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={togglePlay}
        className=" text-sm sm:text-xl w-32 h-8 sm:w-64 sm:h-12 flex items-center justify-center rounded-full bg-yellow text-blue hover:bg-blue-600 transition"
      >
    {isPlaying ? (
        <span className="flex items-center">
        Đang play
        <span className="ml-1 animate-bounce-small">.</span>
        <span className="ml-1 animate-bounce-small" style={{ animationDelay: "0.1s" }}>.</span>
        <span className="ml-1 animate-bounce-small" style={{ animationDelay: "0.2s" }}>.</span>
        </span>
      ) : (
        <>
          <FontAwesomeIcon icon={faPlay} className="mr-1 sm:mr-2" />
          Play âm thanh
        </>
      )}
      </button>

      {/* Âm thanh */}
      <audio ref={audioRef} src={xin500k}/>
    </div>
  );
};

export default Sound;
