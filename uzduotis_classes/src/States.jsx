import { useState } from 'react';
import './App.css'
import CharacterCard_States from'./CharacterCard_States.jsx'
import './CharacterCard.css'
import './header.css'
import Header from './header.jsx'
import {data} from './data/characters.js'
function States() {
  const [characters, setCharacters] = useState(data);

  return (
    <div>
      <Header title="Character catalog" />
      <div className='cards'>
        {/* We map through the array here */}
        {characters.map((char) => (
          <CharacterCard_States
            key={char.id}     // Essential for React to track list items
            name={char.name}
            age={char.age}
            job={char.job}
            image={char.img} 
          />
        ))}
      </div>
    </div>
  );
}
export default States;
