import SearchBar from "../assets/Components/searchbarmessage.png";
import Return from "../assets/Icons/cancel.svg";
import TageName from "../assets/Components/tagname.svg";
import Mess1 from "../assets/Components/Messagerienbr1.png";
import Mess2 from "../assets/Components/Messagerienbr2.png";
import Mess3 from "../assets/Components/Messagerienbr3.png";
import React, { useState, useEffect } from 'react';

export const Messagerie = ({ onClose }) => {
  const [OpenAcceuil, setOpenAcceuil] = useState(false);

    useEffect(() => {
      const handleKill = () => onClose();
      window.addEventListener('CLOSE_MESSAGERIE', handleKill);

      return () => window.removeEventListener('CLOSE_MESSAGERIE', handleKill);
    }, []);
  return (
      // <div className="fixed inset-0 z-50 flex justify-center items-center">
        <div className="fixed z-50 w-[450px] h-[500px] bg-[#514A4E] rounded-lg ml-[67%] mt-[35%] flex flex-col justify-top items-center shadow-2xl">
            <div className='flex flex-row justify-top'>
              <div className="relative w-[80%] h-[80px] ml-[5%]">
                      
              <img 
                  src={SearchBar} 
                  alt="SearchBarTop" 
                  className="w-full h-full object-contain" 
              />

              <input 
                  type="text" 
                  placeholder="Rechercher..." 
                  className="absolute top-0 left-0 w-full h-full bg-transparent text-white placeholder-gray-400 outline-none border-none pl-6"/>
              </div>
              <img src={Return} alt="cancel" className="cursor-pointer z-40 relative !w-[10%] !h-[80px] ml-[5%] mr-[5%]" onClick={onClose} />
            </div>
            <div className="flex flex-row items-center w-full justify-start pr-[5%]">
            <img 
                src={TageName} 
                alt="taglist" 
                className="w-[200px] h-[30px] ml-[5%] object-contain" 
            />
            </div>
            <div className='flex flex-col items-start w-full overflow-y-auto flex-1'>
              <img src={Mess1} alt="message1" className="w-[95%] h-auto mb-2 mt-[4.5%] ml-[2%]" />
              <img src={Mess2} alt="message2" className="w-[95%] h-auto mb-2 ml-[2%]" />
              <img src={Mess3} alt="message3" className="w-[95%] h-auto mb-2 ml-[2%]" />
              <img src={Mess1} alt="message1" className="w-[95%] h-auto mb-2 ml-[2%]" />
              <img src={Mess3} alt="message3" className="w-[95%] h-auto mb-2 ml-[2%]" />
              <img src={Mess2} alt="message2" className="w-[95%] h-auto mb-2 ml-[2%]" />
            </div>    
        </div>
      // </div>
    );
  };
  

export default Messagerie;