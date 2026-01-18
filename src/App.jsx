import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/home.jsx";
import About from "./components/about.jsx";
import Team from "./components/team.jsx";
import Gallery from "./components/gallery.jsx";
import Contact from "./components/contact.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;