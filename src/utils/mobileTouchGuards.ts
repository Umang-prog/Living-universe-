/**
 * Lightweight, compositor-friendly document touch guards:
 * - Relies on CSS `touch-action: pan-x pan-y` and `overscroll-behavior: none`
 *   so Android Chrome & mobile WebViews run 60/120Hz scrolling strictly on the
 *   hardware compositor thread with ZERO non-passive document touch listeners
 *   and ZERO per-frame `getComputedStyle` / layout reflows.
 * - Guards desktop Ctrl/Cmd+wheel zoom and WebKit pinch gesture events cleanly.
 */

let installed = false;

const NON_TEXT_INPUT_TYPES = new Set([
  'button',
  'checkbox',
  'color',
  'file',
  'hidden',
  'image',
  'radio',
  'range',
  'reset',
  'submit',
]);

export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target.closest('[contenteditable="true"], textarea, select')) return true;
  const input = target.closest('input');
  if (!input) return false;
  const type = (input.getAttribute('type') || 'text').toLowerCase();
  return !NON_TEXT_INPUT_TYPES.has(type);
}

export function installDocumentTouchGuards(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined' || installed) {
    return;
  }
  installed = true;

  const applyRootTouchAction = () => {
    document.documentElement.classList.add('no-zoom');
    document.documentElement.style.touchAction = 'pan-x pan-y';
    if (document.body) {
      document.body.classList.add('no-zoom');
      document.body.style.touchAction = 'pan-x pan-y';
    }
  };

  applyRootTouchAction();
  if (!document.body) {
    window.addEventListener('DOMContentLoaded', applyRootTouchAction, {once: true});
  }

  const handleGesture = (e: Event) => {
    e.preventDefault();
  };

  const handleWheel = (e: WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
    }
  };

  // Safari gesture events (ignored on Android Chrome, never blocks compositor scrolling)
  document.addEventListener('gesturestart', handleGesture, {passive: false});
  document.addEventListener('gesturechange', handleGesture, {passive: false});
  document.addEventListener('gestureend', handleGesture, {passive: false});
  // Desktop pinch/Ctrl-wheel zoom guard
  document.addEventListener('wheel', handleWheel, {passive: false});
}
