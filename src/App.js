import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";
import songs from "./data/songs";
import { useState } from "react";
import "./styles/main.css";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="app">

      <Sidebar />

      <div className="main">
        <Routes>
          <Route path="/" element={<Home 
            setCurrentIndex={setCurrentIndex} 
            currentIndex={currentIndex}
          />} />
          <Route path="/search" element={<Home setCurrentIndex={setCurrentIndex} />} />
        </Routes>
      </div>

      <Player 
        songs={songs}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />

    </div>
  );
}

export default App;