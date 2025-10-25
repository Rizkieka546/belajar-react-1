import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import { NoteProvider } from "./context/NoteContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

function Navbar() {
  const { toggleTheme } = useTheme();
  return (
    <nav className="p-4 flex justify-between bg-blue-500 text-white">
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/about">Tentang</Link>
      </div>
      <button onClick={toggleTheme}>🌓</button>
    </nav>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <NoteProvider>
        <BrowserRouter>
          <Navbar />
          <div className="p-6 max-w-lg mx-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </div>
        </BrowserRouter>
      </NoteProvider>
    </ThemeProvider>
  );
}
