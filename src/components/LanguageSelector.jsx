import { useEffect, useRef, useState } from 'react';
import { SUPPORTED_LANGUAGES } from '../i18n/languages';

export default function LanguageSelector({ language, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const current = SUPPORTED_LANGUAGES.find(({ code }) => code === language) ?? SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="language-selector" ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        className="language-selector-trigger"
        aria-label={`Select language, current: ${current.nativeLabel}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="website-language-options"
        onClick={() => setOpen((value) => !value)}
      >
        <span>{current.nativeLabel}</span><i aria-hidden="true">⌄</i>
      </button>
      {open && (
        <div id="website-language-options" className="language-selector-menu" role="listbox" aria-label="Languages">
          {SUPPORTED_LANGUAGES.map((item) => (
            <button
              type="button"
              role="option"
              aria-selected={item.code === language}
              className={item.code === language ? 'active' : ''}
              key={item.code}
              onClick={() => { onChange(item.code); setOpen(false); }}
            >
              <span>{item.nativeLabel}</span><small>{item.label}</small>{item.code === language && <b aria-hidden="true">✓</b>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
