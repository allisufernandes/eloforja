import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { brand, contact, footer, nav } from '../content';
import { fitText } from '../lib/reveals';
import { Logo } from './Mark';

const year = new Date().getFullYear();

export function Footer() {
  const wm = useRef<HTMLSpanElement>(null);
  useEffect(() => (wm.current ? fitText(wm.current) : undefined), []);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__about">
            <Logo light />
            <p>{footer.blurb}</p>
            <p className="footer__iso">{footer.isoNote}</p>
          </div>
          <div>
            <p className="eyebrow eyebrow--dim">Navegação</p>
            <ul className="footer__list">
              {nav.map((n) => (
                <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
              ))}
              <li><Link to="/privacidade">Política de privacidade</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow eyebrow--dim">Fale com a gente</p>
            <ul className="footer__list">
              <li><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener">WhatsApp {contact.whatsappLabel}</a></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.instagram} target="_blank" rel="noopener">Instagram {contact.instagramHandle}</a></li>
              {contact.linkedin && <li><a href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>}
            </ul>
          </div>
        </div>
        <div className="footer__wm" aria-hidden="true">
          <span ref={wm} className="footer__wm-text">ELO <em>FORJA</em></span>
        </div>
        <div className="footer__legal">
          <span>© {year} ELO Forja · CNPJ {contact.cnpj}</span>
          <span>{brand.reach}</span>
          <Link to="/privacidade">Privacidade e LGPD</Link>
        </div>
      </div>
    </footer>
  );
}
