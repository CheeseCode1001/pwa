export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export interface Point {
  x: number;
  y: number;
}

export class SnakeEngine {
  gridSize: number;
  snake: Point[];
  direction: Direction;
  food: Point;
  score: number;
  level: number;
  speed: number;
  isGameOver: boolean;

  constructor(gridSize: number) {
    this.gridSize = gridSize;
    this.snake = [{ x: 10, y: 10 }];
    this.direction = "RIGHT";
    this.food = this.randomFood();
    this.score = 0;
    this.level = 1;
    this.speed = 6;
    this.isGameOver = false;
  }

  randomFood(): Point {
    return {
      x: Math.floor(Math.random() * this.gridSize),
      y: Math.floor(Math.random() * this.gridSize)
    };
  }

  setDirection(dir: Direction) {
    this.direction = dir;
  }

  update() {
    if (this.isGameOver) return;

    const head = { ...this.snake[0] };

    if (this.direction === "LEFT") head.x--;
    if (this.direction === "RIGHT") head.x++;
    if (this.direction === "UP") head.y--;
    if (this.direction === "DOWN") head.y++;

    if (
      head.x < 0 ||
      head.y < 0 ||
      head.x >= this.gridSize ||
      head.y >= this.gridSize ||
      this.snake.some(s => s.x === head.x && s.y === head.y)
    ) {
      this.isGameOver = true;
      return;
    }

    this.snake.unshift(head);

    if (head.x === this.food.x && head.y === this.food.y) {
      this.score++;
      this.level = Math.floor(this.score / 5) + 1;
      this.speed = 6 + this.level * 0.8;
      this.food = this.randomFood();
    } else {
      this.snake.pop();
    }
  }
}