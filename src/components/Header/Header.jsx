import { useForm } from "react-hook-form";
import "./Header.css";
import { useContext } from "react";
import { ThemeContext } from "../../Wrapper";
import { useNavigate } from "react-router-dom";
import { SearchContext } from "../../SearchContext";

const Header = () => {
  const Navigate = useNavigate();

  const { searchText, setSearchText } = useContext(SearchContext);

  const { register, handleSubmit, reset } = useForm();

  const { theme, toggleTheme } = useContext(ThemeContext);

  const onSubmit = () => {
    reset();
  };

  const handleAddNote = () => {
    Navigate("/addNote");
  };

  return (
    <div className="header">
      <div className="Hpart1">
        <span className="material-symbols-outlined">description</span>
        <h1>Notes App</h1>
      </div>

      <div className="Hpart2">
        <form onSubmit={handleSubmit(onSubmit)}>
          <span class="material-symbols-outlined">search</span>
          <input
            className="searchBar"
            type="text"
            placeholder="Search Notes..."
            {...register("search")}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </form>
      </div>

      <div className="Hpart3">
        <button onClick={handleAddNote} className="addNotes">
          Add Note
        </button>
        <button onClick={toggleTheme}>
          <span className="material-symbols-outlined">
            {theme === "light" ? "dark_mode" : "light_mode"}
          </span>
        </button>
      </div>
    </div>
  );
};

export default Header;
