"use client";

import { useRef, useState } from "react";

export function BrandFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  async function play() {
    const video = videoRef.current;
    if (!video) return;
    setFailed(false);
    video.src = "/videos/ashtanga-brand-film-web.mp4";
    video.controls = true;
    setStarted(true);
    try {
      await video.play();
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="relative aspect-[9/16] w-full">
      <video
        ref={videoRef}
        poster="/videos/ashtanga-brand-film-poster.webp"
        preload="none"
        playsInline
        width={1080}
        height={1920}
        aria-label="아쉬탕가 요가 스튜디오 브랜드 필름"
        className="h-full w-full object-contain"
        onError={() => setFailed(true)}
      />
      {(!started || failed) && (
        <button
          type="button"
          onClick={play}
          aria-label={failed ? "브랜드 필름 다시 재생" : "브랜드 필름 재생"}
          className="absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-4 focus-visible:outline-gold"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-background/90 text-gold">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
              <path d="M9 5v18l15-9z" />
            </svg>
          </span>
          {failed && <span role="status" className="absolute bottom-5 bg-background px-3 py-2 text-sm text-text">영상을 재생하지 못했습니다. 다시 시도해 주세요.</span>}
        </button>
      )}
    </div>
  );
}
