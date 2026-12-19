import React from 'react';
import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export const MobileLayout: React.FC = () => {
    return (
        <div className="min-h-screen pb-24 relative max-w-md mx-auto bg-transparent sm:border-x sm:border-white/5 shadow-2xl">
            {/* Glow effect for desktop presentation */}
            <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_50%,hsla(var(--primary)/0.1),transparent_50%)]" />

            <main className="px-4 pt-6">
                <Outlet />
            </main>

            <BottomNav />
        </div>
    );
};
