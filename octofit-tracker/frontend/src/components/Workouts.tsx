import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Workout = { title: string; reason: string };

const userEmail = encodeURIComponent('mona@example.com');
const loadWorkouts = () => getJson<{ suggestions: Workout[] }>(`/api/workouts/suggestions/${userEmail}`);

export default function Workouts() {
  return (
    <CapabilityCard<{ suggestions: Workout[] }>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      loadData={loadWorkouts}
      emptyText="No workout suggestions available."
      renderItems={({ suggestions }) => suggestions.length === 0
        ? <p>No workout suggestions available.</p>
        : <ul>{suggestions.map((workout, index) => (
          <li key={`${workout.title}-${index}`}><strong>{workout.title}</strong>: {workout.reason}</li>
        ))}</ul>}
    />
  );
}
