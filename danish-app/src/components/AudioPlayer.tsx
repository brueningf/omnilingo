import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import clsx from 'clsx';

interface AudioPlayerProps {
    src: string; // Kept for interface compatibility but ignored
    text: string;
    onComplete?: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ text, onComplete }) => {
    // src is ignored now in favor of TTS
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isRevealed, setIsRevealed] = useState(false);

    // Animation refs
    const animationRef = useRef<number>(0);
    const startTimeRef = useRef<number>(0);

    const speak = () => {
        if ('speechSynthesis' in window) {
            // Cancel any current speech
            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'da-DK'; // Danish
            utterance.rate = 0.9;     // Slightly slower for learning

            // Fallback to generic if Danish voice not found (though OS usually handles this)
            // We can try to find a specific voice if needed, but default lang is usually best.

            utterance.onstart = () => {
                setIsPlaying(true);
                startTimeRef.current = Date.now();
                visualize();
            };

            utterance.onend = () => {
                setIsPlaying(false);
                cancelAnimationFrame(animationRef.current);
                clearCanvas();
                onComplete?.();
            };

            utterance.onerror = (e) => {
                console.error("Speech synthesis error", e);
                setIsPlaying(false);
                cancelAnimationFrame(animationRef.current);
            };

            window.speechSynthesis.speak(utterance);
        } else {
            alert("Sorry, your browser does not support Text-to-Speech.");
        }
    };

    const stop = () => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            setIsPlaying(false);
            cancelAnimationFrame(animationRef.current);
            clearCanvas();
        }
    };

    const togglePlay = () => {
        if (isPlaying) {
            stop();
        } else {
            speak();
        }
    };

    const clearCanvas = () => {
        if (!canvasRef.current) return;
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    };

    const visualize = () => {
        if (!canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const draw = () => {
            animationRef.current = requestAnimationFrame(draw);

            // SIMULATED VISUALIZER (since we can't easily get stream from TTS)
            // We'll generate a pleasing wave pattern
            const time = (Date.now() - startTimeRef.current) / 1000;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const baseRadius = 60;

            // Dynamic radius based on sine waves to look like talking
            const pulsing = Math.sin(time * 10) * 5 + Math.cos(time * 23) * 5;
            const radius = baseRadius + pulsing;

            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
            ctx.fillStyle = 'hsla(250, 100%, 65%, 0.2)';
            ctx.fill();

            const bars = 32;
            const step = (Math.PI * 2) / bars;

            for (let i = 0; i < bars; i++) {
                // Perlin-ish noise simulation for bars
                const noise = Math.sin(time * 10 + i) * Math.cos(time * 5 - i);
                const barHeight = Math.max(5, Math.abs(noise) * 40);

                const angle = i * step + (time * 0.5); // Slowly rotate

                const x1 = centerX + Math.cos(angle) * (radius + 5);
                const y1 = centerY + Math.sin(angle) * (radius + 5);
                const x2 = centerX + Math.cos(angle) * (radius + 5 + barHeight);
                const y2 = centerY + Math.sin(angle) * (radius + 5 + barHeight);

                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.strokeStyle = `hsla(${280 + i * 2}, 100%, 60%, 0.8)`;
                ctx.lineWidth = 3;
                ctx.lineCap = 'round';
                ctx.stroke();
            }
        };
        draw();
    };

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            stop(); // Stop speech if component unmounts
        };
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full w-full space-y-8">
            <div className="relative w-64 h-64 flex items-center justify-center">
                <canvas ref={canvasRef} width={300} height={300} className="absolute inset-0 w-full h-full" />

                <button
                    onClick={togglePlay}
                    className="z-10 w-20 h-20 rounded-full bg-white flex items-center justify-center text-[hsl(var(--bg-dark))] shadow-xl hover:scale-105 transition-transform"
                >
                    {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                </button>
            </div>

            <div
                className="w-full max-w-xs p-6 glass-panel text-center transition-all duration-300 select-none cursor-pointer"
                onPointerDown={() => setIsRevealed(true)}
                onPointerUp={() => setIsRevealed(false)}
                onPointerLeave={() => setIsRevealed(false)}
            >
                <p className={clsx(
                    "text-lg font-medium transition-all duration-300",
                    isRevealed ? "blur-0 text-white" : "blur-md text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600"
                )}>
                    {text}
                </p>
                <p className="text-xs text-[hsl(var(--text-muted))] mt-4 uppercase tracking-widest">
                    {isRevealed ? "Release to Hide" : "Hold to Reveal Result"}
                </p>
            </div>
        </div>
    );
};
