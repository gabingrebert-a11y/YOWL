import RegisterBtn from '../../assets/Components/RegisterBtn.png'
import Logo from "../../assets/Components/ntm-removebg-preview 1.png";
import React, { useState, useEffect } from 'react';

import {ResetPassword} from '../LoginRegister/ResetPassword'

export const Register = ({ onClose, onBack, onLogin }) => {
    const [ShowFogotEmail, setShowFogotEmail] = useState(false);
    const [username, setusername] = useState('');
    const [password, setpassword] = useState('');
    const [error, setError] = useState('');


    function SaveInLocal(data) {
      localStorage.setItem('MonUser', data);
    }


    const handleLoginSubmit = async () => {
      try {
          const response = await fetch('http://localhost:3000/users/login', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify({ 
                  user: username, 
                  password: password 
              })
          });
  
          const result = await response.json();
  
          if (!response.ok) {
              setError(result.error || "Erreur de connexion");
              return;
          }

          console.log("Connexion réussie :", result);

          SaveInLocal(username)
          if (onLogin) {
            onLogin(); 
          } else if (onClose) {
            onClose();
          }
          
          if (onLogin) onLogin();
  
      } catch (err) {
          setError("Erreur de serveur");
      }
    };



    if (ShowFogotEmail) {
        return <ResetPassword onBack={() => setShowFogotEmail(false)} />;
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
              Login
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

            {/* Login btn */}
            <div className="bg-[#454242] mt-[8%] ml-[15%] w-[67%] h-[60px] rounded-[15px]" onClick={handleLoginSubmit}>
              <img src={RegisterBtn} alt="register button"/>
            </div>


            {/* txt */}
            <div className='ml-[8%] mt-[30%]'>
              <div className="cursor-pointer font-semibold text-[#8A38F5] text-xl" onClick={() => setShowFogotEmail(true)}>Forgot password ?</div>
              <div className="cursor-pointer mt-[1%] font-semibold text-[#8A38F5] text-xl" onClick={onBack} >Don’t have an account ?</div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
export default Register;