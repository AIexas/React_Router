import './CharacterCard.css';

function CharacterCard_States(props) {
  return (
    <div className="character_card">
      <div className='image_container'><img src={props.image} alt="" /></div>
      <h3>{props.name}</h3>
      <p>Name:{props.name}</p>
      <p>Job:{props.job}</p>
      <p>Age:{props.age}</p>
    </div>
  );
}
export default CharacterCard_States