
import React, { useState } from 'react';
import Logo from './common/Logo';

interface LoginScreenProps {
    onLogin: (remember: boolean, user: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
    const [user, setUser] = useState('');
    const [pass, setPass] = useState('');
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState('');

    const handleLoginClick = () => {
        if (user === 'admin' && pass === '1234') {
            setError('');
            onLogin(remember, user);
        } else {
            setError('Usuario o contraseña incorrectos.');
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-sm flex flex-col items-center">
                <Logo className="w-32 h-32 mb-8" />
                <div className="w-full bg-black bg-opacity-20 p-8 rounded-2xl shadow-2xl">
                    <h1 className="text-3xl font-bold text-center mb-6">AnimaMotion</h1>
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Usuario"
                            value={user}
                            onChange={(e) => setUser(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 rounded-lg border-2 border-transparent focus:border-purple-500 focus:outline-none transition"
                            aria-label="Usuario"
                        />
                        <input
                            type="password"
                            placeholder="Contraseña"
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                            className="w-full px-4 py-3 bg-white/10 rounded-lg border-2 border-transparent focus:border-purple-500 focus:outline-none transition"
                            aria-label="Contraseña"
                        />
                    </div>
                    <div className="flex items-center justify-between mt-6">
                        <label className="flex items-center text-sm text-gray-300 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                                className="form-checkbox h-5 w-5 text-purple-500 bg-gray-800 border-gray-600 rounded focus:ring-purple-600"
                            />
                            <span className="ml-2">Recordar sesión</span>
                        </label>
                    </div>
                    {error && <p className="text-red-400 text-center mt-4">{error}</p>}
                    <button
                        onClick={handleLoginClick}
                        className="w-full mt-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-lg text-lg font-bold shadow-lg transition-transform transform hover:scale-105"
                    >
                        Iniciar sesión
                    </button>
                </div>
                <p className="mt-8 text-sm text-gray-400">Versión 3.0 – AnimaMotion</p>
            </div>
        </div>
    );
};

export default LoginScreen;
