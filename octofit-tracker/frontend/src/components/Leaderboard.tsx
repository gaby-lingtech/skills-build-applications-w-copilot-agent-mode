import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

const loadLeaderboard = () => getJson<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard');

export default function Leaderboard() {
  return (
    <CapabilityCard<{ leaderboard: LeaderboardEntry[] }>
      title="Leaderboard"
      description="Compare team point totals."
      loadData={loadLeaderboard}
      emptyText="No leaderboard scores available."
      renderItems={({ leaderboard }) => leaderboard.length === 0
        ? <p>No leaderboard scores available.</p>
        : <ol>{leaderboard.map((entry) => (
          <li key={`${entry.teamName}-${entry.rank}`}>{entry.teamName}: {entry.totalPoints} points</li>
        ))}</ol>}
    />
  );
}
