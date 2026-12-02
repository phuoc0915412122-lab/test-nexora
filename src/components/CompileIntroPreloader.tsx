import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface CompileIntroPreloaderProps {
  onComplete?: () => void;
  forceShow?: boolean;
}

function isMainHomeRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  const rawPath = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const isRootPath = rawPath === '' || rawPath === '/index.html';
  return isRootPath && (rawHash === '' || rawHash === 'home');
}

function isReducedMotionPreferred(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Showreel Video Intro Preloader
 * - Plays /nexora-showreel.mp4 fullscreen on EVERY reload, ONLY on the main/home route
 *   (or whenever explicitly replayed via forceShow=true).
 * - Deep routes (e.g. #/to-hop, #/truong, #/truong/BKA) and prefers-reduced-motion skip automatically.
 */
export const CompileIntroPreloader: React.FC<CompileIntroPreloaderProps> = ({
  onComplete,
  forceShow = false
}) => {
  const [isHidden, setIsHidden] = useState<boolean>(() => !(forceShow || (isMainHomeRoute() && !isReducedMotionPreferred())));
  const [isLifting, setIsLifting] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const liftedRef = useRef<boolean>(false);
  const liftTimerRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const applyPlaybackSpeed = useCallback((vid: HTMLVideoElement | null) => {
    if (!vid) return;
    try {
      vid.defaultPlaybackRate = 2.0;
      vid.playbackRate = 2.0;
    } catch {}
  }, []);

  const triggerLift = useCallback(() => {
    if (liftedRef.current) return;
    liftedRef.current = true;
    const vid = videoRef.current;
    if (vid) {
      try {
        vid.pause();
      } catch {}
    }
    setIsLifting(true);
    if (liftTimerRef.current) window.clearTimeout(liftTimerRef.current);
    liftTimerRef.current = window.setTimeout(() => {
      setIsHidden(true);
      onCompleteRef.current?.();
    }, 340);
  }, []);

  // Re-open if forceShow toggles to true
  useEffect(() => {
    if (forceShow) {
      liftedRef.current = false;
      setIsLifting(false);
      setProgress(0);
      setIsHidden(false);
    }
  }, [forceShow]);

  // If mounted on a deep route without forceShow, notify completion immediately
  useEffect(() => {
    if (isHidden) {
      onCompleteRef.current?.();
    }
  }, []);

  // Drive playback, keyboard skip, and safety fallback while visible
  useEffect(() => {
    if (isHidden) return;

    liftedRef.current = false;
    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.muted = isMuted;
      applyPlaybackSpeed(vid);
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ensure muted retry if unmuted playback was blocked
          vid.muted = true;
          setIsMuted(true);
          applyPlaybackSpeed(vid);
          vid.play().catch(() => {});
        });
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        triggerLift();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Safety fallback at 2x speed: if video stalls after 1.8s or exceeds 9s, lift cleanly
    const stallTimer = window.setTimeout(() => {
      const current = videoRef.current;
      if (current && current.currentTime < 0.05 && current.readyState < 2) {
        triggerLift();
      }
    }, 1800);

    const maxDurationTimer = window.setTimeout(() => {
      triggerLift();
    }, 9000);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(stallTimer);
      window.clearTimeout(maxDurationTimer);
    };
  }, [isHidden, triggerLift, applyPlaybackSpeed]);

  useEffect(() => {
    return () => {
      if (liftTimerRef.current) window.clearTimeout(liftTimerRef.current);
    };
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  if (isHidden) return null;

  return (
    <div
      data-showreel-intro="true"
      className={`fixed inset-0 z-[99999999] bg-[#07080B] overflow-hidden flex items-center justify-center transition-[clip-path] duration-300 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        isLifting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      style={{
        clipPath: isLifting ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)',
        willChange: 'clip-path'
      }}
      role="dialog"
      aria-label="NEXORA Showreel Intro"
    >
      <video
        ref={videoRef}
        src="/nexora-showreel.mp4"
        autoPlay
        muted={isMuted}
        playsInline
        preload="auto"
        onLoadedMetadata={(e) => applyPlaybackSpeed(e.currentTarget)}
        onCanPlay={(e) => applyPlaybackSpeed(e.currentTarget)}
        onPlay={(e) => applyPlaybackSpeed(e.currentTarget)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration && Number.isFinite(v.duration)) {
            setProgress(Math.min(100, Math.max(0, (v.currentTime / v.duration) * 100)));
          }
        }}
        onEnded={triggerLift}
        onError={triggerLift}
        className="w-full h-full object-contain bg-[#07080B]"
      />

      {/* Minimal Bottom-Right Controls */}
      <div className="fixed bottom-5 right-6 z-20 flex items-center gap-2 font-mono text-xs">
        <button
          type="button"
          onClick={toggleMute}
          className="min-h-[40px] px-3.5 py-2 rounded-full bg-[#07080B]/85 hover:bg-[#141720] border border-white/25 text-[#F3F4F6] flex items-center gap-1.5 backdrop-blur-sm transition-colors cursor-pointer"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-[#60A5FA]" />
              <span>Bật âm thanh</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-[#60A5FA]" />
              <span>Tắt âm thanh</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={triggerLift}
          className="min-h-[40px] px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white font-bold tracking-wide transition-colors cursor-pointer"
        >
          Bỏ qua →
        </button>
      </div>

      {/* Subtle 2px Accent Progress Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-[2px] bg-white/10 z-20 pointer-events-none">
        <div
          className="h-full bg-[#3B82F6] transition-[width] duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
