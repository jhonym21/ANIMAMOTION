
import React, { useState, useEffect } from 'react';
import { Screen, BluetoothStatus } from './types';
import LoginScreen from './components/LoginScreen';
import MenuScreen from './components/MenuScreen';
import BluetoothScreen from './components/BluetoothScreen';
import ControlScreen from './components/ControlScreen';
import ConfigScreen from './components/ConfigScreen';
import StatusScreen from './components/StatusScreen';

const App: React.FC = () => {
    const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Login);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [bluetoothStatus, setBluetoothStatus] = useState<BluetoothStatus>("No conectado");
    const [lastCommand, setLastCommand] = useState<string>("Ninguno");
    
    useEffect(() => {
        const rememberedUser = localStorage.getItem('animamotion_user');
        if (rememberedUser) {
            setIsLoggedIn(true);
            setCurrentScreen(Screen.Menu);
        }
    }, []);

    const handleLogin = (remember: boolean, user: string) => {
        setIsLoggedIn(true);
        setCurrentScreen(Screen.Menu);
        if (remember) {
            localStorage.setItem('animamotion_user', user);
        } else {
            localStorage.removeItem('animamotion_user');
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setCurrentScreen(Screen.Login);
        localStorage.removeItem('animamotion_user');
        setBluetoothStatus("No conectado");
        setLastCommand("Ninguno");
    };

    const navigateTo = (screen: Screen) => {
        setCurrentScreen(screen);
    };

    const renderScreen = () => {
        if (!isLoggedIn) {
            return <LoginScreen onLogin={handleLogin} />;
        }
        
        switch (currentScreen) {
            case Screen.Menu:
                return <MenuScreen onNavigate={navigateTo} onLogout={handleLogout} />;
            case Screen.Bluetooth:
                return <BluetoothScreen onNavigate={navigateTo} status={bluetoothStatus} setStatus={setBluetoothStatus} />;
            case Screen.Control:
                return <ControlScreen onNavigate={navigateTo} bluetoothStatus={bluetoothStatus} lastCommand={lastCommand} setLastCommand={setLastCommand} />;
            case Screen.Config:
                return <ConfigScreen onNavigate={navigateTo} />;
            case Screen.Status:
                return <StatusScreen onNavigate={navigateTo} bluetoothStatus={bluetoothStatus} lastCommand={lastCommand} />;
            default:
                return <LoginScreen onLogin={handleLogin} />;
        }
    };

    return (
        <div className="min-h-screen w-full font-sans text-white bg-gradient-to-br from-[#1E3C72] to-[#8A2BE2]">
            <div className="container mx-auto p-4 max-w-md">
                {renderScreen()}
            </div>
        </div>
    );
};

export default App;
