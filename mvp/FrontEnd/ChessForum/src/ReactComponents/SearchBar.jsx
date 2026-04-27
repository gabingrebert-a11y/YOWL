import rectangle17 from "../assets/Components/Rectangle17.svg";
import Tag from "../assets/Components/Tag.png";
import Bell from "../assets/Icons/Bell.png";
import ntmRemovebgPreview1 from "../assets/Components/ntm-removebg-preview 1.png";
import Search from "../assets/Icons/Search.png";
import ElementAvatars from "../assets/PP/3d_avatar_24.png";
import React, { useState, useEffect } from 'react';

import {ProfilePage} from "../ReactComponents/ProfilePage/ProfilePage"

export const TopNavbar = () => {
  const [OpenProfile, setOpenProfile] = useState(false);

  const killTheMessenger = () => {
    const event = new Event('CLOSE_MESSAGERIE');
    window.dispatchEvent(event);
  };
  const killProfile = () => {
    const event = new Event('CLOSE_Profile');
    window.dispatchEvent(event);
  };
  const killMain = () => {
    const event = new Event('CLOSE_Main');
    window.dispatchEvent(event);
  };
  return (

  <div className="absolute top-0 left-0 w-[1440px] h-[114px] z-[51]">

      {/* Fond de la Navbar */}
      <img
        className="absolute w-full h-full top-0 left-0"
        alt="Rectangle"
        src={rectangle17}
      />
      
      {/* Éléments de décoration/boutons en fond */}
      <div className="absolute w-[6.87%] h-[50.88%] top-[25.44%] left-[85.90%] bg-[#222222] rounded-[45px]" />
      <div className="absolute w-[4.65%] h-[58.77%] top-[21.05%] left-[94.86%] bg-[#222222] rounded-[33.52px/33.5px]" />
      <div className="absolute w-[12.15%] h-[50.88%] top-[26.32%] left-[71.88%] bg-[#222222] rounded-[45px]" />
      <div className="absolute w-[22.36%] h-[50.88%] top-[23.68%] left-0 bg-[#222222] rounded-[45px]" />

      {/* Liens et Texte */}
      <div className="cursor-pointer w-[8.05%] h-[34.21%] top-[30.70%] left-[74.72%] text-[32px] absolute [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#c8c9cd] tracking-[0] leading-[normal]" 
      onClick={() => {killTheMessenger(); killProfile()}}>
        Accueil
      </div>
      {/* onClick={killTheMessenger}l */}
      <div className="cursor-pointer absolute w-[15.00%] h-[42.11%] top-[30.70%] left-[2.78%] [font-family:'Poppins-Bold',Helvetica] font-bold text-[#c0c0c0] text-[32px] tracking-[0] leading-[normal]" onClick={() => {killTheMessenger(); killProfile()}}>
        Chess Forum
      </div>

      {/* Icônes */}
      <img src={Tag} alt="tag" className="!h-[80%] !flex !absolute !left-[25.61%] !w-[4.89%] !top-[34.21%]" />
      <img src={Bell} alt="notification" className="!absolute !w-[3.33%] !h-[42.11%] !top-[29.82%] !left-[86.99%]" />
      
      <img
        className="cursor-pointer absolute w-[4.10%] top-[26px] left-[18.54%] h-[60px] aspect-[0.99] object-cover"
        alt="Logo"
        onClick={() => {killTheMessenger(); killProfile()}}
        src={ntmRemovebgPreview1}
      />

      {/* Barre de Recherche */}
      <div className="absolute w-[37.43%] h-[47.37%] top-[26.32%] left-[31.37%]">
        <div className="w-[99.63%] bg-[#bfb7b7] absolute h-full top-0 left-0 rounded-[30px] border border-solid border-[#6b6b6b]" />
        <div className="w-[89.57%] bg-[#222222] absolute h-full top-0 left-0 rounded-[30px] border border-solid border-[#6b6b6b]" />
        
        <div className="absolute w-[27.77%] h-[53.70%] top-[22.22%] left-[3.52%] [-webkit-text-stroke:1px_#c0c0c0] [font-family:'Inter-Regular',Helvetica] font-normal text-[#909090] text-2xl tracking-[0] leading-[normal]">
          Rechercher
        </div>
        
        <img src={Search} alt="search" className="!absolute !w-[6.20%] !top-2.5 !left-[90.67%] !h-[33px] !aspect-[1]" />
      </div>

      {/* Profil Utilisateur */}
      <img src={ElementAvatars} alt="avatar" className="cursor-pointer !h-[68px] !rounded-[90px] !absolute !aspect-[1] !left-[1350px] !w-[68px] !top-[25px]" onClick={() => {setOpenProfile(true); killMain()}}/>
      {OpenProfile && (
        <ProfilePage onClose={() => setOpenProfile(false)} />
      )}
    </div>
    
  );
};

export default TopNavbar;
