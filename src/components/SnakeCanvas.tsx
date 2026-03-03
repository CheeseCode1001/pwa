import { useRef, useState } from "react";
import { SnakeEngine } from "../game/SnakeEngine";
import { ParticleSystem } from "../game/ParticleSystem";
import { AIController } from "../game/AIController";
import { useGameLoop } from "../hooks/useGameLoop";

interface Props {
  aiEnabled: boolean;
}

export default function SnakeCanvas({ aiEnabled }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [engine] = useState(() => new SnakeEngine(20));
  const [particles] = useState(() => new ParticleSystem());
  const [aiMode, setAiMode] = useState(aiEnabled);


  const box = 20;

  useGameLoop(() => {
    if (aiMode) {
      engine.setDirection(AIController.nextMove(engine));
    }

    const oldScore = engine.score;
    engine.update();

    if (engine.score > oldScore) {
      particles.spawn(engine.snake[0]);
    }

    particles.update();

    const ctx = canvasRef.current!.getContext("2d")!;
    ctx.clearRect(0, 0, 400, 400);

    // Draw snake
    engine.snake.forEach(s => {
      ctx.fillStyle = "lime";
      ctx.fillRect(s.x * box, s.y * box, box, box);
    });

    // Animated head
    const head = engine.snake[0];
    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(
      head.x * box + box / 2,
      head.y * box + box / 2,
      6 + Math.sin(Date.now() * 0.01) * 2,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Food
    ctx.fillStyle = "red";
    ctx.fillRect(engine.food.x * box, engine.food.y * box, box, box);

    particles.draw(ctx, box);
  }, engine.speed);

  return (
    <>
      <canvas ref={canvasRef} width={400} height={400} />
      <button onClick={() => setAiMode(!aiMode)}>
        Toggle AI
      </button>
    </>
  );
}