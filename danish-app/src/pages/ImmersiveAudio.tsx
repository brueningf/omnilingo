import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AudioPlayer } from '../components/AudioPlayer';
import phrasesData from '../data/phrases.json';
import { useStore } from '../store/useStore';

export const ImmersiveAudio: React.FC = () => {
    const navigate = useNavigate();
    const { addXp } = useStore();
    const [currentIndex, setCurrentIndex] = useState(0);

    // Filter for beginner for now or use all
    const sessionPhrases = phrasesData;
    const currentPhrase = sessionPhrases[currentIndex];

    const handleNext = () => {
        addXp(5);
        if (currentIndex < sessionPhrases.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            // End of session
            navigate('/learn');
        }
    };

    return (
        <div className="h-full flex flex-col">
            <header className="flex items-center gap-4 mb-4">
                <button onClick={() => navigate('/learn')} className="p-2 rounded-full hover:bg-white/10">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold">Immersive Audio</h1>
            </header>

            <div className="flex-1">
                {currentPhrase ? (
                    <AudioPlayer
                        key={currentPhrase.id} // Re-mount on change to reset audio state
                        src={`/audio/${currentPhrase.audio}`}
                        text={currentPhrase.danish}
                        onComplete={() => { }} // Could auto-advance
                    />
                ) : (
                    <div className="text-center pt-20">No phrases available.</div>
                )}
            </div>

            {/* Footer Controls */}
            <div className="pb-8 pt-4 flex justify-between px-4">
                <div className="text-sm text-[hsl(var(--text-muted))]">
                    {currentIndex + 1} / {sessionPhrases.length}
                </div>
                <button
                    onClick={handleNext}
                    className="px-6 py-2 rounded-lg bg-[hsl(var(--primary))] text-white font-bold"
                >
                    Next
                </button>
            </div>
        </div>
    );
};
