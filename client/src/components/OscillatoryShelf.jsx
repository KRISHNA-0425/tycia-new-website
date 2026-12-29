import { useEffect, useRef } from "react";

export default function OscillatoryShelf({ children, modalOpen = false, defaultStride = 420 }) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const stateRef = useRef({
    paused: false,
    manualPauseUntil: 0,
    reverseHoldUntil: 0,
    direction: 1,
    virtualPos: 0,
    lastTime: 0,
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = stateRef.current;
    s.virtualPos = track.scrollLeft;

    const firstChild = track.firstElementChild;
    const cardStride = firstChild
      ? firstChild.getBoundingClientRect().width + 20
      : defaultStride;
    const speedPxPerMs = cardStride / 3000;

    function pauseTemporarily(ms) {
      track.classList.remove("is-auto-gliding");
      s.manualPauseUntil = performance.now() + ms;
    }

    const onEnter = () => {
      s.paused = true;
      track.classList.remove("is-auto-gliding");
    };
    const onLeave = () => {
      s.paused = false;
      s.virtualPos = track.scrollLeft;
      s.lastTime = 0;
    };
    const onTouch = () => pauseTemporarily(4000);
    const onWheel = () => pauseTemporarily(3500);

    wrap.addEventListener("mouseenter", onEnter);
    wrap.addEventListener("mouseleave", onLeave);
    wrap.addEventListener("touchstart", onTouch, { passive: true });
    wrap.addEventListener("focusin", onEnter);
    wrap.addEventListener("focusout", onLeave);
    track.addEventListener("wheel", onWheel, { passive: true });

    let rafId = 0;
    if (!reducedMotion) {
      const tick = (now) => {
        if (!s.lastTime) s.lastTime = now;
        const dt = Math.min(now - s.lastTime, 64);
        s.lastTime = now;

        const maxScroll = track.scrollWidth - track.clientWidth;
        if (
          !s.paused &&
          !document.hidden &&
          !modalOpen &&
          now >= s.manualPauseUntil &&
          now >= s.reverseHoldUntil &&
          maxScroll > 8
        ) {
          if (!track.classList.contains("is-auto-gliding")) {
            track.classList.add("is-auto-gliding");
            s.virtualPos = track.scrollLeft;
          } else if (Math.abs(track.scrollLeft - Math.round(s.virtualPos)) > 4) {
            s.virtualPos = track.scrollLeft;
          }
          s.virtualPos += s.direction * speedPxPerMs * dt;
          if (s.virtualPos >= maxScroll) {
            s.virtualPos = maxScroll;
            s.direction = -1;
            s.reverseHoldUntil = now + 700;
          } else if (s.virtualPos <= 0) {
            s.virtualPos = 0;
            s.direction = 1;
            s.reverseHoldUntil = now + 700;
          }
          track.scrollLeft = s.virtualPos;
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      wrap.removeEventListener("mouseenter", onEnter);
      wrap.removeEventListener("mouseleave", onLeave);
      wrap.removeEventListener("touchstart", onTouch);
      wrap.removeEventListener("focusin", onEnter);
      wrap.removeEventListener("focusout", onLeave);
      track.removeEventListener("wheel", onWheel);
    };
  }, [modalOpen, defaultStride]);

  const scrollByStride = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    track.classList.remove("is-auto-gliding");
    stateRef.current.manualPauseUntil = performance.now() + 3500;
    stateRef.current.direction = dir;
    const firstChild = track.firstElementChild;
    const stride = firstChild ? firstChild.getBoundingClientRect().width + 20 : defaultStride;
    track.scrollBy({ left: dir * stride, behavior: "smooth" });
  };

  return (
    <div className="shelf-wrapper" ref={wrapRef}>
      <div className="shelf-track" ref={trackRef}>
        {children}
      </div>
      <div className="shelf-foot-controls">
        <button
          className="shelf-nav-btn shelf-nav-prev"
          type="button"
          aria-label="Scroll previous"
          onClick={() => scrollByStride(-1)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          className="shelf-nav-btn shelf-nav-next"
          type="button"
          aria-label="Scroll next"
          onClick={() => scrollByStride(1)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
