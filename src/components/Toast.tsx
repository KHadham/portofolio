'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';

interface ToastProps {
  message: string | null;
  seq: number;
  suppressed: boolean;
  onDismiss: () => void;
}

export function Toast({ message, seq, suppressed, onDismiss }: ToastProps) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [isFocusInside, setIsFocusInside] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');
  const popoverId = useId();

  // Feature-detect Popover API and load polyfill only when missing
  useEffect(() => {
    if (typeof HTMLElement !== 'undefined' && !Object.hasOwn(HTMLElement.prototype, 'popover')) {
      void import('@oddbird/popover-polyfill');
    }
  }, []);

  const hidePopover = useCallback(() => {
    const el = popoverRef.current;
    if (!el) return;
    try {
      if (typeof el.hidePopover === 'function' && el.matches(':popover-open')) {
        el.hidePopover();
      }
    } catch {
      // Ignore if popover is not currently open
    }
  }, []);

  const startAutoDismissTimer = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      hidePopover();
      onDismiss();
    }, 3400);
  }, [hidePopover, onDismiss]);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;

    if (!message || suppressed) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      hidePopover();
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    try {
      if (typeof el.showPopover === 'function' && !el.matches(':popover-open')) {
        el.showPopover();
      }
    } catch {
      // Ignore if already open or polyfill is still initializing
    }

    // Announce notification cleanly via ariaNotify when supported, else live region
    const docWithAriaNotify = document as Document & { ariaNotify?: (msg: string) => void };
    if (typeof docWithAriaNotify.ariaNotify === 'function') {
      docWithAriaNotify.ariaNotify(message);
    } else {
      setLiveMessage('');
      window.requestAnimationFrame(() => setLiveMessage(message));
    }

    if (!isFocusInside) {
      startAutoDismissTimer();
    }

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [message, seq, suppressed, hidePopover, startAutoDismissTimer, isFocusInside]);

  const handleManualDismiss = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const shouldRestoreFocus = popoverRef.current?.contains(document.activeElement) ?? false;
    hidePopover();
    onDismiss();
    if (shouldRestoreFocus) {
      previousFocusRef.current?.focus({ preventScroll: true });
    }
  };

  return (
    <div role="region" aria-label="Notifications">
      {/* Persistent fallback live region when document.ariaNotify is unavailable */}
      <div aria-live="polite" className="sr-only">
        {liveMessage}
      </div>

      <div
        ref={popoverRef}
        id={popoverId}
        popover="manual"
        onFocusCapture={() => {
          setIsFocusInside(true);
          if (timerRef.current) window.clearTimeout(timerRef.current);
        }}
        onBlurCapture={(e) => {
          if (!popoverRef.current?.contains(e.relatedTarget as Node | null)) {
            setIsFocusInside(false);
            if (message && !suppressed) startAutoDismissTimer();
          }
        }}
        className="toast-popover"
      >
        <div className="surface-card rounded-2xl border accent-border px-4 py-3 shadow-2xl flex items-center gap-3 max-w-sm">
          <span className="w-2.5 h-2.5 rounded-full accent-bg shrink-0" />
          <p className="text-sm text-white font-medium">{message ?? ''}</p>
          <button
            type="button"
            onClick={handleManualDismiss}
            aria-label="Dismiss notification"
            className="ml-1 w-7 h-7 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer text-xs"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
