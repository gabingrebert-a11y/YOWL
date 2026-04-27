import line1 from "../assets/Components/Line1.svg";
import line3 from "../assets/Components/Line3.svg";
import MessageSquare from "../assets/Icons/Messagesquare.png";
import pawn11 from "../assets/Icons/pawn11.png";
import Share2 from "../assets/Icons/Share2.png";
import Component from "../assets/Components/Component11.png";
import React, { useState, useEffect } from 'react';

import {Messagerie} from '../ReactComponents/Messagerie'


async function Add1Like(id){
  try {
    const response = await fetch(`http://localhost:3000/Comment/${id}/Addlike`, {
      method: 'PUT'
    });
    
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération :', error);
  }
}


export const Reponse = ({ Nom, Bio, Time, Elo, PP, Comm, Like, Share }) => {
  const [OpenMess, setOpenMess] = useState(false);
  const [likes, setLikes] = useState(Like || 0);

  const handleLikeClick = async () => {
    console.log("okk");
    const result = await Add1Like(Like);

    if (result && result.like_nb !== undefined) {
        setLikes(result.like_nb);
    } else {
        setLikes(likes + 1);
    }
  };


  return (
    <div>
      <div className="relative w-[705px] h-[250px] mb-4 text-white flex-shrink-0">

        <div className="absolute top-[31px] left-[111px] [font-family:'Poppins-Bold',Helvetica] font-bold text-xl">
          {Nom}
        </div>

        <div className="absolute top-[61px] left-[114px] [font-family:'Poppins-Bold',Helvetica] font-bold text-[15px]">
          {Elo} ELO
        </div>

        <div className="absolute top-[126px] left-[41px] w-[608px] [font-family:'Poppins-Medium',Helvetica] font-medium text-sm">
          {Bio}
        </div>

        <div className="absolute top-[35px] left-[305px] [font-family:'Poppins-Bold',Helvetica] font-bold text-[15px]">
          {Time} min ago
        </div>
        <img className="absolute top-[35px] left-[5%] w-[55px] h-[55px] object-cover rounded-full" alt="Pp" src={PP} />

        <img className="absolute top-[255px] left-[23px] w-[649px] h-1.5" alt="Line Bottom" src={line1} />

        {/* onClick={() => setOpenMess(true)}  On met le onclick dans la div en dessous  */}
        <div className='cursor-pointer' onClick={handleLikeClick}>
          <div className="absolute top-[202px] left-[171px] w-[52px] h-6 bg-[#242323] rounded-[15px]" />
          <div className="absolute top-[211px] left-[213px] font-bold text-[#c8c9cd] text-[15px]">{likes}</div>
          <img className="absolute top-[204px] left-[188px] w-5 h-5 object-cover" alt="Pawn" src={pawn11} />
        </div>

        <div className="absolute top-[202px] left-[84px] w-[52px] h-6 bg-[#242323] rounded-[15px]" />
        <div className="absolute top-[202px] left-[255px] w-[52px] h-6 bg-[#242323] rounded-[15px]" />
        <div className="absolute top-[204px] left-[606px] w-[82px] h-6 bg-[#242323] rounded-[15px]" />

        <div className="absolute top-[211px] left-[126px] font-bold text-[#c8c9cd] text-[15px]">{Comm}</div>
        <div className="absolute top-[211px] left-[297px] font-bold text-[#c8c9cd] text-[15px]">{Share}</div>

        <img src={MessageSquare} alt="msg" className="absolute top-[204px] left-[100px] w-6 h-6" />
        <img src={Share2} alt="share" className="absolute top-[204px] left-[269px] w-5 h-5" />

        <div className="absolute top-[204px] left-[623px] font-bold text-[#c8c9cd] text-[15px]">Report</div>
        <img src={Component} className="absolute left-[622px] top-[16px] cursor-pointer" onClick={() => setOpenMess(true)} alt="options" />
      </div>
      {OpenMess && (
        <Messagerie onClose={() => setOpenMess(false)} />
      )}
    </div>
  );
};

export default Reponse;