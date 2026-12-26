import { LandscapeRow } from './LandscapeCard';
import { educationCard, type EducationGroup } from '@/lib/tube/educational-videos';
export function EducationShelf({ group }: { group: EducationGroup }) {
  return <LandscapeRow title={group.title} items={group.videos.slice(0, 14).map(educationCard)} educationSlug={group.slug} />;
}
