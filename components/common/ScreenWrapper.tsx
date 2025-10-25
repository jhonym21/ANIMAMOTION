
import React from 'react';
import { Screen } from '../../types';

interface ScreenWrapperProps {
    title: string;
    onNavigate: (screen: Screen) => void;
    children: React.ReactNode;
    bgClass?: string;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ title, onNavigate, children, bgClass = 'bg-black bg-opacity-20' }) => {
    return (
        <div className="flex flex-col h-full min-h-[calc(100vh-2rem)]">
            <header className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold">{title}</h1>
                <button
                    onClick={() => onNavigate(Screen.Menu)}
                    className="bg-white/10 hover:bg-white/20 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300"
                >
                    Inicio
                </button>
            </header>
            <main className={`flex-grow p-6 rounded-2xl shadow-2xl ${bgClass}`}>
                {children}
            </main>
        </div>
    );
};

export default ScreenWrapper;
