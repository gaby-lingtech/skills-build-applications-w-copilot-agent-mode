import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Activity = { type: string; minutes: number; points: number };

const loadActivities = () => getJson<{ activities: Activity[] }>('/api/activities');

export default function Activities() {
  return (
    <CapabilityCard<{ activities: Activity[] }>
      title="Activities"
      description="Track student activity minutes and points."
      loadData={loadActivities}
      emptyText="No activities recorded."
      renderItems={({ activities }) => activities.length === 0
        ? <p>No activities recorded.</p>
        : <ul>{activities.map((activity, index) => (
          <li key={`${activity.type}-${index}`}>{activity.type}: {activity.minutes} minutes, {activity.points} points</li>
        ))}</ul>}
    />
  );
}
