import React, { useEffect, useState } from "react";
import "./index.css";
import { nanoid } from "nanoid";
import AddNote from "./Components/AddNote/AddNote";
import Note from "./Components/AddNote/Note/Note";
import Search from "./Components/AddNote/Search/Search";
import Title from "./Components/AddNote/Title/Title";

const saveNotes = () => {
  const saved = localStorage.getItem("data");
  return saved ? JSON.parse(saved) : [];
};

const App = () => {
  const [notes, setNotes] = useState(saveNotes());
  const [search, setSearch] = useState("");

  const handleAdd = (inputText) => {
    const currentDate = new Date().toLocaleDateString();
    const newNote = { id: nanoid(), text: inputText, date: currentDate };
    setNotes([...notes, newNote]);
  };

  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleSearch = (searchTerm) => {
    setSearch(searchTerm);
  };

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(notes));
  }, [notes]);

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      {/* Use Search.jsx only */}
      <Title />
      <Search handleSearch={handleSearch} />

      <div className="notes-list">
        <AddNote handleAddNote={handleAdd} />
        {filteredNotes.map((noteItem) => (
          <Note key={noteItem.id} note={noteItem} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default App;
