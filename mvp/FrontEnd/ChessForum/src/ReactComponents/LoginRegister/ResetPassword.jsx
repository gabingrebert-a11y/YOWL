import ResetPasswordBtn from '../../assets/Components/ResetPassword.png'
import Logo from "../../assets/Components/ntm-removebg-preview 1.png";
import React, { useState, useEffect } from 'react';

import {Login} from "../LoginRegister/Login";

export const ResetPassword = ({ onClose, onBack }) => {
  const [showlogin, setshowlogin] = useState(false);

  if (showlogin) {
      return <Login onBack={() => setshowlogin(false)} />;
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
          <div className="flex flex-col mt-[5%] gap-4 ">
            <p className="ml-[15%] [[font-family:'Poppins-Bold',Helvetica] font-bold text-[#ffffff] text-[45px]">
              Reset Password
            </p>
            <div className="bg-[#454242] ml-[15%] w-[67%] h-[60px] rounded-[15px]">
                <input type="text" placeholder="Email" className='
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
            <div className="bg-[#454242] mt-[55%] ml-[15%] w-[67%] h-[60px] rounded-[15px]">
              <img src={ResetPasswordBtn} alt="reset password button"/>
            </div>


            {/* txt */}
            <div className="cursor-pointer ml-[43%] mt-[1%] font-semibold text-[#8A38F5] text-xl" onClick={onBack}>Login</div>
            <div className="cursor-pointer ml-[26%] font-semibold text-[#8A38F5] text-xl" onClick={() => setshowlogin(true)}>Don’t have an account ?</div>
          </div>
        </div>
      </div>
    );
  };
  
export default ResetPassword;