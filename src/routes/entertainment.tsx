import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Gamepad2, Radio, Tv } from 'lucide-react';
import { pageMeta } from '@/lib/site';

export const Route = createFileRoute('/entertainment')({
  staticData: { sitemap: true },
  head: () => pageMeta({
    path: '/entertainment',
    title: "Entertainment | Fresh Teacher's Platform",
    description: 'Listen to Fresh Radio, watch Fresh TV, or play Fresh Games. Choose your entertainment in one place.',
  }),
  component: EntertainmentPage,
});

const destinations = [
  { to: '/radio', name: 'Fresh Radio', description: 'Live stations, songs and musicians.', Icon: Radio },
  { to: '/freshflix', name: 'Fresh TV', description: 'Live television, movies and series.', Icon: Tv },
  { to: '/games', name: 'Fresh Games', description: 'Discover and play free online games.', Icon: Gamepad2 },
] as const;

function EntertainmentPage() {
  return <section className="entertainment-page" aria-labelledby="entertainment-title">
    <header className="entertainment-heading">
      <p className="entertainment-eyebrow">Fresh Teacher's Platform</p>
      <h1 id="entertainment-title">Entertainment</h1>
      <p>Listen, watch or play. Choose your next stop.</p>
    </header>
    <div className="entertainment-grid">
      {destinations.map(({ to, name, description, Icon }) => (
        <Link key={to} to={to} className="entertainment-card" aria-label={name}>
          <span className="entertainment-card-icon"><Icon aria-hidden="true" strokeWidth={1.7} /></span>
          <h2>{name}</h2>
          <p>{description}</p>
          <span className="entertainment-card-open">Explore <ArrowUpRight aria-hidden="true" size={18} /></span>
        </Link>
      ))}
    </div>
  </section>;
}