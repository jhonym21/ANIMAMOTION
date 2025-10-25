
import React, { useState } from 'react';
import { Screen, BluetoothStatus } from '../types';
import ScreenWrapper from './common/ScreenWrapper';

interface BluetoothScreenProps {
    onNavigate: (screen: Screen) => void;
    status: BluetoothStatus;
    setStatus: (status: BluetoothStatus) => void;
}

const BluetoothIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 18l6-12" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 18l-6-12" />
    </svg>
);


const BluetoothScreen: React.FC<BluetoothScreenProps> = ({ onNavigate, status, setStatus }) => {
    const [selectedDevice, setSelectedDevice] = useState('');
    const devices = ['HC-05', 'BT-SPEAKER-A4', 'MyPhone-BT', 'Animatronic-01'];

    const handleConnect = () => {
        if (selectedDevice === 'HC-05' || selectedDevice === 'Animatronic-01') {
            setStatus('Vinculado con HC-05');
        } else {
             setStatus('No conectado');
        }
    };

    return (
        <ScreenWrapper title="Vincular Bluetooth" onNavigate={onNavigate} bgClass="from-[#8A2BE2]/30 to-[#1E3C72]/30 bg-gradient-to-br">
            <div className="flex flex-col items-center text-center h-full">
                <BluetoothIcon />
                <p className="mt-6 mb-4 text-lg text-gray-300">Selecciona tu módulo HC-05 para conectar.</p>
                
                <select
                    value={selectedDevice}
                    onChange={(e) => setSelectedDevice(e.target.value)}
                    className="w-full max-w-xs px-4 py-3 mb-6 bg-white/10 rounded-lg border-2 border-transparent focus:border-blue-500 focus:outline-none transition"
                >
                    <option value="" disabled>Dispositivos disponibles...</option>
                    {devices.map(dev => <option key={dev} value={dev}>{dev}</option>)}
                </select>

                <button
                    onClick={handleConnect}
                    disabled={!selectedDevice}
                    className="w-full max-w-xs py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg text-lg font-bold shadow-lg transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                    Conectar
                </button>
                
                <div className="mt-8 p-4 bg-black/20 rounded-lg w-full max-w-xs">
                    <span className="text-gray-400">Estado: </span>
                    <span className={`font-bold ${status === 'Vinculado con HC-05' ? 'text-green-400' : 'text-yellow-400'}`}>{status}</span>
                </div>
            </div>
        </ScreenWrapper>
    );
};

export default BluetoothScreen;
