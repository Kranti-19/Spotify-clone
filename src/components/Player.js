import { useRef, useEffect, useState } from "react";


function Player({ songs, currentIndex, setCurrentIndex }) {
  const audioRef = useRef();
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  // 🎯 STATE
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);

  const currentSong = songs?.[currentIndex];

  // 🎯 FORMAT TIME
  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  // 💾 SAVE CURRENT SONG INDEX
  useEffect(() => {
    localStorage.setItem("songIndex", currentIndex);
  }, [currentIndex]);

  // 🔁 LOAD SAVED SONG INDEX
  useEffect(() => {
    const savedIndex = localStorage.getItem("songIndex");
    if (savedIndex !== null) {
      setCurrentIndex(Number(savedIndex));
    }
  }, []);

  // 🎧 AUTO PLAY WHEN SONG CHANGES
  useEffect(() => {
  if (audioRef.current && currentSong) {
    const setupAudio = async () => {
      try {
        let startTime = 0;

        // ✅ Only restore time on first load
        if (isFirstLoad) {
          const savedTime = localStorage.getItem(`time_${currentIndex}`);
          startTime = savedTime ? Number(savedTime) : 0;
        }

        audioRef.current.currentTime = startTime;
        audioRef.current.volume = volume;

        // ❌ No autoplay on first load
        if (!isFirstLoad) {
          await audioRef.current.play();
        }

      } catch (error) {
        console.log("Play interrupted:", error);
      }
    };

    setupAudio();
  }

  setIsFirstLoad(false);

}, [currentIndex, currentSong]);

  // ⏱ UPDATE TIME
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration);
    }
  };

  // ⏭ NEXT SONG
  const nextSong = () => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * songs.length);
      setCurrentIndex(randomIndex);
    } else {
      setCurrentIndex((prev) => (prev + 1) % songs.length);
    }
  };

  // ⏮ PREVIOUS SONG
  const prevSong = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
  };

  // 🔁 SONG END
  const handleEnded = () => {
    if (isRepeat) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    } else {
      nextSong();
    }
  };

  // 🎚 SEEK BAR
  const handleSeek = (e) => {
    audioRef.current.currentTime = e.target.value;
  };

  // 🔊 VOLUME CONTROL
  const handleVolume = (e) => {
    const value = e.target.value;
    setVolume(value);
    audioRef.current.volume = value;
  };

  // ⌨️ KEYBOARD CONTROL (SPACE PLAY/PAUSE)
  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        if (!audioRef.current) return;

        audioRef.current.paused
          ? audioRef.current.play()
          : audioRef.current.pause();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // 🚫 SAFETY CHECK
  if (!currentSong) return null;

  return (
    <div className="player">

      {/* LEFT */}
      <div className="player-left">
        <img src={currentSong.image} alt="" />
        <div>
          <p>{currentSong.title}</p>
          <span>{currentSong.desc}</span>
        </div>
      </div>

      {/* CENTER */}
      <div className="player-center">
        <div className="controls">

          {/* Shuffle */}
          <button
            onClick={() => setIsShuffle(!isShuffle)}
            style={{ background: isShuffle ? "#1db954" : "" }}
          >
            🔀
          </button>

          {/* Prev */}
          <button onClick={prevSong}>⏮</button>

          {/* Play */}
          <button onClick={() => audioRef.current.play()}>▶</button>

          {/* Pause */}
          <button onClick={() => audioRef.current.pause()}>⏸</button>

          {/* Next */}
          <button onClick={nextSong}>⏭</button>

          {/* Repeat */}
          <button
            onClick={() => setIsRepeat(!isRepeat)}
            style={{ background: isRepeat ? "#1db954" : "" }}
          >
            🔁
          </button>
        </div>

        {/* Progress Bar */}
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
        />

        {/* Time */}
        <div className="time">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>

      {/* RIGHT (VOLUME) */}
      <div className="player-right">
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolume}
        />
      </div>

      {/* AUDIO */}
      <audio
        ref={audioRef}
        src={currentSong.audio}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onLoadedMetadata={() =>
          setDuration(audioRef.current.duration)
        }
      />
    </div>
  );
}

export default Player;