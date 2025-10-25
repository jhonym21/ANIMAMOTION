
import React, { useState, useEffect } from 'react';
import { Screen, BluetoothStatus } from '../types';
import ScreenWrapper from './common/ScreenWrapper';

const StatusRow: React.FC<{ label: string; value: string; valueColor?: string }> = ({ label, value, valueColor = 'text-cyan-300' }) => (
    <div className="flex justify-between items-center py-3 border-b border-white/10">
        <span className="text-gray-400">{label}</span>
        <span className={`font-mono font-bold ${valueColor}`}>{value}</span>
    </div>
);


const StatusScreen: React.FC<{ onNavigate: (screen: Screen) => void; bluetoothStatus: BluetoothStatus; lastCommand: string; }> = ({ onNavigate, bluetoothStatus, lastCommand }) => {
    const [sensorReading, setSensorReading] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSensorReading(Math.random() * 100);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    const isBluetoothActive = bluetoothStatus === 'Vinculado con HC-05';

    return (
        <ScreenWrapper title="Estado / Diagnóstico" onNavigate={onNavigate} bgClass="bg-black/40 font-mono">
            <div className="space-y-2">
                <h2 className="text-lg font-bold text-purple-400 pb-2">-- ESTADO DEL SISTEMA --</h2>
                <StatusRow 
                    label="Bluetooth" 
                    value={isBluetoothActive ? 'Activo' : 'Inactivo'} 
                    valueColor={isBluetoothActive ? 'text-green-400' : 'text-red-400'} 
                />
                <StatusRow 
                    label="Dispositivo" 
                    value={isBluetoothActive ? 'HC-05' : 'Ninguno'} 
                />
                <StatusRow 
                    label="Último Comando" 
                    value={lastCommand} 
                />
                <StatusRow 
                    label="Sensor Posición X" 
                    value={`${sensorReading.toFixed(2)}°`} 
                />
                <StatusRow 
                    label="Sensor Temp." 
                    value={`${(sensorReading * 0.3 + 20).toFixed(1)}°C`} 
                />
                <StatusRow 
                    label="Voltaje Batería" 
                    value={`${(sensorReading / 100 * 1.3 + 3.5).toFixed(2)}V`} 
                    valueColor={(sensorReading / 100 * 1.3 + 3.5) < 3.7 ? 'text-yellow-400' : 'text-green-400'}
                />
                 <div className="pt-4 text-sm text-center text-gray-500">
                    Actualizando cada 2 segundos...
                </div>
            </div>
        </ScreenWrapper>
    );
};

export default StatusScreen;
