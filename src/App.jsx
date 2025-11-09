import Header from "./components/Header/Header";
import MainRoute from "./routes/MainRoute";
import { useLocation } from "react-router-dom";
import { SearchProvider } from "./SearchContext"; // ✅ IMPORT

function App() {
  const location = useLocation();
  const showHeader = location.pathname === "/"; // header sirf home pr

  return (
    <SearchProvider>
      <div className="main">
        {showHeader && <Header />}
        <MainRoute />
      </div>
    </SearchProvider>
  );
}

export default App;
