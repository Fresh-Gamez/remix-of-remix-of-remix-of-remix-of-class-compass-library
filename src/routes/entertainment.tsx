import { createFileRoute, Link, linkOptions } from '@tanstack/react-router';
import { ArrowUpRight, GraduationCap, Radio, Tv } from 'lucide-react';
import { pageMeta } from '@/lib/site';
import musicLogo from '@/assets/fresh-music-logo.jpg.asset.json';
import flixLogo from '@/assets/fresh-flix-logo.png.asset.json';
import gamesLogo from '@/assets/fresh-games-logo.jpg.asset.json';

export const Route = createFileRoute('/entertainment')({
  staticData: { sitemap: true },
  head: () => pageMeta({
    path: '/entertainment',
    title: "Entertainment | Fresh Teacher's Platform",
    description: 'Explore movies on FreshFlix, live Fresh Radio and Fresh TV, educational videos on FreshTube, songs on Fresh Music, and Fresh Games.',
  }),
  component: EntertainmentPage,
});

const destinations = [
  { link: linkOptions({ to: '/freshflix', search: { page: 1 } }), name: 'FreshFlix', description: 'Movies', logo: flixLogo, Icon: null },
  { link: linkOptions({ to: '/radio/live', search: {} }), name: 'Fresh Radio', description: 'Live Radio', logo: null, Icon: Radio },
  { link: linkOptions({ to: '/freshflix/live', search: {} }), name: 'Fresh TV', description: 'Live TV', logo: null, Icon: Tv },
  { link: linkOptions({ to: '/freshflix/education/$slug', params: { slug: 'all' }, search: { q: '', page: 1 } }), name: 'FreshTube', description: 'Educational Videos', logo: null, Icon: GraduationCap },
  { link: linkOptions({ to: '/radio/artists', search: { letter: 'All', q: '', page: 1 } }), name: 'Fresh Music', description: 'Songs', logo: musicLogo, Icon: null },
  { link: linkOptions({ to: '/games' }), name: 'Fresh Games', description: 'Online Games', logo: gamesLogo, Icon: null },
] as const;

function EntertainmentPage() {
  return <section className="entertainment-page" aria-labelledby="entertainment-title">
    <header className="entertainment-heading">
      <p className="entertainment-eyebrow">Fresh Teacher's Platform</p>
      <h1 id="entertainment-title">Entertainment</h1>
      <p>Listen, watch or play. Choose your next stop.</p>
    </header>
    <div className="entertainment-grid">
      {destinations.map(({ link, name, description, logo, Icon }, index) => (
        <Link key={name} {...link} className="entertainment-card" aria-label={name}>
          <span className={`entertainment-card-icon${logo ? '' : ' entertainment-card-symbol'}`}>
            {logo ? <img src={logo.url} alt="" width={96} height={96} fetchPriority={index === 0 ? 'high' : 'auto'} /> : Icon && <Icon aria-hidden="true" strokeWidth={1.8} />}
          </span>
          <h2>{name}</h2>
          <p>{description}</p>
          <span className="entertainment-card-open">Explore <ArrowUpRight aria-hidden="true" size={18} /></span>
        </Link>
      ))}
    </div>
  </section>;
}