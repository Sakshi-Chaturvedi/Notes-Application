import { Route, Routes } from "react-router-dom";
import Home from "../components/MainContent/Home";
import AddNotes from "../components/Notes/AddNotes";
import NoteDetails from "../components/Notes/NoteDetails";
import EditNotes from "../components/Notes/EditNote";

const MainRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/addNote" element={<AddNotes />} />
      <Route path="/note/:id" element={<NoteDetails />} />
      <Route path="editnote/:id" element={<EditNotes />} />
    </Routes>
  );
};

export default MainRoute;
