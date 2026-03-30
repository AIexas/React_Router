import { useState } from 'react';
import './App.css'
import CharacterCard from'./CharacterCard.jsx'
import './CharacterCard.css'
import './header.css'
import Header from './header.jsx'
import CharacterList from "./CharacterList";
import Form from "./CharacterForm.jsx";
import {data} from "./data/characters";

function Crude() {
  const [characters, setCharacters] = useState(data);
  const [formData, setFormData] = useState({ name: "", age: "", job: "", img: "" });
  const [editId, setEditId] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editId) {
      setCharacters((prev) =>
        prev.map((char) => (char.id === editId ? { ...formData, id: editId } : char))
      );
      setEditId(null);
    } else {
      const newChar = { ...formData, id: Date.now() };
      setCharacters((prev) => [...prev, newChar]);
    }
    
    setFormData({ name: "", age: "", job: "", img: "" });
  };

  const handleDelete = (id) => {
    setCharacters((prev) => prev.filter((char) => char.id !== id));
  };

  const handleStartEdit = (char) => {
    setFormData(char);
    setEditId(char.id);
  };
  console.log("Current Form Data:", formData, "Edit ID:", editId);
  return (
    
    <div className="container">
      <Header
      />
      <Form
        formData={formData}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        isEditing={!!editId}
      />
      <CharacterList
        characters={characters}
        onDelete={handleDelete}
        onEdit={handleStartEdit}
      />
    </div>
  );
}

export default Crude;