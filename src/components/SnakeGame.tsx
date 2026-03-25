import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Zap, Activity } from 'lucide-react';
import { Direction, Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, INITIAL_SPEED - Math.min(score / 2, 100));
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver, score]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black border-4 border-cyan-500 shadow-[0_0_20px_#00ffff,inset_0_0_20px_#00ffff] relative overflow-hidden noise-bg">
      <div className="scanline" />
      
      <div className="flex justify-between w-full px-4 z-10">
        <div className="flex flex-col">
          <span className="text-cyan-500 font-pixel text-[8px] uppercase tracking-tighter mb-2">DATA_HARVEST</span>
          <div className="flex items-center gap-3">
            <div className="p-1 bg-cyan-500 border-2 border-white shadow-[2px_2px_0_#ff00ff]">
              <Cpu className="w-5 h-5 text-black" />
            </div>
            <span className="text-3xl font-pixel text-white glitch-text">{score}</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-fuchsia-500 font-pixel text-[8px] uppercase tracking-tighter mb-2">MAX_EFFICIENCY</span>
          <div className="flex items-center gap-3">
            <div className="p-1 bg-fuchsia-500 border-2 border-white shadow-[2px_2px_0_#00ffff]">
              <Zap className="w-5 h-5 text-black" />
            </div>
            <span className="text-3xl font-pixel text-white glitch-text">{highScore}</span>
          </div>
        </div>
      </div>

      <div 
        className="relative bg-black border-4 border-fuchsia-500 overflow-hidden z-10"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 pointer-events-none opacity-20">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-cyan-500/30" />
          ))}
        </div>

        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={`${segment.x}-${segment.y}-${i}`}
            className={`border-2 border-black ${
              i === 0 
                ? 'bg-cyan-500 shadow-[0_0_10px_#00ffff] z-10' 
                : 'bg-cyan-900'
            }`}
            style={{
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
            }}
          />
        ))}

        {/* Food */}
        <div
          className="bg-fuchsia-500 border-2 border-white shadow-[0_0_10px_#ff00ff] animate-pulse"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isGameOver || (isPaused && !isGameOver)) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20"
            >
              <div className="scanline" />
              {isGameOver ? (
                <div className="text-center p-4 border-4 border-red-600 bg-red-900/20 tear-effect">
                  <h2 className="text-2xl font-pixel text-red-500 mb-6 glitch-text">SYSTEM_CRITICAL_FAILURE</h2>
                  <button
                    onClick={resetGame}
                    className="px-6 py-3 bg-white text-black font-pixel text-[10px] border-b-4 border-r-4 border-red-600 active:border-0 active:translate-x-1 active:translate-y-1 transition-all"
                  >
                    REBOOT_CORE
                  </button>
                </div>
              ) : (
                <div className="text-center p-4 border-4 border-cyan-500 bg-cyan-900/20">
                  <h2 className="text-2xl font-pixel text-cyan-400 mb-6 glitch-text">NEURAL_LINK_SUSPENDED</h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="px-6 py-3 bg-white text-black font-pixel text-[10px] border-b-4 border-r-4 border-cyan-600 active:border-0 active:translate-x-1 active:translate-y-1 transition-all"
                  >
                    RESUME_SYNC
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-4 text-cyan-500 font-mono-retro text-lg tracking-widest z-10">
        <Terminal className="w-4 h-4" />
        <span>INPUT_REQUIRED: ARROW_KEYS_OR_SPACE</span>
        <Activity className="w-4 h-4 animate-pulse" />
      </div>
    </div>
  );
};
