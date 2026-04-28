import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { GAME_CONFIG } from '../constants';
import { RefreshCw, Play } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onScoreUpdate: (score: number) => void;
  isMusicPlaying: boolean;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreUpdate, isMusicPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [nextDirection, setNextDirection] = useState<Point>({ x: 0, y: -1 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [dimensions, setDimensions] = useState({ width: 400, height: 400 });

  // Handle Resize
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const size = Math.min(entry.contentRect.width, entry.contentRect.height);
        setDimensions({ width: size, height: size });
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE),
        y: Math.floor(Math.random() * GAME_CONFIG.GRID_SIZE),
      };
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection({ x: 0, y: -1 });
    setNextDirection({ x: 0, y: -1 });
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
    onScoreUpdate(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setNextDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setNextDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setNextDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setNextDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  // Main Game Loop
  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setDirection(nextDirection);
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: (head.x + nextDirection.x + GAME_CONFIG.GRID_SIZE) % GAME_CONFIG.GRID_SIZE,
          y: (head.y + nextDirection.y + GAME_CONFIG.GRID_SIZE) % GAME_CONFIG.GRID_SIZE,
        };

        // Collision Check
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          confetti({
            particleCount: 50,
            spread: 60,
            colors: ['#00ff9d', '#ff00ff']
          });
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat Check
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            onScoreUpdate(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(GAME_CONFIG.MIN_SPEED, GAME_CONFIG.INITIAL_SPEED - (score / 10) * GAME_CONFIG.SPEED_INCREMENT);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [gameOver, isPaused, nextDirection, food, score, generateFood, onScoreUpdate]);

  // Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = dimensions.width / GAME_CONFIG.GRID_SIZE;

    // Clear
    ctx.clearRect(0, 0, dimensions.width, dimensions.height);

    // Food (Accent color)
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(
      food.x * cellSize + 2,
      food.y * cellSize + 2,
      cellSize - 4,
      cellSize - 4
    );

    // Snake (Primary color)
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.shadowBlur = isHead ? 20 : 5;
      ctx.shadowColor = '#00ff9d';
      ctx.fillStyle = isHead ? '#00ff9d' : 'rgba(0, 255, 157, 0.4)';
      
      const padding = isHead ? 1 : 2;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
    });

  }, [snake, food, dimensions]);

  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center">
      <div className="relative border border-border-dim bg-black/40">
        <canvas
          ref={canvasRef}
          width={dimensions.width}
          height={dimensions.height}
          className="rounded-sm"
        />

        {/* Overlays */}
        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-bg-deep/80 backdrop-blur-sm z-20"
            >
              <div className="text-center p-8 border border-border-dim bg-bg-panel shadow-2xl">
                <motion.h2 
                  initial={{ y: -10 }}
                  animate={{ y: 0 }}
                  className={`text-2xl font-bold mb-6 uppercase tracking-tighter ${gameOver ? 'text-neon-accent' : 'text-neon-primary'}`}
                >
                  {gameOver ? 'SYSTEM_FAILURE' : 'ENGINE_PAUSED'}
                </motion.h2>
                
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={gameOver ? resetGame : () => setIsPaused(false)}
                    className="flex items-center gap-2 px-6 py-2 border border-neon-primary text-neon-primary hover:bg-neon-primary hover:text-black transition-all"
                  >
                    {gameOver ? <RefreshCw size={16} /> : <Play size={16} />}
                    <span className="font-bold text-xs uppercase tracking-widest">{gameOver ? 'Reboot' : 'Resume'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex gap-4 text-[9px] uppercase tracking-widest text-white/20">
         <span>Arrows: Navigate</span>
         <span>Space: Toggle State</span>
      </div>
    </div>
  );
};

export default SnakeGame;
