/* iOS WebKit can still zoom on double taps despite touch-action. Keep this
   fallback shared across every published screen, not individual controls. */
(() => {
  // Temporary physical-device A/B probe: leave CSS and viewport policy unchanged.
  // Remove after the status-bar regression has been isolated.
  if (new URLSearchParams(location.search).get("zoom-js") === "off") return;
  const appleTouch = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (!appleTouch) return;

  let start = null, previous = null;
  const distance = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  const reset = () => { start = previous = null; };
  const passive = { passive: true };
  window.addEventListener("touchstart", event => {
    if (event.touches.length !== 1) { reset(); return; }
    start = { touch: event.touches[0], time: performance.now() };
  }, passive);
  window.addEventListener("touchmove", event => {
    if (event.touches.length !== 1 || (start && distance(start.touch, event.touches[0]) > 12)) reset();
  }, passive);
  window.addEventListener("touchcancel", reset, passive);
  window.addEventListener("gesturestart", event => {
    reset();
    if (event.cancelable) event.preventDefault();
  }, { passive: false });

  window.addEventListener("touchend", event => {
    const touch = event.changedTouches[0], now = performance.now(), first = start;
    start = null;
    if (event.touches.length || event.changedTouches.length !== 1 || !first ||
        touch.identifier !== first.touch.identifier || distance(first.touch, touch) > 12 ||
        now - first.time > 400 || event.defaultPrevented) { previous = null; return; }
    const doubleTap = previous && now - previous.time < 350 && distance(previous.touch, touch) < 30;
    previous = { touch, time: now };
    if (!doubleTap || !event.cancelable) return;

    // Cancelling the second touchend also suppresses its native click on iOS.
    // Restore that click so rapid keypad entries, buttons and links still work.
    event.preventDefault();
    const target = event.target;
    if (target instanceof Element && target.isConnected &&
        !target.closest(":disabled")) {
      target.dispatchEvent(new MouseEvent("click", {
        bubbles: true, cancelable: true, composed: true, view: window, detail: 1,
        clientX: touch.clientX, clientY: touch.clientY,
        screenX: touch.screenX, screenY: touch.screenY, button: 0,
      }));
    }
  }, { passive: false });
})();
