import React, { useEffect } from 'react';

export const ProfileMenu = ({ onClose }) => {
    useEffect(() => {
        const handleKill = () => onClose();
        window.addEventListener('CLOSE_Menu', handleKill);

        return () => window.removeEventListener('CLOSE_Menu', handleKill);
    }, [onClose]);

    const handleLogout = () => {
        onClose();
        window.dispatchEvent(new Event('LOGOUT'));
    };

    return (
        <div className="ProfileMenuOverlay" onClick={onClose}>
            <div className="ProfileMenuContent" onClick={(e) => e.stopPropagation()}>
                <ul className="MenuList">
                    <li onClick={() => console.log("Paramètres")}>Paramètres</li>
                    <li onClick={() => console.log("Confidentialité")}>Confidentialité</li>
                    <li className="logout" onClick={handleLogout}>Déconnexion</li>
                </ul>
            </div>
        </div>
    );
};

export default ProfileMenu;