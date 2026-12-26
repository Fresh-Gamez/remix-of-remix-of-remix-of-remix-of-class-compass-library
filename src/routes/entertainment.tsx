import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { pageMeta } from '@/lib/site';
import musicLogo from '@/assets/fresh-music-logo.jpg.asset.json';
import flixLogo from '@/assets/fresh-flix-logo.png.asset.json';
import gamesLogo from '@/assets/fresh-games-logo.jpg.asset.json';

export const Route = createFileRoute('/entertainment')({
  staticData: { sitemap: true },
  head: () => pageMeta({
    path: '/entertainment',
    title: "Entertainment | Fresh Teacher's Platform",
    description: 'Listen to Fresh Music, watch Fresh Flix, or play Fresh Games. Choose your entertainment in one place.',
  }),
  component: EntertainmentPage,
});

const destinations = [
  { to: '/radio', name: 'Fresh Music', description: 'Radio & songs', logo: musicLogo },
  { to: '/freshflix', name: 'Fresh Flix', description: 'Movies & live TV', logo: flixLogo },
  { to: '/games', name: 'Fresh Games', description: 'Free online games', logo: gamesLogo },
] as const;

function EntertainmentPage() {
  return <section className="entertainment-page" aria-labelledby="entertainment-title">
    <header className="entertainment-heading">
      <p className="entertainment-eyebrow">Fresh Teacher's Platform</p>
      <h1 id="entertainment-title">Entertainment</h1>
      <p>Listen, watch or play. Choose your next stop.</p>
    </header>
    <div className="entertainment-grid">
      {destinations.map(({ to, name, description, logo }, index) => (
        <Link key={to} to={to} className="entertainment-card" aria-label={name}>
          <span className="entertainment-card-icon"><img src={logo.url} alt="" width={96} height={96} fetchPriority={index === 0 ? 'high' : 'auto'} /></span>
          <h2>{name}</h2>
          <p>{description}</p>
          <span className="entertainment-card-open">Explore <ArrowUpRight aria-hidden="true" size={18} /></span>
        </Link>
      ))}
    </div>
  </section>;
}