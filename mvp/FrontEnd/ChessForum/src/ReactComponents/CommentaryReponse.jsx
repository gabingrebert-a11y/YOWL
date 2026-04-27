import React, { useState, useEffect } from 'react';

import TagTrribut from "../assets/Components/TagTrribut.png";
import line1 from "../assets/Components/Line1.svg";
import PP from "../assets/PP/26.png"
import MessageSquare from "../assets/Icons/Messagesquare.png";
import pawn11 from "../assets/Icons/pawn11.png";
import Share2 from "../assets/Icons/Share2.png";
import Component from "../assets/Components/Component11.png";
import FondSearch from "../assets/Components/searchbarmessage.png";
import PPUtilisateur5 from "../assets/PP/PP_Utilisateur_5.png";
import PPUtilisateur9 from "../assets/PP/PP_Utilisateur_9.png";

import {Reponse} from '../ReactComponents/Reponse';
import {CreateComm} from '../ReactComponents/AddCommentary';


async function GetCommentary(id) {
  try {
    const response = await fetch(`http://localhost:3000/posts/${id}/comments`);
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération :', error);
  }
}

async function Add1Like(id){
  try {
    const response = await fetch(`http://localhost:3000/${id}/Addlike`, {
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


function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}
function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) return `${Math.floor(interval)}`;

  interval = seconds / 2592000;
  if (interval > 1) return `${Math.floor(interval)}`;

  interval = seconds / 86400;
  if (interval > 1) return `${Math.floor(interval)}`;

  interval = seconds / 3600;
  if (interval > 1) return `${Math.floor(interval)}`;

  interval = seconds / 60;
  if (interval > 1) return `${Math.floor(interval)}`;

  return;
}

function UserReponse({reponses}) {
  return (
    <div className="top-[270px] left-[363px] z-50 w-[705px] h-[750px]">
      {reponses && reponses.map((reponse) => (
        <div 
          key={reponse.id} 
        >
          <Reponse
            Nom={reponse.user_id}
            Bio={reponse.content}
            Elo={getRandomInt(2909)}
            Time={timeAgo(reponse.created_at)}
            PP={PPUtilisateur5}
            Comm={getRandomInt(100)}
            Like={reponse.like_nb}
            Share={getRandomInt(50)}
          />
        </div>
      ))}
    </div>
  );
}


export const CommentaryReponse = ({ onClose, postData, id }) => {
    const [OpenMess, setOpenMess] = useState(false);
    const [listCommentaire, setlistCommentaire] = useState([]);
    const [likes, setLikes] = useState(postData.like || 0);

    const loadPosts = async () => {
      try {
        const data = await GetCommentary(postData.id); 
        setlistCommentaire(data);
      } catch (error) {
        console.error("Erreur de chargement", error);
      }
  };
    useEffect(() => {
      loadPosts();
  }, [id]);



  const handleLikeClick = async () => {
    console.log("okk");
    const result = await Add1Like(postData.id);

    if (result && result.like !== undefined) {
        setLikes(result.like);
    } else {
        setLikes(likes + 1);
    }
};


    useEffect(() => {
      const handleKill = () => onClose();
      window.addEventListener('CLOSE_MESSAGERIE', handleKill);

      return () => window.removeEventListener('CLOSE_MESSAGERIE', handleKill);
    }, []);



    return (
    <div className="z-50">
      <div className="absolute top-[127px] left-[363px] z-50 w-[705px] h-[950px] overflow-y-auto scrollbar-hide bg-[#343434] rounded-[25px]">
        <div className='flex flex-col'>
           <div className="relative w-[705px] h-[330px] mb-4 text-white flex-shrink-0">

              <div className="absolute top-[31px] left-[101px] [font-family:'Poppins-Bold',Helvetica] font-bold text-xl">
                {postData.user}
              </div>
        
              <p className="absolute top-[91px] left-[103px] [font-family:'Poppins-Bold',Helvetica] font-bold text-xl">
                {postData.title}
              </p>
        
              <div className="absolute top-[176px] left-[41px] w-[608px] [font-family:'Poppins-Medium',Helvetica] font-medium text-sm">
                {postData.message}
              </div>
        
              <div className="absolute top-[61px] left-[104px] [font-family:'Poppins-Bold',Helvetica] font-bold text-[15px]">
                {getRandomInt(2904)} ELO
              </div>
        
              <div className="absolute top-[36px] left-[500px] [font-family:'Poppins-Bold',Helvetica] font-bold text-[15px]">
                {timeAgo(postData.created_at)} min ago
              </div>
              <img className="absolute top-[35px] left-[8px] w-[75px] h-[79px] object-cover rounded-full" alt="Pp" src={PPUtilisateur5} />
        
        
              <img src={TagTrribut} alt="tag" className="absolute left-[96px] top-[132px] w-[60px]" />
              <img src={TagTrribut} alt="tag" className="absolute left-[169px] top-[132px] w-[60px]" />
              <img src={TagTrribut} alt="tag" className="absolute left-[251px] top-[132px] w-[60px]" /> 
              <img src={TagTrribut} alt="tag" className="absolute left-[331px] top-[132px] w-[60px]" />
              
        
              <div className='h-[3px] mt-[47%] bg-[#D295D1]/50'></div>

              {/* onClick={() => setOpenMess(true)}  On met le onclick dans la div en dessous  */}
              <div className='cursor-pointer' onClick={handleLikeClick}>
                <div className="absolute top-[282px] left-[171px] w-[52px] h-6 bg-[#242323] rounded-[15px]" />
                <div className="absolute top-[291px] left-[213px] font-bold text-[#c8c9cd] text-[15px]">{likes}</div>
                <img className="absolute top-[284px] left-[188px] w-5 h-5 object-cover" alt="Pawn" src={pawn11} />
              </div>

              <div className="absolute top-[282px] left-[84px] w-[52px] h-6 bg-[#242323] rounded-[15px]" />
              <div className="absolute top-[282px] left-[255px] w-[52px] h-6 bg-[#242323] rounded-[15px]" />
              <div className="absolute top-[284px] left-[606px] w-[82px] h-6 bg-[#242323] rounded-[15px]" />
        
              <div className="absolute top-[291px] left-[126px] font-bold text-[#c8c9cd] text-[15px]">{getRandomInt(100)}</div>
              <div className="absolute top-[291px] left-[297px] font-bold text-[#c8c9cd] text-[15px]">{postData.share}</div>
        
              <img src={MessageSquare} alt="msg" className="absolute top-[284px] left-[100px] w-6 h-6" />

              <img src={Share2} alt="share" className="absolute top-[284px] left-[269px] w-5 h-5" />
        
              <div className="absolute top-[284px] left-[623px] font-bold text-[#c8c9cd] text-[15px]">Report</div>
              <img src={Component} className="absolute left-[622px] top-[16px]" alt="options" />
          </div>

          <div>
              <div className='flex flex-row mt-[2%]'>
                <img src={PP} alt='PP' className='ml-[5%]'></img>
                <div className='ml-[7%] w-[70%] h-[45px] mt-[1.5%] bg-[#ffffff] rounded-[15px] text-gray-400 italic p-2.5 pl-6 font-semibold text-[2C2929] cursor-pointer' onClick={() => setOpenMess(true)}>Poste ta réponse</div>
              </div>
          </div>
          <div className='h-[3px] mt-[3%] bg-[#D295D1]/50'></div>
          <div>
            <UserReponse reponses={listCommentaire}/>
          </div>
        </div>
        {OpenMess && (
          <CreateComm onClose={() => setOpenMess(false)}
          IdPostActuel={id} 
          onSuccess={loadPosts}/>
        )}
      </div>
      {/* cliquer sur l'acceuil a gauche */}
      <div className="absolute top-[16.5%] left-[6%] w-[15%] h-[6%] cursor-pointer" onClick={onClose}></div>
      {/* cliquer sur le profil a gauche */}
      <div className="absolute top-[79%] left-[6%] w-[15%] h-[6%] cursor-pointer" onClick={onClose}></div>
    </div>
    );
  };
  

export default CommentaryReponse;