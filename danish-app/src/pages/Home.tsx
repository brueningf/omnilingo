import React from 'react';
import { useStore } from '../store/useStore';
import { Flame, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
    const { streak, xp, level } = useStore();
    const navigate = useNavigate();

    return (
        <div className="space-y-6">
            {/* Header Stats */}
            <header className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))]">
                        Godmorgen!
                    </h1>
                    <p className="text-[hsl(var(--text-muted))] text-sm">Level {level} • {xp} XP</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[hsla(var(--secondary)/0.2)] border border-[hsla(var(--secondary)/0.2)]">
                    <Flame size={18} className="text-[hsl(var(--secondary))]" fill="currentColor" />
                    <span className="font-bold text-[hsl(var(--secondary))]">{streak}</span>
                </div>
            </header>

            {/* Daily Progress Ring (Mock) */}
            <div className="glass-panel p-6 flex flex-col items-center justify-center space-y-4">
                <div className="w-32 h-32 rounded-full border-4 border-[hsl(var(--primary-dark))] flex items-center justify-center relative">
                    <div className="text-center">
                        <span className="block text-3xl font-bold">12%</span>
                        <span className="text-xs text-[hsl(var(--text-muted))]">Daily Goal</span>
                    </div>
                    {/* Simple CSS Hack for progress ring visuals later */}
                </div>
                <div className="text-center">
                    <h3 className="font-bold text-lg">Dagens Lektion</h3>
                    <p className="text-sm text-[hsl(var(--text-muted))] mb-4">Focus: Common Greetings</p>
                    <button
                        onClick={() => navigate('/learn')}
                        className="px-8 py-3 rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))] text-white font-bold shadow-lg shadow-[hsl(var(--primary)/0.4)] active:scale-95 transition-transform"
                    >
                        Start Learning
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                <div className="glass p-4 rounded-2xl flex flex-col items-center text-center">
                    <Target className="text-[hsl(var(--accent))] mb-2" size={24} />
                    <span className="text-2xl font-bold">85%</span>
                    <span className="text-xs text-[hsl(var(--text-muted))]">Accuracy</span>
                </div>
                <div className="glass p-4 rounded-2xl flex flex-col items-center text-center">
                    <span className="text-2xl font-bold">142</span>
                    <span className="text-xs text-[hsl(var(--text-muted))]">Words learned</span>
                </div>
            </div>
        </div>
    );
};
