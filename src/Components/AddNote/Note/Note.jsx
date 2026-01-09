// import { MdDelete } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import "./Note.css";

const Note = ({ note, onDelete }) => {
  return (
    <div className="note">
      <p>{note.text}</p>
      <div className="note-footer">{note.date}</div>
      <RiDeleteBin6Line onClick={() => onDelete(note.id)} />
    </div>
  );
};
export default Note;
