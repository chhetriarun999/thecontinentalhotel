// Viewport-aware autoplay. Never force audio or autoplay for reduced-motion users.
export function setupTourPlayback(video, env = globalThis) {
  if (!video || !env.IntersectionObserver) return;
  const doc = env.document;
  const motion = env.matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;
  function sync() {
    if (!inView || doc.hidden) {
      video.pause();
    } else if (!motion.matches) {
      video.muted = true;
      Promise.resolve(video.play()).catch(() => { /* Native controls are the fallback. */ });
    }
  }
  const observer = new env.IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target !== video) continue;
      const visible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      if (visible !== inView) { inView = visible; sync(); }
    }
  }, { threshold: [0, 0.35] });
  observer.observe(video);
  doc.addEventListener('visibilitychange', sync);
  motion.addEventListener?.('change', () => { if (motion.matches) video.pause(); else sync(); });
}
