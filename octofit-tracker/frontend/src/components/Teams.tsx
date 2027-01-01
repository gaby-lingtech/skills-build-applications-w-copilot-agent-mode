import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Team = { name: string; members: unknown[] };

const loadTeams = () => getJson<{ teams: Team[] }>('/api/teams');

export default function Teams() {
  return (
    <CapabilityCard<{ teams: Team[] }>
      title="Teams"
      description="Manage teams and members."
      loadData={loadTeams}
      emptyText="No teams found."
      renderItems={({ teams }) => teams.length === 0
        ? <p>No teams found.</p>
        : <ul>{teams.map((team, index) => (
          <li key={`${team.name}-${index}`}>{team.name} - {team.members.length} member(s)</li>
        ))}</ul>}
    />
  );
}
