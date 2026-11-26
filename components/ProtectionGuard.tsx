'use client';

import { useEffect } from 'react';

const ZOOM_KEY_CODES = new Set([
  'Equal',
  'Minus',
  'Digit0',
  'NumpadAdd',
  'NumpadSubtract',
  'Numpad0',
]);

const CTRL_SHIFT_BLOCKED_CODES = new Set([
  'KeyI',
  'KeyJ',
  'KeyC',
  'KeyK',
  'KeyE',
  'KeyM',
  'KeyP',
]);

const CTRL_BLOCKED_CODES = new Set(['KeyU', 'KeyS', 'KeyP', 'KeyA']);

const CMD_ALT_BLOCKED_CODES = new Set(['KeyI', 'KeyJ', 'KeyC', 'KeyU']);

export default function ProtectionGuard() {
  useEffect(() => {
    const preventDefault = (event: Event) => {
      event.preventDefault();
    };

    const handleTouchMulti = (event: TouchEvent) => {
      if (event.touches.length > 1) {
        event.preventDefault();
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) {
        event.preventDefault();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const hasPrimaryMod = event.ctrlKey || event.metaKey;

      if (hasPrimaryMod && ZOOM_KEY_CODES.has(event.code)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (event.code === 'F12') {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (hasPrimaryMod && event.shiftKey && CTRL_SHIFT_BLOCKED_CODES.has(event.code)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (hasPrimaryMod && !event.shiftKey && !event.altKey && CTRL_BLOCKED_CODES.has(event.code)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (event.metaKey && event.altKey && CMD_ALT_BLOCKED_CODES.has(event.code)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    document.addEventListener('contextmenu', preventDefault);
    document.addEventListener('selectstart', preventDefault);
    document.addEventListener('copy', preventDefault);
    document.addEventListener('cut', preventDefault);
    document.addEventListener('dragstart', preventDefault);
    document.addEventListener('gesturestart', preventDefault, { passive: false });
    document.addEventListener('gesturechange', preventDefault, { passive: false });
    document.addEventListener('gestureend', preventDefault, { passive: false });
    document.addEventListener('touchstart', handleTouchMulti, { passive: false });
    document.addEventListener('touchmove', handleTouchMulti, { passive: false });
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown, { capture: true });

    return () => {
      document.removeEventListener('contextmenu', preventDefault);
      document.removeEventListener('selectstart', preventDefault);
      document.removeEventListener('copy', preventDefault);
      document.removeEventListener('cut', preventDefault);
      document.removeEventListener('dragstart', preventDefault);
      document.removeEventListener('gesturestart', preventDefault);
      document.removeEventListener('gesturechange', preventDefault);
      document.removeEventListener('gestureend', preventDefault);
      document.removeEventListener('touchstart', handleTouchMulti);
      document.removeEventListener('touchmove', handleTouchMulti);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
    };
  }, []);

  return null;
}
