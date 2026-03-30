
import CharacterCard_Props from './CharacterCard_Props.jsx'
import Header from './header.jsx';
import './CharacterCard.css'

function Props() {
   const characters = [
    { name: "Alice", job: "Engineer", age: 29 },
    { name: "Bob", job: "Designer", age: 34 },
    { name: "Charlie", job: "Teacher", age: 41 }
  ];
  return (
    <div className="app">
      <Header></Header>
      <div className="card-list">
        {characters.map((char, index) => (
          <CharacterCard_Props
            key={index}
            name={char.name}
            job={char.job}
            age={char.age}
          />
        ))}
      </div>
    </div>
  );

}
export default Props