import React, { useState } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { Ear, Check, X } from 'lucide-react';
import clsx from 'clsx';

export interface StodPair {
    id: string;
    wordWithStod: string;
    wordNoStod: string;
    correctAnswer: 'stod' | 'no_stod';
    audio: string;
}

interface StodCardProps {
    data: StodPair;
    onSwipe: (direction: 'left' | 'right') => void;
}

export const StodCard: React.FC<StodCardProps> = ({ data, onSwipe }) => {
    const [exitX, setExitX] = useState<number | null>(null);

    const handleDragEnd = async (_e: any, info: PanInfo) => {
        const threshold = 100;
        if (info.offset.x > threshold) {
            setExitX(1000);
            onSwipe('right');
        } else if (info.offset.x < -threshold) {
            setExitX(-1000);
            onSwipe('left');
        }
    };

    const playAudio = () => {
        // Fallback to synthetic audio for MVP if file not found/silent
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        // Simple "ding" or "tone" depending on word
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);

        gain.gain.setValueAtTime(0.5, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

        osc.start();
        osc.stop(ctx.currentTime + 0.5);

        // Also try to play the file
        new Audio(`/audio/${data.audio}`).play().catch(() => { });
    };

    return (
        <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            animate={exitX ? { x: exitX, opacity: 0 } : { x: 0, opacity: 1 }}
            className={clsx(
                "absolute w-full h-[400px] glass-panel flex flex-col items-center justify-center p-8 cursor-grab active:cursor-grabbing",
                "shadow-2xl border border-white/20 select-none"
            )}
            style={{ touchAction: 'none' }}
        >
            <div className="mb-8">
                <button
                    onPointerDown={(e) => { e.stopPropagation(); playAudio(); }} // Changed to PointerDown to prevent drag conflict
                    className="w-20 h-20 rounded-full bg-[hsla(var(--primary)/0.2)] flex items-center justify-center text-[hsl(var(--primary))] animate-pulse hover:scale-110 transition-transform"
                >
                    <Ear size={40} />
                </button>
            </div>

            <h3 className="text-3xl font-bold mb-2">?</h3>
            <p className="text-[hsl(var(--text-muted))] text-center mb-8">
                Does this word have <span className="text-white font-bold">stød</span>?
            </p>

            <div className="flex w-full justify-between px-4 absolute bottom-8 text-sm font-bold opacity-50">
                <div className="flex items-center gap-2 text-red-400">
                    <X size={16} /> Ingen Stød
                </div>
                <div className="flex items-center gap-2 text-green-400">
                    Stød <Check size={16} />
                </div>
            </div>
        </motion.div>
    );
};
