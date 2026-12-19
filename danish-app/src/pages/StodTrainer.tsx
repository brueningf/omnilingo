import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { StodCard, type StodPair } from '../components/StodCard';
import stodData from '../data/stod-pairs.json';
import { useStore } from '../store/useStore';

export const StodTrainer: React.FC = () => {
    const navigate = useNavigate();
    const { addXp, incrementStreak } = useStore();
    const [cards, setCards] = useState<StodPair[]>([]);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);

    useEffect(() => {
        // Shuffle and load
        setCards([...(stodData as unknown as StodPair[])].sort(() => Math.random() - 0.5));
    }, []);

    const handleSwipe = (direction: 'left' | 'right') => {
        const currentCard = cards[0];
        const isCorrect =
            (direction === 'right' && currentCard.correctAnswer === 'stod') ||
            (direction === 'left' && currentCard.correctAnswer === 'no_stod');

        if (isCorrect) {
            setScore(s => s + 1);
            addXp(10);
        }

        setTimeout(() => {
            setCards(prev => prev.slice(1));
            if (cards.length <= 1) {
                setGameOver(true);
                incrementStreak();
            }
        }, 200);
    };

    if (gameOver) {
        return (
            <div className="h-[80vh] flex flex-col items-center justify-center text-center px-6">
                <h2 className="text-3xl font-bold mb-4">Godt gået!</h2>
                <p className="text-[hsl(var(--text-muted))] mb-8">Session Complete</p>

                <div className="glass-panel p-8 w-full mb-8">
                    <div className="text-6xl font-bold text-[hsl(var(--primary))] mb-2">{score}/{stodData.length}</div>
                    <p className="text-sm">Correct Answers</p>
                </div>

                <div className="flex gap-4 w-full">
                    <button
                        onClick={() => navigate('/learn')}
                        className="flex-1 py-3 rounded-xl bg-white/10 font-bold"
                    >
                        Back to Library
                    </button>
                    <button
                        onClick={() => window.location.reload()}
                        className="flex-1 py-3 rounded-xl bg-[hsl(var(--primary))] text-white font-bold"
                    >
                        Play Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col">
            <header className="flex items-center gap-4 mb-8">
                <button onClick={() => navigate('/learn')} className="p-2 rounded-full hover:bg-white/10">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold">Stød Trainer</h1>
            </header>

            <div className="flex-1 relative flex items-center justify-center overflow-hidden">
                {cards.map((card, index) => (
                    index === 0 && (
                        <StodCard
                            key={card.id}
                            data={card}
                            onSwipe={handleSwipe}
                        />
                    )
                ))}
                {cards.length === 0 && !gameOver && (
                    <div className="animate-spin text-[hsl(var(--primary))]">
                        <RefreshCw />
                    </div>
                )}
            </div>

            <div className="text-center text-[hsl(var(--text-muted))] py-8">
                Swipe <span className="text-green-400 font-bold">Right</span> for Stød
                <br />
                Swipe <span className="text-red-400 font-bold">Left</span> for No Stød
            </div>
        </div>
    );
};
