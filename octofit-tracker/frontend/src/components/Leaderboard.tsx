import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  return (
    <CapabilityCard<{ leaderboard: LeaderboardEntry[] }>
      title="Leaderboard"
      description="Compare team point totals."
      endpoint="/api/leaderboard"
      emptyText="No leaderboard scores available."
      renderItems={({ leaderboard }) => leaderboard.length === 0
        ? <p>No leaderboard scores available.</p>
        : <ol>{leaderboard.map((entry) => (
          <li key={`${entry.teamName}-${entry.rank}`}>{entry.teamName}: {entry.totalPoints} points</li>
        ))}</ol>}
    />
  );
}
