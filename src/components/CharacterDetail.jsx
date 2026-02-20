function CharacterDetail({ character, onClose }) {

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          X
        </button>

        <img src={character.image} alt={character.name} />

        <h2>{character.name}</h2>

        <p><strong>Status:</strong> {character.status}</p>
        <p><strong>Species:</strong> {character.species}</p>
        <p><strong>Gender:</strong> {character.gender}</p>
        <p><strong>Origin:</strong> {character.origin.name}</p>
      </div>
    </div>
  );
}

export default CharacterDetail;