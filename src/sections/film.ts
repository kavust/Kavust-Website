import { framePlayer } from './framePlayer';
const source = '/video/kavust.mp4';

export function mountFilm(video: HTMLVideoElement, signature: SVGSVGElement,
  hero: HTMLElement, reveal: (visible: boolean) => void) {
  const stage = video.parentElement!;
  const abort = new AbortController();
  const options = { signal: abort.signal };
  let url = '';
  let loading = false;
  let armed = true;
  let failed = false;
  let useFrames = false;
  const canvas = stage.querySelector('canvas')!;
  const player = framePlayer(canvas, abort.signal, (time, duration) => {
    paint(time, duration, canvas);
    if (!moving) {
      moving = true;
      stage.classList.add('use-frames', 'in-motion');
      ready();
    }
  }, () => {
    showName();
    ready();
  });
  const supportsFrames = typeof video.requestVideoFrameCallback === 'function';
  let frame = 0;
  let nameShown = false;
  function showName() {
    if (!nameShown) reveal(true);
    nameShown = true;
  }
  let check = 0;
  let generation = 0;
  let lastTime = 0;
  let lastProgress = 0;
  let moving = false;
  const active = () => !abort.signal.aborted && !armed && !document.hidden;
  const ready = () => window.dispatchEvent(new Event('film-ready'));
  video.defaultMuted = video.muted = video.playsInline = true;

  function stopWatching() {
    clearTimeout(check);
    if (supportsFrames) video.cancelVideoFrameCallback(frame);
    else cancelAnimationFrame(frame);
  }

  function cover() {
    moving = false;
    stage.classList.remove('in-motion');
  }

  function switchToFrames() {
    if (!active()) return;
    failed = true;
    generation++;
    stopWatching();
    video.pause();
    useFrames = true;
    moving = false;
    void player.start(lastTime);
  }

  function paint(time = video.currentTime, duration = video.duration, target: HTMLElement = video) {
    const remaining = duration - time;
    const p = Math.max(0, Math.min(1, 1 - remaining));
    if (p > 0) {
      if (!signature.classList.contains('signing')) signature.classList.add('signing');
      target.style.filter = 'blur(' + (9 * p * p * (3 - 2 * p)) + 'px)';
    } else if (target.style.filter || signature.classList.contains('signing')) {
      target.style.removeProperty('filter');
      signature.classList.remove('signing');
    }
    if (time >= 1.6) showName();
  }

  // Prefer frames delivered to the compositor over a running media clock.
  function nextFrame() {
    frame = supportsFrames ? video.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
  }

  function tick() {
    if (!active() || failed || video.ended) return;
    if (video.readyState >= 2 && video.currentTime > lastTime) {
      lastTime = video.currentTime;
      lastProgress = performance.now();
      paint();
      if (!moving) {
        moving = true;
        stage.classList.add('in-motion');
        ready();
      }
    }
    nextFrame();
  }

  // An unresolved play() or a stalled decoder may still report paused=false.
  function watch() {
    if (!active() || failed || video.ended) return;
    if (performance.now() - lastProgress >= 1800) {
      switchToFrames();
    } else {
      check = window.setTimeout(watch, 300);
    }
  }

  function play() {
    if (!active() || useFrames || !url || video.ended) return;
    stopWatching();
    failed = false;
    const attempt = ++generation;
    lastTime = video.currentTime;
    lastProgress = performance.now();
    nextFrame();
    check = window.setTimeout(watch, 300);
    void video.play().catch(error => {
      if (attempt !== generation || !active()) return;
      if (error.name === 'NotAllowedError' || error.name === 'NotSupportedError') switchToFrames();
      // The watchdog handles interrupted playback without a tight retry loop.
    });
  }

  async function prepare() {
    if (loading || url || abort.signal.aborted) return;
    loading = true;
    try {
      for (let attempt = 0; attempt < 2; attempt++) {
        const request = new AbortController();
        const cancel = () => request.abort();
        abort.signal.addEventListener('abort', cancel, {once:true});
        const timeout = window.setTimeout(cancel, 15000);
        try {
          const response = await fetch(source, {
            signal: request.signal, cache: attempt ? 'reload' : 'default'
          });
          if (response.status !== 200) throw new Error('Incomplete response');
          const blob = await response.blob();
          const size = Number(response.headers.get('content-length'));
          if (!blob.size || (size && size !== blob.size) || !blob.type.startsWith('video/')) {
            throw new Error('Invalid film');
          }
          if (abort.signal.aborted) return;
          url = URL.createObjectURL(blob);
          video.src = url;
          play();
          return;
        } catch {
          if (abort.signal.aborted) return;
        } finally {
          clearTimeout(timeout);
          abort.signal.removeEventListener('abort', cancel);
        }
      }
      switchToFrames();
    } finally {
      loading = false;
    }
  }

  function update() {
    const top = hero.getBoundingClientRect().top;
    hero.style.opacity = String(Math.max(0, Math.min(1, 1 + top / 600)));
    if (stage.getBoundingClientRect().bottom <= 0 && !armed) {
      armed = true;
      generation++;
      stopWatching();
      video.pause();
      player.pause(true);
      if (url && !useFrames) video.currentTime = 0;
      cover();
      video.style.removeProperty('filter');
      signature.classList.remove('signing');
      nameShown = false;
      reveal(false);
    } else if (armed && top >= -120 && top < window.innerHeight) {
      armed = false;
      failed = false;
      if (useFrames) void player.start();
      else if (url) play();
      else void prepare();
    }
  }

  function restore() {
    if (document.hidden) {
      generation++;
      stopWatching();
      video.pause();
      player.pause();
      return;
    }
    const wasArmed = armed;
    update();
    if (!wasArmed && active() && !video.ended) {
      if (useFrames) void player.start();
      else if (!url) void prepare();
      else play();
    }
  }

  function gesture() {
    if (!active() || video.ended || useFrames) return;
    if (!url) void prepare();
    else if (failed || video.paused) play();
  }

  video.addEventListener('ended', () => {
    if (armed || useFrames || !video.ended) return;
    stopWatching();
    paint();
    ready();
  }, options);
  document.addEventListener('visibilitychange', restore, options);
  window.addEventListener('pageshow', restore, options);
  window.addEventListener('online', restore, options);
  for (const event of ['touchend','click','keydown']) window.addEventListener(event, gesture, options);
  window.addEventListener('scroll', update, { ...options, passive: true });
  window.addEventListener('resize', update, options);
  const fallback = window.setTimeout(() => {
    if (active() && !moving) showName();
  }, 4200);
  queueMicrotask(() => { if (!abort.signal.aborted) update(); });
  return () => {
    abort.abort();
    stopWatching();
    clearTimeout(fallback);
    video.pause();
    video.removeAttribute('src');
    video.load();
    if (url) URL.revokeObjectURL(url);
  };
}
