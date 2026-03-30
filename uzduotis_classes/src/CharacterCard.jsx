import './CharacterCard.css';

const CharacterCard = ({ character, onDelete, onEdit }) => {
  return (
    <div className="character_card">
      <div className="image_container">
        <img src={character.img} alt={character.name} />
      </div>
      <h3>{character.name}</h3>
      <p>Name: {character.name}</p>
      <p>Age: {character.age}</p>
      <p>Job: {character.job}</p>
      
      <div className="card_actions">
        <button onClick={() => onEdit(character)} className="edit_btn">Edit</button>
        <button onClick={() => onDelete(character.id)} className="delete_btn">Delete</button>
      </div>
    </div>
  );
};

export default CharacterCard;