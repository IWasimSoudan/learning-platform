import GamePage from './GameView';
import { games } from '@/lib/content/games';

export function generateStaticParams() {
  return games.map((game) => ({ gameId: game.id }));
}

export default function Page() {
  return <GamePage />;
}
