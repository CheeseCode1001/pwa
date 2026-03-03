import { useState, useCallback } from "react";
import SnakeCanvas from "./components/SnakeCanvas";
import "./App.css";

export default function App() {
  const [aiEnabled, setAiEnabled] = useState<boolean>(false);
  const [gameKey, setGameKey] = useState<number>(0);

  // Force full engine reset by remounting canvas
  const handleRestart = useCallback(() => {
    setGameKey(prev => prev + 1);
  }, []);

  return (
    <div className="app-container">
      <h1 className="title">Snake Pro</h1>

      <SnakeCanvas
        key={gameKey}
        aiEnabled={aiEnabled}
      />

      <div className="controls">
        <button onClick={() => setAiEnabled(prev => !prev)}>
          {aiEnabled ? "Disable AI" : "Enable AI"}
        </button>

        <button onClick={handleRestart}>
          Restart Game
        </button>
      </div>

      <footer className="footer">
        <p>Built with React + TypeScript + Canvas</p>
      </footer>
    </div>
  );
}