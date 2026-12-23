import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Wine } from 'lucide-react';

import Signature from './Signature';
import './Hero.css';

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const continuation = useRef<HTMLVideoElement>(null);
  const signatureRef = useRef<SVGSVGElement>(null);
  const [revealed, reveal] = useState(false);

  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = video.current!;
    const next = continuation.current!;
    const signature = signatureRef.current!;
    const hero = heroRef.current!;
    let armed = true;
    let timer: number | undefined;
    let disposed = false;
    let retry: number | undefined;
    let attempts = 0;
    let reloads = 0;
    let cycle = 0;

    const clips = [el, next];
    for (const clip of clips) {
      clip.defaultMuted = true;
      clip.muted = true;
      clip.playsInline = true;
    }
    const currentClip = () => el.ended ? next : el;
    const active = () => !disposed && !armed && !document.hidden && !currentClip().ended;

    // Limit automatic retries. A real tap can still start restricted media
    // synchronously, even after the automatic attempts have run out.
    const schedule = () => {
      if (!active() || retry !== undefined || attempts >= 3) return;
      retry = window.setTimeout(() => {
        retry = undefined;
        attempts++;
        resume();
      }, [300, 900, 1800][attempts]);
    };

    function resume() {
      if (!active()) return;
      const clip = currentClip();
      if (clip.error) {
        if (reloads >= 2) return;
        reloads++;
        clip.load();
      }
      if (!clip.paused) return;
      const current = cycle;
      void clip.play().catch(() => {
        if (current === cycle && active() && clip === currentClip() && clip.paused) schedule();
      });
    }

    const restore = () => {
      if (document.hidden) return;
      update();
      if (currentClip().error) reloads = 0;
      resume();
    };
    const onInteraction = () => {
      if (currentClip().error) reloads = 0;
      resume();
    };
    const onPlaying = (event: Event) => {
      if (armed || event.target !== currentClip()) return;
      if (event.target === next) el.parentElement!.classList.add('show-continuation');
      window.clearTimeout(retry);
      retry = undefined;
      syncBlur();
    };

    // Follow media time so buffering can't finish the blur before the footage.
    let frame = 0;
    const syncBlur = () => {
      cancelAnimationFrame(frame);
      const remaining = el.duration - el.currentTime;
      const progress = el.ended ? 1 : Math.max(0, Math.min(1, 1 - remaining));
      if (progress > 0) {
        if (!signature.classList.contains("signing")) signature.classList.add("signing");
        const eased = progress * progress * (3 - 2 * progress);
        el.style.filter = 'blur(' + (9 * eased) + 'px)';
      } else {
        el.style.removeProperty('filter');
        signature.classList.remove("signing");
      }
      if (!el.paused && !el.ended) frame = requestAnimationFrame(syncBlur);
    };
    const continueFilm = () => {
      if (armed || !el.ended) return;
      syncBlur();
      window.clearTimeout(retry);
      retry = undefined;
      attempts = reloads = 0;
      resume();
    };
    for (const clip of clips) {
      clip.addEventListener('playing', onPlaying);
      clip.addEventListener('canplay', resume);
      clip.addEventListener('pause', schedule);
      clip.addEventListener('error', schedule);
    }
    document.addEventListener('visibilitychange', restore);
    window.addEventListener('pageshow', restore);
    window.addEventListener('online', restore);
    window.addEventListener('touchend', onInteraction, { passive: true });
    window.addEventListener('click', onInteraction);
    window.addEventListener('keydown', onInteraction);
    el.addEventListener('ended', continueFilm);

    const update = () => {
      const top = hero.getBoundingClientRect().top;
      const outside = el.getBoundingClientRect().bottom <= 0;
      hero.style.opacity = String(Math.max(0, Math.min(1, 1 + top / 600)));

      // Only a complete exit arms a new playback. Wait for the return to the top.
      if (outside && !armed) {
        armed = true;
        cycle++;
        window.clearTimeout(retry);
        retry = undefined;
        attempts = 0;
        reloads = 0;
        window.clearTimeout(timer);
        el.parentElement!.classList.remove('show-continuation');
        for (const clip of clips) {
          clip.pause();
          if (clip.currentTime) clip.currentTime = 0;
        }
        cancelAnimationFrame(frame);
        el.style.removeProperty('filter');
        signature.classList.remove("signing");
        reveal(false);
      } else if (armed && top >= -120 && top < window.innerHeight) {
        armed = false;
        timer = window.setTimeout(() => reveal(true), 3500);
        resume();
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(retry);
      for (const clip of clips) {
        clip.removeEventListener('playing', onPlaying);
        clip.removeEventListener('canplay', resume);
        clip.removeEventListener('pause', schedule);
        clip.removeEventListener('error', schedule);
      }
      document.removeEventListener('visibilitychange', restore);
      window.removeEventListener('pageshow', restore);
      window.removeEventListener('online', restore);
      window.removeEventListener('touchend', onInteraction);
      window.removeEventListener('click', onInteraction);
      window.removeEventListener('keydown', onInteraction);
      el.removeEventListener('ended', continueFilm);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section
      id="home"
      className="film-hero relative w-full overflow-hidden bg-black-deep"
      ref={heroRef}
    >
      <div className="film-frame">
        <video ref={video} src="/video/kavust.mp4" poster="/video/poster.jpg"
          aria-hidden="true" playsInline muted controls={false}
          disablePictureInPicture disableRemotePlayback preload="auto"
          onError={() => reveal(true)}
          onTimeUpdate={e => { if (!revealed && e.currentTarget.currentTime >= 1.6) reveal(true); }}
        />
        <video ref={continuation} className="film-continuation" src="/video/continuation.mp4"
          aria-hidden="true" playsInline muted controls={false}
          disablePictureInPicture disableRemotePlayback preload="auto" />
        <Signature signatureRef={signatureRef} />
      </div>
      <div className="film-content relative w-full max-w-7xl mx-auto px-8 lg:px-16">
        <div className="film-copy">
          <div className={'film-name text-gold-light font-serif ' + (revealed ? 'shown' : '')}>İbrahim Kavüşt</div>
          {/* Subtitle with line */}
          <div className="flex items-center gap-6 mb-8 animate-fade-in">
            <div className="w-16 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
              Uluslararası Sommelier
            </span>
          </div>

          {/* Main title */}
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-serif font-light text-white mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Hizmetin
            <span className="block text-gradient-gold italic mt-2">Sanatsal Yönü</span>
          </h1>

          {/* Description */}
          <p className="text-gray-300 text-lg leading-relaxed max-w-lg mb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Amerika, Dubai ve Türkiye'nin en seçkin restoranlarında edindiğim 
            10+ yıllık deneyimle, unutulmaz bir gastronomi yolculuğu sunuyorum.
          </p>

          {/* Wine Quote */}
          <div className="flex items-start gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <Wine className="w-6 h-6 text-gold mt-1 flex-shrink-0" />
            <div>
              <p className="text-gold-light italic text-xl font-serif leading-relaxed">
                "Şarap bir içki değil,<br />bir hikaye anlatır."
              </p>
              <p className="text-gray-500 text-sm mt-2">— İbrahim Kavüşt</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-4 px-10 py-4 border border-gold/50 text-gold text-sm tracking-[0.2em] uppercase hover:bg-gold hover:text-black-deep transition-all duration-500"
            >
              <span>İletişime Geç</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
        className="hidden xl:flex absolute bottom-12 left-8 z-20 items-center gap-4 text-gray-500 hover:text-gold transition-colors cursor-pointer group"
      >
        <span className="text-xs tracking-[0.2em] uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          Keşfet
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-gold to-transparent" />
      </button>
    </section>
  );
}
