import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import './VideoBackground.css';

export default function VideoBackground({ src }) {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    function tryPlay() {
      video.play().then(() => setPlaying(true)).catch(() => {});
    }

    function initHls() {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        // Safari native HLS
        video.src = src;
        video.addEventListener('loadedmetadata', tryPlay, { once: true });
      } else if (Hls.isSupported()) {
        const hls = new Hls({
          maxMaxBufferLength: 15,
          enableWorker: true,
          lowLatencyMode: false,
        });
        hlsRef.current = hls;

        hls.loadSource(src);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          tryPlay();
        });

        // Fallback: try play once media is attached
        hls.on(Hls.Events.MEDIA_ATTACHED, () => {
          if (video.readyState >= 2) tryPlay();
        });

        hls.on(Hls.Events.ERROR, (_e, data) => {
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                hls.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                hls.recoverMediaError();
                break;
              default:
                hls.destroy();
                break;
            }
          }
        });
      }
    }

    initHls();

    // Desktop browsers sometimes block autoplay — unlock on first touch/click
    function unlockOnInteraction() {
      tryPlay();
      document.removeEventListener('click', unlockOnInteraction);
      document.removeEventListener('touchstart', unlockOnInteraction);
      document.removeEventListener('keydown', unlockOnInteraction);
      document.removeEventListener('scroll', unlockOnInteraction);
    }

    document.addEventListener('click', unlockOnInteraction);
    document.addEventListener('touchstart', unlockOnInteraction);
    document.addEventListener('keydown', unlockOnInteraction);
    document.addEventListener('scroll', unlockOnInteraction);

    return () => {
      document.removeEventListener('click', unlockOnInteraction);
      document.removeEventListener('touchstart', unlockOnInteraction);
      document.removeEventListener('keydown', unlockOnInteraction);
      document.removeEventListener('scroll', unlockOnInteraction);
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [src]);

  return (
    <div className="video-bg-container">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        className={`video-bg-el${playing ? ' video-bg-visible' : ''}`}
      />
    </div>
  );
}
