import { useState } from "react";
import "./Note/Note.css";
import "./AddNote.css";
// import { RiDeleteBin6Line } from "react-icons/ri";

const CHAR_LIMIT = 10;

const AddNote = ({ handleAddNote }) => {
  const [input, setInput] = useState("");

  const handleInputChange = (event) => {
    const value = event.target.value;

    if (value.length <= CHAR_LIMIT) {
      setInput(value);
    } else {
      alert("You have reached you character limit");
    }
  };

  const handleSaveClick = () => {
    handleAddNote(input);
    setInput("");
  };

  return (
    <div className="note add-note">
      <textarea
        cols={10}
        rows={4}
        value={input}
        placeholder="Type the values for list"
        onChange={handleInputChange}
      />
      <div className="note-footer">
        <button className="btn" onClick={handleSaveClick}>
          Add
        </button>
        {/* <button className="btn">
          <RiDeleteBin6Line />
        </button> */}
      </div>
    </div>
  );
};

export default AddNote;
