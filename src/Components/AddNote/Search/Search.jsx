import "./search.css";
import { IoSearch } from "react-icons/io5";

const Search = ({ handleSearch }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search Notes"
        onChange={(e) => handleSearch(e.target.value)}
      />
      <IoSearch />
    </div>
  );
};

export default Search;
