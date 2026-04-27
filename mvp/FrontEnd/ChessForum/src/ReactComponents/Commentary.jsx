import React, { useState, useEffect } from 'react';
import TagTrribut from "../assets/Components/TagTrribut.png";
import line1 from "../assets/Components/Line1.svg";
import line3 from "../assets/Components/Line3.svg";
import MessageSquare from "../assets/Icons/Messagesquare.png";
import pawn11 from "../assets/Icons/pawn11.png";
import Share2 from "../assets/Icons/Share2.png";
import Component from "../assets/Components/Component11.png";

export const Commentary = ({Nom, Titre, Bio, Elo, Time, PP, Comm, Like, Share }) => {
  // useEffect(() => {
  //   const handleKill = () => onClose();
  //   window.addEventListener('CLOSE_Main', handleKill);
  //   console.log("ok");
  //   return () => window.removeEventListener('CLOSE_MESSAGERIE', handleKill);
  // }, []);
  return (
    <div className="relative w-[705px] h-[330px] mb-4 text-white flex-shrink-0">
      
      <img className="absolute top-0 left-[23px] w-[649px] h-1.5" alt="Line Top" src={line3} />

      <div className="absolute top-[31px] left-[101px] [font-family:'Poppins-Bold',He
              <input lvetica] font-bold text-xl">
        {Nom}
      </div>

      <p className="absolute top-[91px] left-[103px] [font-family:'Poppins-Bold',Helvetica] font-bold text-xl">
        {Titre}
      </p>

      <div className="absolute top-[176px] left-[41px] w-[608px] [font-family:'Poppins-Medium',Helvetica] font-medium text-sm">
        {Bio}
      </div>

      <div className="absolute top-[61px] left-[104px] [font-family:'Poppins-Bold',Helvetica] font-bold text-[15px]">
        {Elo} ELO
      </div>

      <div className="absolute top-[36px] left-[500px] [font-family:'Poppins-Bold',Helvetica] font-bold text-[15px]">
        {Time} min ago
      </div>
      <img className="absolute top-[35px] left-[8px] w-[75px] h-[79px] object-cover rounded-full" alt="Pp" src={PP} />


      <img src={TagTrribut} alt="tag" className="absolute left-[96px] top-[132px] w-[60px]" />
      <img src={TagTrribut} alt="tag" className="absolute left-[169px] top-[132px] w-[60px]" />
      <img src={TagTrribut} alt="tag" className="absolute left-[251px] top-[132px] w-[60px]" />
      <img src={TagTrribut} alt="tag" className="absolute left-[331px] top-[132px] w-[60px]" />
      

      {/* <img className="absolute top-[325px] left-[23px] w-[649px] h-1.5" alt="Line Bottom" src={line1} /> */}

      <div className="absolute top-[282px] left-[84px] w-[52px] h-6 bg-[#242323] rounded-[15px]" />
      <div className="absolute top-[282px] left-[171px] w-[52px] h-6 bg-[#242323] rounded-[15px]" />
      <div className="absolute top-[282px] left-[255px] w-[52px] h-6 bg-[#242323] rounded-[15px]" />
      <div className="absolute top-[284px] left-[606px] w-[82px] h-6 bg-[#242323] rounded-[15px]" />

      <div className="absolute top-[291px] left-[126px] font-bold text-[#c8c9cd] text-[15px]">{Comm}</div>
      <div className="absolute top-[291px] left-[213px] font-bold text-[#c8c9cd] text-[15px]">{Like}</div>
      <div className="absolute top-[291px] left-[297px] font-bold text-[#c8c9cd] text-[15px]">{Share}</div>

      <img src={MessageSquare} alt="msg" className="absolute top-[284px] left-[100px] w-6 h-6" />
      <img className="absolute top-[284px] left-[188px] w-5 h-5 object-cover" alt="Pawn" src={pawn11} />
      <img src={Share2} alt="share" className="absolute top-[284px] left-[269px] w-5 h-5" />

      <div className="absolute top-[284px] left-[623px] font-bold text-[#c8c9cd] text-[15px]">Report</div>
      <img src={Component} className="absolute left-[622px] top-[16px]" alt="options" />
    </div>
  );
};

export default Commentary;