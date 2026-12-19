import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, Ear, Zap } from 'lucide-react';
import clsx from 'clsx';

export const Learn: React.FC = () => {
    const navigate = useNavigate();

    const tools = [
        {
            id: 'stod',
            title: 'Stødet Trainer',
            desc: 'Master the Danish glottal stop',
            icon: Zap,
            color: 'from-yellow-400 to-orange-500',
            locked: false // First tool we implement
        },
        {
            id: 'audio',
            title: 'Immersive Audio',
            desc: 'Listen without reading',
            icon: Ear,
            color: 'from-blue-400 to-cyan-500',
            locked: false
        },
        {
            id: 'mic',
            title: 'Mic Check',
            desc: 'Perfect your pronunciation',
            icon: Mic,
            color: 'from-green-400 to-emerald-500',
            locked: false
        }
    ];

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Library</h2>

            <div className="space-y-4">
                {tools.map((tool) => (
                    <div
                        key={tool.id}
                        onClick={() => !tool.locked && navigate(`/learn/${tool.id}`)}
                        className={clsx(
                            "glass-panel p-4 flex items-center gap-4 transition-transform active:scale-95",
                            tool.locked ? "opacity-50 grayscale" : "cursor-pointer"
                        )}
                    >
                        <div className={clsx("w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg bg-gradient-to-br", tool.color)}>
                            <tool.icon size={24} />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold">{tool.title}</h3>
                            <p className="text-sm text-[hsl(var(--text-muted))]">{tool.desc}</p>
                        </div>
                        {tool.locked && <span className="text-xs bg-black/20 px-2 py-1 rounded">Soon</span>}
                    </div>
                ))}
            </div>
        </div>
    );
};
