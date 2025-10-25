
import React from 'react';
import { Screen, BluetoothStatus } from '../types';

interface ControlScreenProps {
    onNavigate: (screen: Screen) => void;
    bluetoothStatus: BluetoothStatus;
    lastCommand: string;
    setLastCommand: (command: string) => void;
}

const ControlButton: React.FC<{ onClick: () => void; className?: string; children: React.ReactNode; disabled: boolean }> = ({ onClick, className = '', children, disabled }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`w-24 h-24 flex items-center justify-center text-3xl font-bold rounded-full bg-gradient-to-br from-[#1E3C72] to-[#4a6dbe] shadow-lg
                    hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-110
                    disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none
                    ${className}`}
    >
        {children}
    </button>
);

const ControlScreen: React.FC<ControlScreenProps> = ({ onNavigate, bluetoothStatus, lastCommand, setLastCommand }) => {
    const isConnected = bluetoothStatus === 'Vinculado con HC-05';

    const handleCommand = (command: string) => {
        if (isConnected) {
            setLastCommand(command);
        }
    };

    return (
        <div className="flex flex-col h-full min-h-[calc(100vh-2rem)]">
            <header className="flex items-center justify-between mb-4">
                <h1 className="text-xl font-bold">Control Remoto – AnimaMotion</h1>
                <button
                    onClick={() => onNavigate(Screen.Menu)}
                    className="bg-white/10 hover:bg-white/20 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300"
                >
                    Inicio
                </button>
            </header>
            <main className="flex-grow flex flex-col justify-between p-6 rounded-2xl shadow-2xl bg-black bg-opacity-30">
                <div className="flex-grow flex flex-col items-center justify-center">
                    <div className="grid grid-cols-3 grid-rows-3 gap-4 w-80 h-80">
                        <div className="col-start-2 row-start-1 flex justify-center items-center">
                            <ControlButton onClick={() => handleCommand('U')} disabled={!isConnected}>🔼</ControlButton>
                        </div>
                        <div className="col-start-1 row-start-2 flex justify-center items-center">
                            <ControlButton onClick={() => handleCommand('L')} disabled={!isConnected}>◀</ControlButton>
                        </div>
                        <div className="col-start-2 row-start-2 flex justify-center items-center">
                            <ControlButton onClick={() => handleCommand('S')} className="bg-red-600/70 hover:bg-red-500" disabled={!isConnected}>⏹</ControlButton>
                        </div>
                        <div className="col-start-3 row-start-2 flex justify-center items-center">
                             <ControlButton onClick={() => handleCommand('R')} disabled={!isConnected}>▶</ControlButton>
                        </div>
                        <div className="col-start-2 row-start-3 flex justify-center items-center">
                            <ControlButton onClick={() => handleCommand('D')} disabled={!isConnected}>🔽</ControlButton>
                        </div>
                    </div>
                </div>

                <div className="text-center space-y-4 mt-4">
                    <p>Último comando enviado: <span className="font-bold text-lg text-cyan-300">{lastCommand}</span></p>
                    <p>Estado de conexión: <span className={`font-bold ${isConnected ? 'text-green-400' : 'text-red-400'}`}>{isConnected ? 'Conectado' : 'No Conectado'}</span></p>
                    <div className="flex justify-center space-x-6 pt-4">
                        <a href="https://www.tinkercad.com" target="_blank" rel="noopener noreferrer" className="text-white underline hover:text-purple-400 transition-colors">Tinkercad Enlace 1</a>
                        <a href="https://www.tinkercad.com" target="_blank" rel="noopener noreferrer" className="text-white underline hover:text-purple-400 transition-colors">Tinkercad Enlace 2</a>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ControlScreen;
