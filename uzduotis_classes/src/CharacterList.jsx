import CharacterCard from "./CharacterCard";

const CharacterList = ({ characters, onDelete, onEdit }) => {
  return (
    <div className="character_grid">
      {characters.map((char) => (
        <CharacterCard
          key={char.id}
          character={char}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default CharacterList;