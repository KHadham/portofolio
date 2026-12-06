'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { CONTACT_EMAIL, type ModeKey } from '@/data/portfolio';

type InquiryType = ModeKey | 'multi';

interface ContactModalProps {
  open: boolean;
  defaultPillar: ModeKey;
  initialMessage: string;
  onClose: () => void;
  onSubmitSuccess: (name: string, pillar: InquiryType) => void;
  onCopyEmailInline: () => Promise<boolean>;
}

function isOutsideDialog(e: PointerEvent, dialog: HTMLDialogElement): boolean {
  const rect = dialog.getBoundingClientRect();
  return (
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom
  );
}

export function ContactModal({
  open,
  defaultPillar,
  initialMessage,
  onClose,
  onSubmitSuccess,
  onCopyEmailInline,
}: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();
  const pillarId = useId();
  const nameId = useId();
  const messageId = useId();

  const [pillar, setPillar] = useState<InquiryType>(defaultPillar);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    setPillar(defaultPillar);
  }, [defaultPillar]);

  useEffect(() => {
    if (open && initialMessage) {
      setMessage(initialMessage);
    }
  }, [open, initialMessage]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setCopyStatus('idle');
      if (!dialog.open) dialog.showModal();
      if (initialMessage) {
        window.requestAnimationFrame(() => messageRef.current?.focus());
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, initialMessage]);

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutsideDialog(e, dialog);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutsideDialog(e, dialog)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const submittedPillar = pillar;
    setName('');
    setMessage('');
    setPillar(defaultPillar);
    onClose();
    onSubmitSuccess(trimmedName, submittedPillar);
  };

  const handleCopyClick = async () => {
    const ok = await onCopyEmailInline();
    setCopyStatus(ok ? 'copied' : 'failed');
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl border border-white/15 bg-transparent p-0 text-inherit shadow-2xl"
    >
      <div className="surface-card w-full rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-mono uppercase accent-text">Direct Line</div>
            <h1 id={titleId} className="text-xl font-bold text-white mt-0.5">
              Connect or Book a Project
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close contact dialog"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor={pillarId} className="block text-xs font-mono text-slate-400 mb-1.5">
              Relevant Pillar
            </label>
            <select
              id={pillarId}
              value={pillar}
              onChange={(e) => setPillar(e.target.value as InquiryType)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white/40"
            >
              <option value="swe">
                Senior React Native / Fullstack SWE / GIS &amp; Offline-First
              </option>
              <option value="field">
                Mountain Guiding / Overland Trip / Safa Outdoors Gear Rental
              </option>
              <option value="media">Drone Pilot / Travel Photography / Video Editing</option>
              <option value="multi">Combined Project (Tech + Outdoor/Media)</option>
            </select>
          </div>

          <div>
            <label htmlFor={nameId} className="block text-xs font-mono text-slate-400 mb-1.5">
              Your Name / Organization
            </label>
            <input
              id={nameId}
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Budi — Product Lead / Trip Organizer"
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
            />
          </div>

          <div>
            <label htmlFor={messageId} className="block text-xs font-mono text-slate-400 mb-1.5">
              Brief Scope or Route Details
            </label>
            <textarea
              ref={messageRef}
              id={messageId}
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share timeline, goals, or target dates..."
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyClick}
                className="text-xs font-mono text-slate-400 hover:text-white underline cursor-pointer"
              >
                Or copy {CONTACT_EMAIL}
              </button>
              <span role="status" className="text-xs font-mono accent-text">
                {copyStatus === 'copied'
                  ? 'Copied!'
                  : copyStatus === 'failed'
                    ? 'Copy failed'
                    : ''}
              </span>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-950 accent-bg hover:opacity-90 transition cursor-pointer"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
