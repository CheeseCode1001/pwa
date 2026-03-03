import { SnakeEngine, type Direction } from "./SnakeEngine";

export class AIController {
  static nextMove(engine: SnakeEngine): Direction {
    const head = engine.snake[0];
    const food = engine.food;

    if (food.x > head.x) return "RIGHT";
    if (food.x < head.x) return "LEFT";
    if (food.y > head.y) return "DOWN";
    return "UP";
  }
}