import { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import './VideoBackground.css';

export default function VideoBackground({ src }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls = null;

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari / iOS Native HLS support
      video.src = src;
    } else if (Hls.isSupported()) {
      // Chrome / Firefox / Edge HLS support using hls.js
      hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true
      });
      hls.loadSource(src);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(err => {
          console.warn('Autoplay prevented. Video will play on first interaction.', err);
        });
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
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
        className="video-bg-el"
      />
    </div>
  );
}
