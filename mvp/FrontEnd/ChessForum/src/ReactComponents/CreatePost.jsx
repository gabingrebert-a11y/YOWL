import ImageImport from "../assets/Icons/Image.png"
import { useState } from 'react';


async function createPost(postData) {
  try {
      const response = await fetch('http://localhost:3000/posts/create', {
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





export const CreatePost = ({ onClose, onSuccess }) => {
    const [titre, setTitre] = useState('');
    const [bio, setBio] = useState('');


    // permet de creer un post et de l'afficher instant sans rechergement de la page
    async function LunchNewPost(){
      const nouveauPost = {
        user: localStorage.getItem('MonUser'),
        message: bio,
        title: titre,
        tag: "test"
      };
      await createPost(nouveauPost)
      if (onSuccess) {
        onSuccess();
        }
        setTitre('');
        setBio('');
        onClose();
        }

    return (
    <div className="absolute top-0 left-0 w-full h-full z-50 flex justify-center items-center bg-black/50">
    

        <div className="w-[750px] h-auto bg-[#514A4E] mb-[10%] rounded-lg flex flex-col p-4 shadow-2xl">
            <div className='flex flex-row justify-between items-center mb-4'>
                
                {/*TITRE */}
                <input type="text" placeholder="Ton titre" value={titre} onChange={(e) => setTitre(e.target.value)} className='
                        w-[80%] 
                        bg-transparent 
                        text-white 
                        text-xl 
                        font-bold 
                        placeholder-gray-400 
                        outline-none 
                        border-b border-gray-500 /* Petite ligne en dessous */
                        pb-1'
                />

                {/* x */}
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
                placeholder="De quoi veux-tu parler ?" 
                value={bio} 
                onChange={(e) => setBio(e.target.value)}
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
  
export default CreatePost;