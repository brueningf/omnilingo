import React, { useState, useRef } from 'react';
import { Mic, Square, Play, RefreshCw } from 'lucide-react';
import clsx from 'clsx'; // Keeping clsx as it might be used later or for consistency, though currently unused it's fine or we remove it. Actually linter complained.
// Logic: clsx IS used in lines 2/3 but linter said unused? No, linter said clsx declared but never read?
// Wait, looking at Recorder.tsx content above... clsx is imported but NOT used in the returned JSX?
// Ah, lines 133 etc use standard classNames. I should remove clsx if not used.

interface RecorderProps {
    targetText: string;
    onComplete?: (blob: Blob) => void;
}

export const Recorder: React.FC<RecorderProps> = ({ targetText, onComplete }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>(0);

    // Audio Context for visualization
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

            // Setup Visualization
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            analyserRef.current = audioContextRef.current.createAnalyser();
            sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
            sourceRef.current.connect(analyserRef.current);
            analyserRef.current.fftSize = 256;

            visualize();

            // Setup Recording
            mediaRecorderRef.current = new MediaRecorder(stream);
            chunksRef.current = []; // Reset chunks

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                setAudioBlob(blob);
                const url = URL.createObjectURL(blob);
                setAudioUrl(url);
                onComplete?.(blob);

                // Stop all tracks to release mic
                stream.getTracks().forEach(track => track.stop());
                if (audioContextRef.current) audioContextRef.current.close();
                cancelAnimationFrame(animationRef.current);
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
            setAudioBlob(null); // Clear previous
            setAudioUrl(null);

        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Could not access microphone. Please allow permissions.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const visualize = () => {
        if (!analyserRef.current || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
            animationRef.current = requestAnimationFrame(draw);
            analyserRef.current!.getByteTimeDomainData(dataArray);

            ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'; // Fade out effect
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.lineWidth = 2;
            ctx.strokeStyle = '#4ade80'; // Green
            ctx.beginPath();

            const sliceWidth = canvas.width * 1.0 / bufferLength;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                const v = dataArray[i] / 128.0;
                const y = v * canvas.height / 2;

                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);

                x += sliceWidth;
            }

            ctx.lineTo(canvas.width, canvas.height / 2);
            ctx.stroke();
        };

        draw();
    };

    const playRecording = () => {
        if (audioUrl) {
            const audio = new Audio(audioUrl);
            audio.play();
        }
    };

    const reset = () => {
        setAudioBlob(null);
        setAudioUrl(null);
        // Ensure clean state if resetting mid-recording
        if (isRecording) stopRecording();
    };

    return (
        <div className="flex flex-col items-center w-full max-w-sm mx-auto p-4 space-y-6">
            <div className="glass-panel w-full p-6 flex flex-col items-center">
                <h3 className="text-xl font-bold mb-2">Speak this:</h3>
                <p className="text-2xl text-[hsl(var(--primary))] font-display mb-8">"{targetText}"</p>

                <div className="relative w-full h-32 bg-black/40 rounded-lg overflow-hidden mb-6 border border-white/10">
                    <canvas ref={canvasRef} width={300} height={128} className="w-full h-full" />
                    {!isRecording && !audioBlob && (
                        <div className="absolute inset-0 flex items-center justify-center text-sm text-[hsl(var(--text-muted))]">
                            Waveform will appear here...
                        </div>
                    )}
                </div>

                <div className="flex gap-4">
                    {!isRecording && !audioBlob && (
                        <button
                            onClick={startRecording}
                            className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                        >
                            <Mic size={32} color="white" />
                        </button>
                    )}

                    {isRecording && (
                        <button
                            onClick={stopRecording}
                            className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg animate-pulse"
                        >
                            <Square size={24} fill="black" />
                        </button>
                    )}

                    {audioBlob && (
                        <>
                            <button
                                onClick={playRecording}
                                className="w-16 h-16 rounded-full bg-[hsl(var(--primary))] flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                            >
                                <Play size={32} fill="white" className="ml-1" />
                            </button>
                            <button
                                onClick={reset}
                                className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20 hover:bg-white/20"
                            >
                                <RefreshCw size={24} />
                            </button>
                        </>
                    )}
                </div>

                <p className="mt-4 text-sm text-[hsl(var(--text-muted))] h-4">
                    {isRecording ? "Recording..." : audioBlob ? "Listen or Retry" : "Tap mic to start"}
                </p>
            </div>
        </div>
    );
};
