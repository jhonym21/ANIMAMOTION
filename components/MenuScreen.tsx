
import React from 'react';
import { Screen } from '../types';
import Logo from './common/Logo';

interface MenuScreenProps {
    onNavigate: (screen: Screen) => void;
    onLogout: () => void;
}

const MenuButton: React.FC<{ onClick: () => void; children: React.ReactNode, icon: string }> = ({ onClick, children, icon }) => (
    <button
        onClick={onClick}
        className="w-full text-left p-4 bg-white/10 hover:bg-white/20 rounded-lg text-lg font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-4"
    >
        <span className="text-2xl">{icon}</span>
        <span>{children}</span>
    </button>
);

const MenuScreen: React.FC<MenuScreenProps> = ({ onNavigate, onLogout }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <Logo className="w-24 h-24 mb-6" />
            <h1 className="text-3xl font-bold mb-8 text-center">Menú Principal</h1>
            <div className="w-full max-w-sm space-y-4">
                <MenuButton onClick={() => onNavigate(Screen.Bluetooth)} icon="🔌">Vinculación Bluetooth</MenuButton>
                <MenuButton onClick={() => onNavigate(Screen.Control)} icon="🕹️">Control Remoto</MenuButton>
                <MenuButton onClick={() => onNavigate(Screen.Config)} icon="⚙️">Configuración</MenuButton>
                <MenuButton onClick={() => onNavigate(Screen.Status)} icon="📊">Estado / Diagnóstico</MenuButton>
                <MenuButton onClick={() => alert('Función de emergencia activada')} icon="🚨">Emergencia</MenuButton>
            </div>
             <button
                onClick={onLogout}
                className="w-full max-w-sm mt-8 py-3 bg-red-600/50 hover:bg-red-600/70 rounded-lg text-lg font-bold shadow-lg transition-all duration-300"
            >
                Cerrar Sesión
            </button>
        </div>
    );
};

export default MenuScreen;
