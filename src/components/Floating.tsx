import { useState } from 'react';
import { Link } from 'react-router-dom';
import { contact, cookies } from '../content';

export function WhatsAppFab() {
  const href = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;
  return (
    <a className="wa-fab" href={href} target="_blank" rel="noopener" aria-label="Conversar no WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 6.9L3 29l6.5-2c1.9 1 4.1 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.3c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.9 1.2 1.3-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5.1 10 10 5.2 16 5.2S26.9 10 26.9 15.8 22 26.3 16 26.3zm6-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.1 1.4 3.4c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
      </svg>
      <span className="wa-fab__label">Fale no WhatsApp</span>
    </a>
  );
}

const KEY = 'eloforja-cookies';
export function CookieBanner() {
  const [show, setShow] = useState(() => {
    try {
      return !localStorage.getItem(KEY);
    } catch {
      return true;
    }
  });
  if (!show) return null;
  const ok = () => {
    try {
      localStorage.setItem(KEY, new Date().toISOString());
    } catch {
      /* armazenamento indisponível: só fecha */
    }
    setShow(false);
  };
  return (
    <div className="cookie" role="region" aria-label="Aviso de cookies">
      <p>
        {cookies.text} <Link to="/privacidade">{cookies.link}</Link>.
      </p>
      <button className="btn btn--ink btn--sm" onClick={ok}>{cookies.accept}</button>
    </div>
  );
}
