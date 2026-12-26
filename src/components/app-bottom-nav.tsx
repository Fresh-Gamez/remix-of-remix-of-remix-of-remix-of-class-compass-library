import { Link, useRouterState } from '@tanstack/react-router';
import { LibraryBig, Clapperboard } from 'lucide-react';

export type AppSection = 'library' | 'radio' | 'television' | 'games';

/** Television is Fresh TV; the name is kept for existing callers. */
export function isEntertainmentPath(pathname: string) {
  return pathname === '/freshflix' || pathname.startsWith('/freshflix/');
}

export function isRadioPath(pathname: string) {
  return pathname === '/radio' || pathname.startsWith('/radio/');
}

export function isGamesPath(pathname: string) {
  return pathname === '/games' || pathname.startsWith('/games/');
}

export function appSection(pathname: string): AppSection {
  if (isGamesPath(pathname)) return 'games';
  if (isEntertainmentPath(pathname)) return 'television';
  if (isRadioPath(pathname)) return 'radio';
  return 'library';
}

const tabs = [
  { section: 'library', to: '/', label: 'Library', Icon: LibraryBig },
  { section: 'entertainment', to: '/entertainment', label: 'Entertainment', Icon: Clapperboard },
] as const;

/** Group all media sections under the Entertainment hub without changing their themes. */
export function AppBottomNav() {
  // state.location is the destination as soon as a navigation starts, so the tab flips on tap.
  const pathname = useRouterState({ select: s => s.location.pathname });
  const pending = useRouterState({ select: s => s.status === 'pending' });
  const current = pathname === '/entertainment' || appSection(pathname) !== 'library' ? 'entertainment' : 'library';
  return (
    <nav className="app-bottom-nav" aria-label="App sections">
      {tabs.map(({ section, to, label, Icon }) => {
        const active = current === section;
        return (
          <Link key={section} to={to} data-active={active} data-pending={pending && active} aria-current={active ? 'page' : undefined}>
            <span className="app-bottom-nav-icon"><Icon strokeWidth={2.25} aria-hidden="true" /></span>
            <span className="app-bottom-nav-label">
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
