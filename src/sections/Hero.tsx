import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Wine } from 'lucide-react';

import './Hero.css';

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [revealed, reveal] = useState(false);

  useEffect(() => {
    const el = video.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause();
      else void el.play().catch(() => reveal(true));
    });
    observer.observe(el);
    const timer = window.setTimeout(() => reveal(true), 3500);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, []);

  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current && imageRef.current) {
        const scrollY = window.scrollY;
        const opacity = Math.max(0, 1 - scrollY / 600);
        heroRef.current.style.opacity = String(opacity);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="film-hero relative w-full overflow-hidden bg-black-deep"
      ref={heroRef}
    >
      <div className="film-frame" ref={imageRef}>
        <video ref={video} src="/video/kavust.mp4" poster="/video/poster.jpg"
          aria-hidden="true" autoPlay playsInline muted loop controls={false}
          disablePictureInPicture disableRemotePlayback preload="auto"
          onError={() => reveal(true)}
          onTimeUpdate={e => { if (!revealed && e.currentTarget.currentTime >= 1.6) reveal(true); }}
        />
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
