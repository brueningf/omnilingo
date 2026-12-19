import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Recorder } from '../components/Recorder';
import phrasesData from '../data/phrases.json';
import { useStore } from '../store/useStore';

export const MicCheck: React.FC = () => {
    const navigate = useNavigate();
    const { addXp } = useStore();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);

    // Use the same phrases data for now
    const currentPhrase = phrasesData[currentIndex];

    const handleRecordingComplete = (blob: Blob) => {
        console.log("Recorded blob size:", blob.size);
        setIsCompleted(true);
    };

    const handleNext = () => {
        addXp(10); // More XP for speaking!
        setIsCompleted(false);
        if (currentIndex < phrasesData.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            navigate('/learn');
        }
    };

    return (
        <div className="h-full flex flex-col">
            <header className="flex items-center gap-4 mb-4">
                <button onClick={() => navigate('/learn')} className="p-2 rounded-full hover:bg-white/10">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold">Mic Check</h1>
            </header>

            <div className="flex-1 flex flex-col justify-center">
                {currentPhrase ? (
                    <>
                        <Recorder
                            key={currentPhrase.id}
                            targetText={currentPhrase.danish}
                            onComplete={handleRecordingComplete}
                        />

                        {isCompleted && (
                            <div className="mt-6 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-2 text-green-400 mb-4 bg-green-400/10 px-4 py-2 rounded-full border border-green-400/20">
                                    <CheckCircle size={20} />
                                    <span className="font-bold">Good pronunciation!</span>
                                </div>
                                <button
                                    onClick={handleNext}
                                    className="px-8 py-3 rounded-full bg-[hsl(var(--primary))] text-white font-bold shadow-lg hover:scale-105 transition-transform"
                                >
                                    Continue
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div>No phrases loaded.</div>
                )}
            </div>
        </div>
    );
};
