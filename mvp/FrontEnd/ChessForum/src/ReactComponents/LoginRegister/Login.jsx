import LoginBtn from '../../assets/Components/LoginBtn.png'
import Logo from "../../assets/Components/ntm-removebg-preview 1.png";
import React, { useState, useEffect } from 'react';

import {Register} from "../LoginRegister/Register";




export const Login = ({ onClose, onLogin }) => {
  const [showRegister, setShowRegister] = useState(false);
  const [username, setusername] = useState('');
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const [PasswordVerif, setPasswordVerif] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async () => {
    setError('');

    // 1. Petite vérification locale
    if (password !== PasswordVerif) {
        setError("Les mots de passe ne sont pas identiques");
        return;
    }
    if (!username || !email || !password) {
        setError("Tous les champs sont requis");
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/users/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                user: username,
                pseudo: email,
                password: password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            setError(result.error || "Erreur lors de l'inscription");
            return;
        }

        console.log("Inscription réussie :", result);

        if (onLogin) onLogin();

    } catch (err) {
        setError("Erreur de connexion au serveur");
    }
  };




  if (showRegister) {
    return (
      <Register 
          onBack={() => setShowRegister(false)} 
          onLogin={onLogin} 
      />
    );
  }
  return (
      // absolute top-0 left-0 w-full h-full z-50 flex justify-center items-center bg-black/50
      <div className="absolute z-[100] top-0 left-0 w-full h-full flex justify-center items-center bg-white">
        <div className="absolute w-[15.00%] h-[42.11%] top-[3%] left-[3%] [font-family:'Poppins-Bold',Helvetica] font-bold text-[#242323] text-[32px] tracking-[0] leading-[normal]">
          Chess Forum
        </div>
        <img
          className="absolute w-[4.10%] top-[3%] left-[18%] h-[60px]"
          alt="Logo"
          src={Logo}
        />
        <div className="fixed w-[500px] h-[650px] bg-[#312F2F] rounded-[5%]">
          <div className="flex flex-col mt-[5%] gap-4">
            <p className="ml-[15%] [[font-family:'Poppins-Bold',Helvetica] font-bold text-[#ffffff] text-[45px]">
              Sign Up
            </p>
            <div className="bg-[#454242] ml-[15%] mt-[3%] w-[67%] h-[60px] rounded-[15px]">
                <input type="text" placeholder="Username" value={username} onChange={(e) => setusername(e.target.value)} className='
                w-[90%]
                ml-[5%]
                mt-[3%]
                bg-transparent 
                text-white 
                text-[25px] 
                font-bold 
                placeholder-gray-400 
                '
                />
            </div>
            <div className="bg-[#454242] ml-[15%] w-[67%] h-[60px] rounded-[15px]">
                <input type="text" placeholder="Email" value={email} onChange={(e) => setemail(e.target.value)} className='
                w-[90%]
                ml-[5%]
                mt-[3%]
                bg-transparent 
                text-white 
                text-[25px] 
                font-bold 
                placeholder-gray-400 
                '
                />
            </div>
            <div className="bg-[#454242] ml-[15%] w-[67%] h-[60px] rounded-[15px]">
                <input type="text" placeholder="Password" value={password} onChange={(e) => setpassword(e.target.value)} className='
                w-[90%]
                ml-[5%]
                mt-[3%]
                bg-transparent 
                text-white 
                text-[25px] 
                font-bold 
                placeholder-gray-400 
                '
                />
            </div>
            <div className="bg-[#454242] ml-[15%] w-[67%] h-[60px] rounded-[15px]">
                <input type="text" placeholder="Verify password" value={PasswordVerif} onChange={(e) => setPasswordVerif(e.target.value)} className='
                w-[90%]
                ml-[5%]
                mt-[3%]
                bg-transparent 
                text-white 
                text-[25px] 
                font-bold 
                placeholder-gray-400 
                '
                />
            </div>

            {/* Login btn */}
            <div className="bg-[#454242] mt-[10%] ml-[15%] w-[67%] h-[60px] rounded-[15px]" onClick={handleRegister}>
              <img src={LoginBtn} alt="login button"/>
            </div>


            {/* txt */}
            <div className='mt-[3%] ml-[17%] flex flex-row'>
              <div className=" font-semibold text-[#c8c9cd] text-xl">Already have an accout ?</div>
              <div className="cursor-pointer ml-[8%] font-semibold text-[#8A38F5] text-xl" onClick={() => setShowRegister(true)}>Login</div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
export default Login;