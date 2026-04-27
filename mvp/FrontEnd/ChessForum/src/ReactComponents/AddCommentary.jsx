import ImageImport from "../assets/Icons/Image.png"
import { useState } from 'react';

async function CreatCommentary(id_post, postData) {
    try {
        const response = await fetch(`http://localhost:3000/posts/${id_post}/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(postData)
        });
  
        const result = await response.json();
  
        if (!response.ok) {
            throw new Error(result.error || `Erreur HTTP: ${response.status}`);
        }
  
        console.log("Post créé avec succès :", result);
        return result;
  
    } catch (error) {
        console.error("Erreur lors de la création du post :", error.message);
    }
  }
  



export const CreateComm = ({ onClose, IdPostActuel, onSuccess }) => {
    const [bio, setBio] = useState('');

    // const RefreshCommentary = () => {
    //     const event = new Event('REFRESH_MSG');
    //     window.dispatchEvent(event);
    //   };
      
    async function LunchNewPost(){
      const nouveauPost = {
        user_id: localStorage.getItem('MonUser'),
        content: bio,
      };
      await CreatCommentary(IdPostActuel, nouveauPost);
      if (onSuccess) {
        onSuccess(); 
        onClose();
    }
      setBio('');
    }

    return (
    <div className="absolute top-0 left-0 w-full h-full z-50 flex justify-center items-center bg-black/50">
        
        <div className="w-[750px] h-auto bg-[#514A4E] mb-[10%] rounded-lg flex flex-col p-4 shadow-2xl">
            <div className='flex flex-row justify-end items-center mb-4'>
                <button onClick={onClose} className="
                        text-white 
                        font-bold 
                        text-xl 
                        hover:text-red-400 
                        transition-colors
                        px-2">
                    X
                </button>
            </div>

            {/* TEXTE */}
            <div className="w-full">
                <textarea 
                value={bio} onChange={(e) => setBio(e.target.value)}
                placeholder="De quoi veux-tu parler ?" 
                className="
                    w-full
                    h-[250px]
                    bg-[#FFFFFF]/10
                    text-white
                    placeholder-gray-400
                    outline-none
                    resize-none
                    text-sm
                    rounded-lg
                    p-3"/>
            </div>
            <div className="mt-4 flex flex-row justify-end items-center gap-4">
                
                <img 
                    src={ImageImport} 
                    alt="img import" 
                    className="
                        w-[30px] h-[30px]
                        cursor-pointer
                        hover:opacity-80
                        mr-[75%]"/>

                <button className="bg-white text-[#514A4E] font-bold py-2 px-6 rounded-full hover:bg-gray-200 transition-colors" onClick={LunchNewPost}>
                    Publier
                </button>

            </div>
        </div>

    </div>
    );
  };
  
export default CreateComm;