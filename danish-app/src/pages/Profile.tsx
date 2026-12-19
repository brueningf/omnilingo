import React from 'react';
import { useStore } from '../store/useStore';

export const Profile: React.FC = () => {
    const { xp, streak, level } = useStore();

    return (
        <div className="space-y-8 text-center pt-10">
            <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-[hsl(var(--primary))] to-[hsl(var(--secondary))] rounded-full flex items-center justify-center text-3xl font-bold">
                FB
            </div>

            <div>
                <h2 className="text-2xl font-bold">User</h2>
                <p className="text-[hsl(var(--text-muted))]">Danish Learner</p>
            </div>

            <div className="glass-panel p-6 mx-4">
                <h3 className="text-lg font-bold mb-4 text-left">Stats</h3>
                <div className="space-y-2 text-sm text-[hsl(var(--text-muted))] text-left">
                    <div className="flex justify-between">
                        <span>Total XP</span>
                        <span className="text-white">{xp}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Current Streak</span>
                        <span className="text-white">{streak} days</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Current Level</span>
                        <span className="text-white">{level}</span>
                    </div>
                </div>
            </div>

            <button className="text-red-400 text-sm">Sign Out</button>
        </div>
    );
};
