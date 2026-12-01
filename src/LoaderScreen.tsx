import { useEffect, useRef, useState } from 'react';
import './LoaderScreen.css';

const logoPath = '/brand/albahloul/';

export default function LoaderScreen({ ready, onComplete }: { ready: boolean; onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [fallbackLogo, setFallbackLogo] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const readyRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    readyRef.current = ready && logoLoaded;
    onCompleteRef.current = onComplete;
  }, [ready, logoLoaded, onComplete]);

  useEffect(() => {
    const start = performance.now();
    const previousOverflow = document.body.style.overflow;
    let pageLoaded = document.readyState === 'complete';
    let value = 0;
    let finishTimer = 0;
    let removeTimer = 0;
    document.body.style.overflow = 'hidden';
    const markLoaded = () => { pageLoaded = true; };
    window.addEventListener('load', markLoaded);

    const timer = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const loaded = (elapsed >= 3_000 && pageLoaded && readyRef.current) || elapsed >= 12_000;
      const cap = loaded ? 100 : 90;
      const step = loaded ? 6 : Math.max(0.4, (90 - value) * 0.04);
      value = Math.min(cap, value + step);
      setProgress(value);
      if (value < 100) return;
      window.clearInterval(timer);
      finishTimer = window.setTimeout(() => {
        setLeaving(true);
        document.body.style.overflow = previousOverflow;
        removeTimer = window.setTimeout(() => onCompleteRef.current(), 1_000);
      }, 350);
    }, 40);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(removeTimer);
      window.removeEventListener('load', markLoaded);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div id="albahloul-loader" className={leaving ? 'done' : undefined} role="status" aria-live="polite" aria-label="Loading">
      <div className="stage" aria-hidden="true">
        <div className="halo" />
        <div className="ring" />
        <div className="logo-wrap">
          <img
            src={`${logoPath}${fallbackLogo ? 'logo-fallback.png' : 'logo-1024.webp'}`}
            srcSet={fallbackLogo ? undefined : `${logoPath}logo-512.webp 512w, ${logoPath}logo-1024.webp 1024w`}
            sizes="min(78vmin, 520px)"
            width={1024}
            height={1024}
            decoding="async"
            fetchPriority="high"
            alt="Restaurant ALBAhLOUL – Spezialitäten aus aller Welt"
            onLoad={() => setLogoLoaded(true)}
            onError={() => {
              if (fallbackLogo) setLogoLoaded(true);
              else setFallbackLogo(true);
            }}
          />
        </div>
        <div className="steam"><i /><i /><i /></div>
      </div>
      <div className="progress">
        <div className="bar"><span style={{ width: `${progress}%` }} /></div>
        <div className="label">{Math.round(progress)}%</div>
      </div>
    </div>
  );
}
