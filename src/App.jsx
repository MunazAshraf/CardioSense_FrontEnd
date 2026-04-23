import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Prediction from "./pages/Prediction";
import Result from "./pages/Result";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/prediction" element={<Prediction />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;