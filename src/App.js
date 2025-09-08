// App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AnimeForm from "./pages/AnimeForm";
import AnimeList from "./pages/AnimeList";
import AnimeDetail from "./pages/AnimeDetail"; // ✅ import detail page
import "./index.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<AnimeList />} />
        <Route path="/add" element={<AnimeForm />} />
        <Route path="/anime/:id" element={<AnimeDetail />} /> {/* ✅ new route */}
      </Routes>
    </Router>
  );
}

export default App;
