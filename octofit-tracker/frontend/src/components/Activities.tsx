import { CapabilityCard } from './CapabilityCard.js';

type Activity = { type: string; minutes: number; points: number };

export default function Activities() {
  return (
    <CapabilityCard<{ activities: Activity[] }>
      title="Activities"
      description="Track student activity minutes and points."
      endpoint="/api/activities"
      emptyText="No activities recorded."
      renderItems={({ activities }) => activities.length === 0
        ? <p>No activities recorded.</p>
        : <ul>{activities.map((activity, index) => (
          <li key={`${activity.type}-${index}`}>{activity.type}: {activity.minutes} minutes, {activity.points} points</li>
        ))}</ul>}
    />
  );
}
