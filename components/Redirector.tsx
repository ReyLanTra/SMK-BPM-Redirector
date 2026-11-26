'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import AcidSquares from '@/components/AcidSquares';
import GlassSurface from '@/components/GlassSurface';
import {
  REDIRECT_DURATION_MS as DEFAULT_REDIRECT_DURATION_MS,
  TARGET_URL as DEFAULT_TARGET_URL,
} from '@/lib/config';

const SCHOOL_LOGO_URL = '/logo.svg';
const OSIS_ICON_URL = '/icon.svg';
const CREATOR_INSTAGRAM_URL = 'https://www.instagram.com/itz.reyyzzrr';

function getClientLocationPath(): string {
  if (typeof window === 'undefined') {
    return '/';
  }
  const rawPathname = window.location.pathname || '/';
  const normalizedPath = rawPathname.replace(/^\/{2,}/, '/');
  const safePath = normalizedPath.startsWith('/') ? normalizedPath : `/${normalizedPath}`;
  return `${safePath}${window.location.search}${window.location.hash}`;
}

const subscribeLocation = (onStoreChange: () => void) => {
  window.addEventListener('popstate', onStoreChange);
  window.addEventListener('hashchange', onStoreChange);
  return () => {
    window.removeEventListener('popstate', onStoreChange);
    window.removeEventListener('hashchange', onStoreChange);
  };
};

const getServerLocationPath = () => '/';

interface RedirectorProps {
  targetUrlBase?: string;
  redirectDurationMs?: number;
}

export default function Redirector({
  targetUrlBase = DEFAULT_TARGET_URL,
  redirectDurationMs = DEFAULT_REDIRECT_DURATION_MS,
}: RedirectorProps) {
  const locationPath = useSyncExternalStore(
    subscribeLocation,
    getClientLocationPath,
    getServerLocationPath,
  );
  const targetUrl = `${targetUrlBase}${locationPath}`;

  const [elapsedMs, setElapsedMs] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [leftLogoHidden, setLeftLogoHidden] = useState(false);
  const [rightLogoHidden, setRightLogoHidden] = useState(false);

  const bgWrapperRef = useRef<HTMLDivElement>(null);
  const backdropCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);
  const redirectedRef = useRef(false);

  useEffect(() => {
    backdropCanvasRef.current = bgWrapperRef.current?.querySelector('canvas') ?? null;
  }, []);

  useEffect(() => {
    if (isPaused || isRedirecting) {
      lastTickRef.current = null;
      return;
    }

    let frameId = 0;

    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      } else {
        const delta = Math.max(0, now - lastTickRef.current);
        lastTickRef.current = now;
        const nextElapsed = Math.min(redirectDurationMs, elapsedRef.current + delta);
        elapsedRef.current = nextElapsed;
        setElapsedMs(nextElapsed);

        if (nextElapsed >= redirectDurationMs && !redirectedRef.current) {
          redirectedRef.current = true;
          setIsRedirecting(true);
          window.location.replace(targetUrl);
          return;
        }
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      lastTickRef.current = null;
    };
  }, [isPaused, isRedirecting, redirectDurationMs, targetUrl]);

  const handleContinue = () => {
    if (redirectedRef.current) return;
    redirectedRef.current = true;
    setIsRedirecting(true);
    window.location.replace(targetUrl);
  };

  const handleTogglePause = () => {
    if (isRedirecting) return;
    setIsPaused((prev) => !prev);
  };

  const remainingMs = Math.max(0, redirectDurationMs - elapsedMs);
  const remainingSeconds = isRedirecting ? 0 : Math.max(1, Math.ceil(remainingMs / 1000));
  const progressPercent = Math.min(100, Math.max(0, (elapsedMs / redirectDurationMs) * 100));
  const progressValue = Math.round(progressPercent);

  const statusPrimaryText = isRedirecting
    ? 'Membuka website...'
    : isPaused
      ? 'Pengalihan dijeda'
      : `Dialihkan dalam ${remainingSeconds} detik`;

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#040b1a]">
      <div
        ref={bgWrapperRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 h-full w-full"
      >
        <AcidSquares
          color="#06122b"
          accentColor="#38bdf8"
          secondaryColor="#1d4ed8"
          tileSize={1}
          gap={0.12}
          roundness={0.25}
          rotation={35}
          waves={1}
          pulse={1}
          lighting="split"
          tilt={0.7}
          grain={0.12}
          intro
          mouseInteraction
          softness={0.5}
          bulge={0.3}
          gloss={0.6}
          waveScale={1}
          speed={0.6}
          shape="square"
          pulseSpeed={0.45}
          pulseSpacing={1}
          pulseWidth={1}
          pulseOrigin="center"
          brightness={0.85}
          zoom={1}
          depth={10}
          fade={0}
          opacity={1}
          hoverEffect="press"
          mouseStrength={1}
          mouseRadius={0.35}
          pulseOnClick
          detail="medium"
          lightMode={false}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(4,12,32,0.38)_0%,rgba(2,8,23,0.68)_100%)]"
        />
      </div>

      <main className="relative z-10 flex min-h-dvh w-full items-center justify-center px-4 py-8">
        <div className="flex w-full max-w-[580px] flex-col items-center gap-[20px]">
          <div className="flex items-center justify-center gap-[20px]">
            <div className="animate-float-a">
              <GlassSurface
                width={96}
                height={96}
                borderRadius={48}
                blur={11}
                displace={0.5}
                distortionScale={-150}
                backgroundOpacity={0.08}
                refraction
                renderer="auto"
                backdrop={backdropCanvasRef}
              >
                {!leftLogoHidden && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={SCHOOL_LOGO_URL}
                    alt="Logo SMK Bhakti Praja Margasari"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={() => setLeftLogoHidden(true)}
                    className="h-16 w-16 object-contain"
                  />
                )}
              </GlassSurface>
            </div>

            <div className="animate-float-b">
              <GlassSurface
                width={96}
                height={96}
                borderRadius={48}
                blur={11}
                displace={0.5}
                distortionScale={-150}
                backgroundOpacity={0.08}
                refraction
                renderer="auto"
                backdrop={backdropCanvasRef}
              >
                {!rightLogoHidden && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={OSIS_ICON_URL}
                    alt="Logo OSIS"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={() => setRightLogoHidden(true)}
                    className="h-16 w-16 object-contain"
                  />
                )}
              </GlassSurface>
            </div>
          </div>

          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={40}
            borderWidth={0.07}
            brightness={50}
            opacity={0.93}
            blur={14}
            displace={0.5}
            distortionScale={-150}
            redOffset={0}
            greenOffset={10}
            blueOffset={20}
            backgroundOpacity={0.1}
            saturation={1.2}
            refraction
            renderer="auto"
            backdrop={backdropCanvasRef}
            className="w-full"
          >
            <div className="glass-text-shadow flex w-full flex-col items-center gap-4 p-[20px] text-center text-white sm:gap-5 sm:p-[28px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-sky-100">
                <span
                  aria-hidden="true"
                  className="animate-blink-soft inline-block h-2 w-2 rounded-full bg-sky-300"
                />
                <span>Pengalihan otomatis</span>
              </div>

              <h1 className="font-display text-balance text-[clamp(1.55rem,5.2vw,2.1rem)] leading-[1.2] font-extrabold text-white">
                Mengarahkan ke Website Pemilihan OSIS 2026/2027
              </h1>

              <p className="max-w-[48ch] text-sm leading-relaxed font-medium text-blue-50/95 sm:text-base">
                Kamu akan diarahkan ke website pemilihan Ketua dan Wakil Ketua OSIS SMK Bhakti Praja
                Margasari periode 2026/2027.
              </p>

              <div className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-center">
                <div className="mb-1 text-xs font-bold text-sky-200">Tujuan pengalihan:</div>
                <div className="text-sm font-bold break-all text-white sm:text-base">
                  {targetUrl}
                </div>
              </div>

              <div className="flex w-full items-center gap-4 rounded-2xl bg-slate-950/25 px-4 py-3.5 text-left">
                <div
                  aria-hidden="true"
                  className="font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-2xl font-extrabold text-white tabular-nums sm:h-16 sm:w-16 sm:text-3xl"
                >
                  {remainingSeconds}
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div
                    aria-live="polite"
                    className="text-sm leading-snug font-bold text-white sm:text-[15px]"
                  >
                    <span>{statusPrimaryText}</span>
                    {isPaused && !isRedirecting && (
                      <span className="mt-1 block text-xs font-medium text-sky-100/95">
                        Pengalihan dijeda. Tekan Lanjutkan untuk membuka sekarang, atau Teruskan hitung mundur.
                      </span>
                    )}
                  </div>

                  <div
                    role="progressbar"
                    aria-label="Progres pengalihan otomatis"
                    aria-valuenow={progressValue}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2.5 w-full overflow-hidden rounded-full bg-white/10"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 transition-[width] duration-75 ease-linear"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <noscript>
                <div className="w-full rounded-2xl border border-sky-200/40 bg-slate-950/60 p-4 text-sm text-white">
                  <p className="mb-2 font-bold">
                    JavaScript tidak aktif di peramban kamu. Silakan buka website tujuan secara langsung:
                  </p>
                  <a
                    href={targetUrlBase}
                    className="font-bold text-sky-300 underline underline-offset-4"
                  >
                    {targetUrlBase}
                  </a>
                </div>
              </noscript>

              <p className="text-xs font-medium text-sky-100/85 sm:text-[13px]">
                Simpan alamat barunya: <span className="font-bold text-white">osisbpm.web.id</span>
              </p>
            </div>
          </GlassSurface>

          <div className="flex w-full flex-wrap items-center justify-center gap-[20px]">
            <button
              type="button"
              onClick={handleContinue}
              className="cursor-pointer rounded-full transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-sky-300"
            >
              <GlassSurface
                width={180}
                height={56}
                borderRadius={28}
                borderWidth={0.07}
                brightness={55}
                opacity={0.93}
                blur={12}
                displace={0.5}
                distortionScale={-150}
                redOffset={0}
                greenOffset={10}
                blueOffset={20}
                backgroundOpacity={0.25}
                saturation={1.2}
                refraction
                renderer="auto"
                backdrop={backdropCanvasRef}
              >
                <span className="glass-text-shadow text-sm font-bold whitespace-nowrap text-white sm:text-[15px]">
                  Lanjutkan
                </span>
              </GlassSurface>
            </button>

            <button
              type="button"
              onClick={handleTogglePause}
              className="cursor-pointer rounded-full transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-sky-300"
            >
              <GlassSurface
                width={190}
                height={56}
                borderRadius={28}
                borderWidth={0.07}
                brightness={50}
                opacity={0.93}
                blur={12}
                displace={0.5}
                distortionScale={-150}
                redOffset={0}
                greenOffset={10}
                blueOffset={20}
                backgroundOpacity={0.1}
                saturation={1.2}
                refraction
                renderer="auto"
                backdrop={backdropCanvasRef}
              >
                <span className="glass-text-shadow text-[13px] font-bold whitespace-nowrap text-white">
                  {isPaused ? 'Teruskan hitung mundur' : 'Jeda'}
                </span>
              </GlassSurface>
            </button>
          </div>

          <footer className="glass-text-shadow flex flex-col items-center gap-1 pt-1 text-center text-xs font-medium text-sky-100/85">
            <p>© 2026 OSIS SMK Bhakti Praja Margasari. Hak cipta dilindungi.</p>
            <p>
              Dibuat oleh{' '}
              <a
                href={CREATOR_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-sm font-bold text-white underline decoration-sky-200/60 underline-offset-4 transition-colors hover:text-sky-200 hover:decoration-sky-200 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                Reyzar Alansyah Putra
              </a>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
