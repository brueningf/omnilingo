import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, User } from 'lucide-react';
import clsx from 'clsx';

export const BottomNav: React.FC = () => {
    const navItems = [
        { to: '/', icon: Home, label: 'Hjem' },
        { to: '/learn', icon: BookOpen, label: 'Lær' },
        { to: '/profile', icon: User, label: 'Profil' },
    ];

    return (
        <nav className="fixed bottom-0 left-0 w-full glass border-t border-white/10 pb-safe pt-2 px-6 z-50">
            <div className="flex justify-between items-center max-w-md mx-auto h-16">
                {navItems.map(({ to, icon: Icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => clsx(
                            "flex flex-col items-center justify-center w-16 h-full transition-all duration-200",
                            isActive ? "text-[hsl(var(--accent))]" : "text-[hsl(var(--text-muted))]"
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                <Icon
                                    size={24}
                                    strokeWidth={isActive ? 2.5 : 2}
                                    className={clsx("mb-1 transition-transform", isActive && "scale-110")}
                                />
                                <span className="text-xs font-medium">{label}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
};
