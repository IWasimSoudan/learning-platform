import ReaderPage from './ReaderView';
import { stories } from '@/lib/content/stories';

export function generateStaticParams() {
  return stories.map((story) => ({ storyId: story.id }));
}

export default function Page() {
  return <ReaderPage />;
}
