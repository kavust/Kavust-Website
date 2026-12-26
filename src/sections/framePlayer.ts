// Same 151 frames as kavust.mp4. Only requested when inline playback fails.
// Build: ffmpeg -i kavust.mp4 -c:v libwebp -quality 85 %03d.webp
// Then concatenate 001.webp through 151.webp in order into frames.bin.
const fps = 30;
const count = 151;

export function framePlayer(canvas: HTMLCanvasElement, signal: AbortSignal,
  onFrame: (seconds: number, duration: number) => void, onError: () => void) {
  let frames: Blob[] = [];
  let clock = 0;
  let elapsed = 0;
  let frame = 0;
  let running = false;
  let pending = false;
  const decoded = new Map<number, HTMLImageElement>();
  const context = canvas.getContext('2d');

  function remove(index: number) {
    const image = decoded.get(index);
    if (image) URL.revokeObjectURL(image.src);
    decoded.delete(index);
  }

  function pause(reset = false) {
    running = false;
    cancelAnimationFrame(frame);
    for (const i of decoded.keys()) remove(i);
    if (reset) {
      elapsed = 0;
      canvas.style.removeProperty('filter');
      context?.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function fail() {
    if (!running || signal.aborted) return;
    pause();
    onError();
  }

  function tick(now: number) {
    if (!running || signal.aborted || !context) return;
    const seconds = clock ? Math.min(count / fps, (now - clock) / 1000) : elapsed;
    const index = Math.min(count - 1, Math.floor(seconds * fps));
    for (const i of decoded.keys()) if (i < index) remove(i);
    // A small sliding window keeps decoded pixel memory bounded on phones.
    for (let i = index; i < Math.min(index + 8, count); i++) {
      if (decoded.has(i)) continue;
      const image = new Image();
      decoded.set(i, image);
      image.onerror = () => { if (decoded.get(i) === image) fail(); };
      image.src = URL.createObjectURL(frames[i]);
    }
    const image = decoded.get(index)!;
    if (image.complete && image.naturalWidth) {
      if (!clock) clock = now - elapsed * 1000;
      context.drawImage(image, 0, 0);
      elapsed = seconds;
      onFrame(elapsed, count / fps);
      if (elapsed >= count / fps) return pause();
    } else if (clock) {
      clock = now - elapsed * 1000;
    }
    frame = requestAnimationFrame(tick);
  }

  async function start(from = elapsed) {
    if (running || signal.aborted || from >= count / fps) return;
    running = true;
    elapsed = from;
    clock = 0;
    if (pending) return;
    if (!context) return fail();
    if (!frames.length) {
      pending = true;
      try {
        const response = await fetch('/video/frames.bin', { signal });
        if (!response.ok) throw Error();
        const bytes = await response.arrayBuffer();
        const view = new DataView(bytes);
        const data = new Blob([bytes]);
        const parts = [];
        for (let i = 0; i < bytes.byteLength;) {
          const end = i + 8 + view.getUint32(i + 4, true);
          if (view.getUint32(i) !== 0x52494646 || end > bytes.byteLength) throw Error();
          parts.push(data.slice(i, end, 'image/webp'));
          i = end;
        }
        if (parts.length !== count) throw Error();
        frames = parts;
      } catch {
        return fail();
      } finally {
        pending = false;
      }
    }
    if (running && !signal.aborted) frame = requestAnimationFrame(tick);
  }

  signal.addEventListener('abort', () => pause(true), { once:true });
  return { start, pause };
}
