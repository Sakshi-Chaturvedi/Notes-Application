import { createContext, useState, useEffect } from "react";

export const NotesContext = createContext(null);
export const ThemeContext = createContext(null);

const Wrapper = (props) => {

  // ✅ Load Notes from LocalStorage
  const [notes, setNotes] = useState(() => {
    const storedNotes = localStorage.getItem("myNotes");
    return storedNotes ? JSON.parse(storedNotes) : [];
  });

  // ✅ Save Notes to LocalStorage whenever they change
  useEffect(() => {
    localStorage.setItem("myNotes", JSON.stringify(notes));
  }, [notes]);

  const [theme, setTheme] = useState("light");

  useEffect(() => {
    if (theme === "light") {
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.remove("light-theme");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <NotesContext.Provider value={{ notes, setNotes }}>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {props.children}
      </ThemeContext.Provider>
    </NotesContext.Provider>
  );
};

export default Wrapper;
