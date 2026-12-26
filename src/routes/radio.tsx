import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/radio')({
  staticData: { sitemap: false },
  beforeLoad: ({ params, location }) => { throw redirect({ href: `/music${location.searchStr}${location.hash ? "#" + location.hash : ""}`, statusCode: 301 }); },
});
