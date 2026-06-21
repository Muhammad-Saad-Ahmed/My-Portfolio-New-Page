import React, { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, Award, Sparkles } from "lucide-react";

export default function SnakeSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      const saved = localStorage.getItem("saad_snake_highscore");
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });
  const [gameOver, setGameOver] = useState(false);

  // Snake Directions: [dx, dy]
  const directionRef = useRef<[number, number]>([1, 0]);
  const snakeRef = useRef<Array<[number, number]>>([[5, 5], [4, 5], [3, 5]]);
  const foodRef = useRef<[number, number]>([10, 10]);
  const loopRef = useRef<number | null>(null);

  const GRID_SIZE = 15;
  const CELL_SIZE = 20;

  const generateFood = useCallback(() => {
    let newFood: [number, number];
    while (true) {
      const fx = Math.floor(Math.random() * GRID_SIZE);
      const fy = Math.floor(Math.random() * GRID_SIZE);
      const collides = snakeRef.current.some(([sx, sy]) => sx === fx && sy === fy);
      if (!collides) {
        newFood = [fx, fy];
        break;
      }
    }
    foodRef.current = newFood;
  }, []);

  const resetGame = () => {
    directionRef.current = [1, 0];
    snakeRef.current = [[5, 5], [4, 5], [3, 5]];
    setScore(0);
    setGameOver(false);
    generateFood();
    setIsPlaying(true);
  };

  const drawGame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear board with glass-like dark theme
    ctx.fillStyle = "#0c1020";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid lines subtle overlay
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += CELL_SIZE) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw Food
    const [fx, fy] = foodRef.current;
    ctx.fillStyle = "#f43f5e"; // Rose Food
    ctx.shadowColor = "#f43f5e";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(
      fx * CELL_SIZE + CELL_SIZE / 2,
      fy * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0; // Reset shadow

    // Draw Snake
    snakeRef.current.forEach(([sx, sy], index) => {
      // Head or Segment gradient
      if (index === 0) {
        ctx.fillStyle = "#06b6d4"; // Vibrant Cyan Head
        ctx.shadowColor = "#06b6d4";
        ctx.shadowBlur = 4;
      } else {
        ctx.fillStyle = `rgba(99, 102, 241, ${1 - index / (snakeRef.current.length + 2)})`; // fading indigo
      }
      ctx.fillRect(
        sx * CELL_SIZE + 2,
        sy * CELL_SIZE + 2,
        CELL_SIZE - 4,
        CELL_SIZE - 4
      );
    });
    ctx.shadowBlur = 0; // Reset shadow
  }, [generateFood]);

  const updateGame = useCallback(() => {
    if (!isPlaying || gameOver) return;

    const [dx, dy] = directionRef.current;
    const head = snakeRef.current[0];
    const newHead: [number, number] = [head[0] + dx, head[1] + dy];

    // Crash evaluation (Wall limits)
    if (
      newHead[0] < 0 ||
      newHead[0] >= GRID_SIZE ||
      newHead[1] < 0 ||
      newHead[1] >= GRID_SIZE
    ) {
      setIsPlaying(false);
      setGameOver(true);
      return;
    }

    // Safe Collision evaluations (Self-bite)
    const selfCollision = snakeRef.current.some(
      ([sx, sy]) => sx === newHead[0] && sy === newHead[1]
    );
    if (selfCollision) {
      setIsPlaying(false);
      setGameOver(true);
      return;
    }

    // Advance snake
    const newSnake = [newHead, ...snakeRef.current];

    // Food evaluation
    const [fx, fy] = foodRef.current;
    if (newHead[0] === fx && newHead[1] === fy) {
      setScore((prev) => {
        const next = prev + 10;
        if (next > highScore) {
          setHighScore(next);
          localStorage.setItem("saad_snake_highscore", next.toString());
        }
        return next;
      });
      generateFood();
    } else {
      newSnake.pop(); // Lose tail segment
    }

    snakeRef.current = newSnake;
    drawGame();
  }, [isPlaying, gameOver, generateFood, drawGame, highScore]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying || gameOver) return;
      const key = e.key;
      const [currentDx, currentDy] = directionRef.current;

      if ((key === "ArrowUp" || key === "w") && currentDy === 0) {
        directionRef.current = [0, -1];
        e.preventDefault();
      } else if ((key === "ArrowDown" || key === "s") && currentDy === 0) {
        directionRef.current = [0, 1];
        e.preventDefault();
      } else if ((key === "ArrowLeft" || key === "a") && currentDx === 0) {
        directionRef.current = [-1, 0];
        e.preventDefault();
      } else if ((key === "ArrowRight" || key === "d") && currentDx === 0) {
        directionRef.current = [1, 0];
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, gameOver]);

  // Game Loop
  useEffect(() => {
    if (isPlaying && !gameOver) {
      loopRef.current = window.setInterval(updateGame, 130);
    }
    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, [isPlaying, gameOver, updateGame]);

  // Initial draw
  useEffect(() => {
    drawGame();
  }, [drawGame]);

  return (
    <div className="bg-slate-950/60 p-4 border border-white/5 rounded-2xl flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-3">
        <div className="flex gap-4">
          <div className="text-xs text-slate-400 font-mono">
            SCORE <span className="block text-cyan-400 font-bold font-sans text-base">{score}</span>
          </div>
          <div className="text-xs text-slate-400 font-mono">
            HIGH STATE <span className="block text-indigo-400 font-bold font-sans text-base">{highScore}</span>
          </div>
        </div>

        {!isPlaying && !gameOver && (
          <button
            onClick={resetGame}
            id="start-snake-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-slate-950 font-bold rounded-lg text-xs tracking-wider transition-all shadow-md shadow-cyan-500/10 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> PLAY SANDBOX
          </button>
        )}

        {gameOver && (
          <button
            onClick={resetGame}
            id="restart-snake-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500 hover:bg-rose-400 text-white font-bold rounded-lg text-xs tracking-wider transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> RESTART
          </button>
        )}

        {isPlaying && (
          <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-cyan-400 font-mono animate-pulse">
            <Sparkles className="w-3 h-3" /> System Live
          </span>
        )}
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className="border border-white/10 rounded-xl max-w-full"
        />

        {gameOver && (
          <div className="absolute inset-0 bg-slate-950/90 rounded-xl flex flex-col items-center justify-center p-4 text-center">
            <span className="text-rose-500 font-display font-bold text-lg mb-1">EXECUTION CRASHED</span>
            <span className="text-slate-400 text-xs font-mono mb-4">Collision Boundary Reached</span>
            <button
              onClick={resetGame}
              id="gameover-restart-btn"
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-mono border border-white/10 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> REBOOT_CORE_LOOP
            </button>
          </div>
        )}

        {!isPlaying && !gameOver && (
          <div className="absolute inset-0 bg-slate-950/70 rounded-xl flex flex-col items-center justify-center text-center p-4">
            <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-2">
              <Award className="w-5 h-5 text-cyan-400" />
            </div>
            <span className="text-white text-sm font-semibold mb-1">Canvas Sandbox Loaded</span>
            <p className="text-slate-400 text-[11px] font-mono max-w-[200px] mb-3">
              Use arrow keys or WASD to navigate.
            </p>
            <button
              onClick={resetGame}
              id="overlay-start-btn"
              className="px-4 py-1.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold rounded-lg text-xs cursor-pointer transition-all"
            >
              START GAME
            </button>
          </div>
        )}
      </div>

      {/* D-Pad controls for Mobile / Touch screens */}
      <div className="grid grid-cols-3 gap-2 w-full max-w-[150px] mt-4">
        <div></div>
        <button
          onClick={() => isPlaying && directionRef.current[1] === 0 && (directionRef.current = [0, -1])}
          id="btn-move-up"
          className="bg-slate-900 border border-white/5 active:bg-cyan-500 active:text-slate-950 p-2 text-slate-300 rounded flex justify-center cursor-pointer"
        >
          ▲
        </button>
        <div></div>
        <button
          onClick={() => isPlaying && directionRef.current[0] === 0 && (directionRef.current = [-1, 0])}
          id="btn-move-left"
          className="bg-slate-900 border border-white/5 active:bg-cyan-500 active:text-slate-950 p-2 text-slate-300 rounded flex justify-center cursor-pointer"
        >
          ◀
        </button>
        <button
          onClick={() => isPlaying && directionRef.current[1] === 0 && (directionRef.current = [0, 1])}
          id="btn-move-down"
          className="bg-slate-900 border border-white/5 active:bg-cyan-500 active:text-slate-950 p-2 text-slate-300 rounded flex justify-center cursor-pointer"
        >
          ▼
        </button>
        <button
          onClick={() => isPlaying && directionRef.current[0] === 0 && (directionRef.current = [1, 0])}
          id="btn-move-right"
          className="bg-slate-900 border border-white/5 active:bg-cyan-500 active:text-slate-950 p-2 text-slate-300 rounded flex justify-center cursor-pointer"
        >
          ▶
        </button>
      </div>
    </div>
  );
}
