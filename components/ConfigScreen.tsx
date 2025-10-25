
import React, { useState, useEffect } from 'react';
import { Screen } from '../types';
import ScreenWrapper from './common/ScreenWrapper';

const GearIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);


const ConfigScreen: React.FC<{ onNavigate: (screen: Screen) => void }> = ({ onNavigate }) => {
    const [name, setName] = useState('');
    const [maxTime, setMaxTime] = useState('');
    const [showConfirmation, setShowConfirmation] = useState(false);

    useEffect(() => {
        const savedName = localStorage.getItem('animatronic_name') || '';
        const savedTime = localStorage.getItem('animatronic_max_time') || '';
        setName(savedName);
        setMaxTime(savedTime);
    }, []);

    const handleSave = () => {
        localStorage.setItem('animatronic_name', name);
        localStorage.setItem('animatronic_max_time', maxTime);
        setShowConfirmation(true);
        setTimeout(() => setShowConfirmation(false), 2000);
    };

    return (
        <ScreenWrapper title="Configuración" onNavigate={onNavigate} bgClass="from-[#1E3C72]/30 to-[#4a6dbe]/30 bg-gradient-to-br relative overflow-hidden">
             <div className="absolute -top-10 -left-10 text-white/5 opacity-50"><GearIcon /></div>
             <div className="absolute -bottom-20 -right-10 text-white/5 opacity-50 scale-[5.0]"><GearIcon /></div>
             <div className="absolute top-1/2 left-1/3 text-white/5 opacity-50 scale-[2.0]"><GearIcon /></div>
            
            <div className="space-y-6 relative z-10">
                <div>
                    <label htmlFor="animatronic-name" className="block mb-2 text-sm font-medium text-gray-300">Nombre del animatrónico</label>
                    <input
                        id="animatronic-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 rounded-lg border-2 border-transparent focus:border-purple-500 focus:outline-none transition"
                    />
                </div>
                <div>
                    <label htmlFor="max-time" className="block mb-2 text-sm font-medium text-gray-300">Tiempo máximo de animación (segundos)</label>
                    <input
                        id="max-time"
                        type="number"
                        value={maxTime}
                        onChange={(e) => setMaxTime(e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 rounded-lg border-2 border-transparent focus:border-purple-500 focus:outline-none transition"
                    />
                </div>
                <div className="pt-4">
                    <button
                        onClick={handleSave}
                        className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-lg text-lg font-bold shadow-lg transition-transform transform hover:scale-105"
                    >
                        Guardar configuración
                    </button>
                </div>
                 {showConfirmation && (
                    <div className="mt-4 text-center p-3 bg-green-500/20 text-green-300 rounded-lg transition-opacity duration-300">
                        ¡Configuración guardada!
                    </div>
                )}
            </div>
        </ScreenWrapper>
    );
};

export default ConfigScreen;
