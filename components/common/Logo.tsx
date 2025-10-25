
import React from 'react';

interface LogoProps {
    className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = 'w-32 h-32' }) => {
    return (
        <div className={`flex items-center justify-center rounded-full bg-gradient-to-br from-[#1E3C72] to-[#8A2BE2] shadow-lg ${className}`}>
            <span className="text-white text-5xl font-bold">AM</span>
        </div>
    );
};

export default Logo;
