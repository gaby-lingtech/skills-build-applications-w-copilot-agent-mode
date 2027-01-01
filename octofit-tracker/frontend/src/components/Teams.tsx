import { CapabilityCard } from './CapabilityCard.js';

type Team = { name: string; members: unknown[] };

export default function Teams() {
  return (
    <CapabilityCard<{ teams: Team[] }>
      title="Teams"
      description="Manage teams and members."
      endpoint="/api/teams"
      emptyText="No teams found."
      renderItems={({ teams }) => teams.length === 0
        ? <p>No teams found.</p>
        : <ul>{teams.map((team, index) => (
          <li key={`${team.name}-${index}`}>{team.name} - {team.members.length} member(s)</li>
        ))}</ul>}
    />
  );
}
