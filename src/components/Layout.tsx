import { type ReactNode, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Bookmark, CalendarDays, Compass, Sun } from 'lucide-react';
import { RUMBOS } from '../data/rumbos';
import type { RumboId } from '../engine/types';

interface LayoutProps {
  children: ReactNode;
  activeRumbo: RumboId;
}

const NAV_ITEMS = [
  { to: '/', label: 'Hoy', icon: Sun, end: true },
  { to: '/mi-tonalli', label: 'Mi Tonalli', icon: Compass, end: false },
  { to: '/trecena', label: 'Trecena', icon: CalendarDays, end: false },
  { to: '/explorar', label: 'Explorar', icon: BookOpen, end: false },
  { to: '/guardados', label: 'Guardados', icon: Bookmark, end: false },
];

export function Layout({ children, activeRumbo }: LayoutProps) {
  useEffect(() => {
    document.documentElement.setAttribute('data-rumbo', activeRumbo);
  }, [activeRumbo]);

  const rumboInfo = RUMBOS[activeRumbo];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" className="brand" aria-label="Tonalamatl 2.0 — Inicio">
            <img src="/icons/icon.svg" alt="" className="brand-mark" />
            <div>
              <div className="brand-title">Tonalamatl</div>
              <div className="brand-tag">Edición 2.0</div>
            </div>
          </NavLink>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <Icon size={15} strokeWidth={2} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="rumbo-dot-indicator" title={`Rumbo activo: ${rumboInfo.nombre}`}>
            <span className="rumbo-dot" aria-hidden="true" />
            <span>{rumboInfo.direccion.split(' · ')[0]}</span>
          </div>
        </div>
      </header>

      <main className="page-main">{children}</main>

      <footer className="app-footer">
        <p>
          <strong>Tonalamatl 2.0</strong> · Correlación de Alfonso Caso (ancla 13 de agosto de 1521 juliano = 1 Coatl).
        </p>
        <p>
          Lectura documental inspirada en los códices Borgia, Borbónico, Telleriano-Remensis y fuentes etnohistóricas.
        </p>
      </footer>

      <nav className="bottom-nav" aria-label="Navegación móvil">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `bottom-nav-link${isActive ? ' active' : ''}`}
          >
            <Icon size={19} strokeWidth={1.9} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
