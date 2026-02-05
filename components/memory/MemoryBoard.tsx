"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Trophy, ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import {
  generateGameCards,
  MemoryCard as MemoryCardType,
  difficultySettings,
  DifficultyLevel,
} from "@/lib/memory-data";
import { useJourneyStore } from "@/store/journeyStore";
import MemoryCard from "./MemoryCard";
import GameTimer from "./GameTimer";
import Button from "@/components/ui/Button";

interface MemoryBoardProps {
  onComplete?: () => void;
}

export default function MemoryBoard({ onComplete }: MemoryBoardProps) {
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("medium");
  const [cards, setCards] = useState<MemoryCardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [matchedCards, setMatchedCards] = useState<string[]>([]);
  const [shakingCards, setShakingCards] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [finalTime, setFinalTime] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [revealedCards, setRevealedCards] = useState<string[]>([]);
  const [isRevealing, setIsRevealing] = useState(false);
  const currentTimeRef = useRef(0);

  const { setMemoryGameComplete, memoryGameBestTime, memoryGameBestMoves } =
    useJourneyStore();

  const settings = difficultySettings[difficulty];

  // Initialize game
  const initGame = useCallback(() => {
    const newCards = generateGameCards(settings.pairCount);
    setCards(newCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setShakingCards([]);
    setRevealedCards([]);
    setIsRevealing(false);
    setMoves(0);
    setGameStarted(false);
    setGameComplete(false);
    setFinalTime(0);
    setCurrentTime(0);
    currentTimeRef.current = 0;
    setResetKey((prev) => prev + 1);
  }, [settings.pairCount]);

  // Reveal all cards with staggered animation
  const handleRevealAll = useCallback(() => {
    if (isRevealing) {
      // Hide all revealed cards
      setRevealedCards([]);
      setIsRevealing(false);
      return;
    }

    setIsRevealing(true);
    const cardIds = cards.map((c) => c.id);

    // Staggered reveal animation
    cardIds.forEach((cardId, index) => {
      setTimeout(() => {
        setRevealedCards((prev) => [...prev, cardId]);
      }, index * 80); // 80ms delay between each card
    });

    // Auto-hide after 3 seconds
    setTimeout(() => {
      // Staggered hide animation (reverse order)
      [...cardIds].reverse().forEach((cardId, index) => {
        setTimeout(() => {
          setRevealedCards((prev) => prev.filter((id) => id !== cardId));
        }, index * 50); // 50ms delay for faster hide
      });

      setTimeout(() => {
        setIsRevealing(false);
      }, cardIds.length * 50 + 100);
    }, 3000 + cardIds.length * 80);
  }, [cards, isRevealing]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  // Handle card click
  const handleCardClick = (cardId: string) => {
    if (!gameStarted) {
      setGameStarted(true);
    }

    if (flippedCards.length === 2) return;
    if (flippedCards.includes(cardId)) return;
    if (matchedCards.includes(cardId)) return;

    const newFlipped = [...flippedCards, cardId];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);

      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard && secondCard && firstCard.matchId === secondId) {
        // Match found
        setTimeout(() => {
          setMatchedCards((prev) => {
            const newMatched = [...prev, firstId, secondId];
            // Check for game completion
            if (newMatched.length === cards.length) {
              const completionTime = currentTimeRef.current;
              setGameComplete(true);
              setFinalTime(completionTime);
              setMemoryGameComplete(completionTime, moves + 1);
              onComplete?.();
            }
            return newMatched;
          });
          setFlippedCards([]);
        }, 500);
      } else {
        // No match - shake and flip back
        setTimeout(() => {
          setShakingCards([firstId, secondId]);
          setTimeout(() => {
            setShakingCards([]);
            setFlippedCards([]);
          }, 400);
        }, 1000);
      }
    }
  };

  const gridCols = {
    easy: "grid-cols-3 sm:grid-cols-4",
    medium: "grid-cols-3 sm:grid-cols-4 md:grid-cols-5",
    hard: "grid-cols-3 sm:grid-cols-4 md:grid-cols-6",
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-burgundy">
            Memory Game
          </h1>
          <p className="text-sepia-dark text-sm">
            Match Rizal&apos;s American journey facts
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Difficulty selector */}
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
            disabled={gameStarted && !gameComplete}
            className="px-3 py-2 rounded-lg border-2 border-sepia bg-parchment text-sepia-dark text-sm focus:border-gold-accent focus:outline-none"
          >
            {Object.entries(difficultySettings).map(([key, value]) => (
              <option key={key} value={key}>
                {value.label}
              </option>
            ))}
          </select>

          <Button
            variant="outline"
            size="sm"
            onClick={handleRevealAll}
            disabled={gameComplete}
            leftIcon={isRevealing ? <EyeOff size={16} /> : <Eye size={16} />}
          >
            {isRevealing ? "Hide" : "Peek"}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={initGame}
            leftIcon={<RefreshCw size={16} />}
          >
            Restart
          </Button>
        </div>
      </div>

      {/* Best scores */}
      {(memoryGameBestTime || memoryGameBestMoves) && (
        <div className="mb-4 p-3 bg-gold-accent/10 rounded-lg text-sm text-sepia-dark">
          <span className="font-semibold">Best Score: </span>
          {memoryGameBestTime && (
            <span>
              {Math.floor(memoryGameBestTime / 60)}:
              {(memoryGameBestTime % 60).toString().padStart(2, "0")}
            </span>
          )}
          {memoryGameBestMoves && <span> in {memoryGameBestMoves} moves</span>}
        </div>
      )}

      {/* Timer and stats */}
      <GameTimer
        isRunning={gameStarted && !gameComplete}
        onTimeUpdate={(time) => {
          setCurrentTime(time);
          currentTimeRef.current = time;
        }}
        moves={moves}
        matchedPairs={matchedCards.length / 2}
        totalPairs={cards.length / 2}
        resetKey={resetKey}
      />

      {/* Game board */}
      <div className={`grid ${gridCols[difficulty]} gap-3 mt-6`}>
        {cards.map((card, index) => (
          <MemoryCard
            key={card.id}
            card={card}
            isFlipped={flippedCards.includes(card.id) || revealedCards.includes(card.id)}
            isMatched={matchedCards.includes(card.id)}
            isShaking={shakingCards.includes(card.id)}
            onClick={() => handleCardClick(card.id)}
            disabled={flippedCards.length === 2 && !flippedCards.includes(card.id) || isRevealing}
            revealDelay={revealedCards.includes(card.id) ? index * 0.08 : 0}
          />
        ))}
      </div>

      {/* Victory screen */}
      <AnimatePresence>
        {gameComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
          >
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              className="bg-parchment rounded-2xl p-8 max-w-md w-full text-center shadow-vintage-lg"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold-accent to-gold-dark flex items-center justify-center">
                <Trophy size={40} className="text-white" />
              </div>

              <h2 className="font-display text-3xl font-bold text-burgundy mb-2">
                Excellent!
              </h2>
              <p className="text-sepia-dark mb-6">
                You&apos;ve completed the memory game!
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-burgundy/10 rounded-lg">
                  <p className="text-2xl font-bold text-burgundy">
                    {Math.floor(finalTime / 60)}:
                    {(finalTime % 60).toString().padStart(2, "0")}
                  </p>
                  <p className="text-sm text-sepia-dark">Time</p>
                </div>
                <div className="p-4 bg-gold-accent/10 rounded-lg">
                  <p className="text-2xl font-bold text-gold-accent">{moves}</p>
                  <p className="text-sm text-sepia-dark">Moves</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button onClick={initGame}>Play Again</Button>
                <Link href="/usa/journey">
                  <Button variant="outline" className="w-full">
                    <ArrowLeft size={16} className="mr-2" />
                    Back to Journey
                  </Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
