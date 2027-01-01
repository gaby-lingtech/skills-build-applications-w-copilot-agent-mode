import { CapabilityCard } from './CapabilityCard.js';

type Workout = { title: string; reason: string };

export default function Workouts() {
  const userEmail = encodeURIComponent('mona@example.com');
  return (
    <CapabilityCard<{ suggestions: Workout[] }>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      endpoint={`/api/workouts/suggestions/${userEmail}`}
      emptyText="No workout suggestions available."
      renderItems={({ suggestions }) => suggestions.length === 0
        ? <p>No workout suggestions available.</p>
        : <ul>{suggestions.map((workout, index) => (
          <li key={`${workout.title}-${index}`}><strong>{workout.title}</strong>: {workout.reason}</li>
        ))}</ul>}
    />
  );
}
