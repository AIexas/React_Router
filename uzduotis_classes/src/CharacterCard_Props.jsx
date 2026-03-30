
import './CharacterCard.css'

function CharacterCard_Props({ name, job, age }) {
  return (
    <div className="character-card">
      <h2>{name}</h2>
      <p><strong>Job:</strong> {job}</p>
      <p><strong>Age:</strong> {age}</p>
    </div>
  );
}
export default CharacterCard_Props