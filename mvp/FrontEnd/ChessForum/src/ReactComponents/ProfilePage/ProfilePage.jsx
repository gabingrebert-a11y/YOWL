import React, { useState, useEffect } from 'react';

import ProfileMenu from './ProfileMenu.jsx';

import arrow from '../../assets/Icons/arrow.png'
import search from '../../assets/Icons/Search.png'
import bannière from '../../assets/Icons/bannière.jpg'
import edit from '../../assets/Icons/éditer.png'
import pfp from '../../assets/PP/26.png'
import settings from '../../assets/Icons/settings.png'

import PPUtilisateur5 from "../../assets/PP/PP_Utilisateur_5.png";


import { Commentary } from '../Commentary.jsx';

function UserList({ users, onPostClick }) {
  return (
    <div className="absolute top-[270px] left-[363px] z-50 w-[705px] h-[750px] overflow-y-auto scrollbar-hide">
      {users && users.map((user) => (
        <div 
          key={user.id} 
          
          onClick={() => onPostClick(user)} 
          className="cursor-pointer"
        >
          <Commentary
            Nom={user.user}
            Titre={user.title}
            Bio={user.message}
            Elo={getRandomInt(2909)}
            Time={timeAgo(user.created_at)}
            PP={PPUtilisateur5}
            Comm={getRandomInt(100)}
            Like={user.like}
            Share={user.share}
          />
        </div>
      ))}
    </div>
  );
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
  
  function getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }


async function getPosts() {
    try {
      const response = await fetch('http://localhost:3000/posts');
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }
  
      return await response.json();
    } catch (error) {
      console.error('Erreur lors de la récupération :', error);
    }
  }



export const ProfilePage = ({onClose}) =>{
    const [OpenAcceuil, setOpenAcceuil] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [username, setUserName] = useState('')
      const [listPost, setListPost] = useState([]);

    const GetInfoUser = () => {
        const monPseudo = localStorage.getItem('MonUser'); 

        if (monPseudo) {
            console.log("Pseudo :", monPseudo);
            setUserName(monPseudo);
        } else {
            setUserName("Inconnu");
        }
    }
     useEffect(() => {
        GetInfoUser();
      }, []);

        useEffect(() => {
          const handleKill = () => onClose();
          console.log("ok");
          window.addEventListener('CLOSE_Profile', handleKill);

          return () => window.removeEventListener('CLOSE_Profile', handleKill);
        }, []);



        const refreshAllPosts = async () => {
            try {
              const data = await getPosts(); 
              setListPost(data);
            } catch (error) {
              console.error("Erreur de chargement", error);
            }
        };
        
        
          useEffect(() => {
            refreshAllPosts();
          }, []);
    return(

        <div className="Profilepage">

            <div className='infos'>

                <div className='Profile'>

                    <div className='Heade'>

                        <img src={arrow} alt="exit arrow" className='arrow'/>
                        <h3 className='AccountName'>{username}</h3>
                        <img src={search} alt="search in profile" className='search'/>
                        <img src={settings} alt="settings" className='profileMenu' onClick={() => setIsMenuOpen(true)}/>
                        
                    </div>

                    {isMenuOpen && (
                        <ProfileMenu onClose={() => setIsMenuOpen(false)} />
                    )}

                    <div className='ProfileInfo'>

                        <div className='Images'>
                            <img src={bannière} alt="profile banner" className='bannière' />
                            <img src={pfp} alt="profile picture" className='pfp'/>
                            <img src={edit} alt="edit profile" className='éditer'/>
                        </div>

                        <div className='Credentials'>
                            <h1>{username}</h1>
                            <h1>@{username}</h1>
                            <h1>Voici la démonstration de notre compte</h1>
                        </div>

                    </div>


                    <div className='absolute -left-[350px] mt-[250px]'>
                        <UserList users={listPost}/>
                    </div>

                </div>

            </div>
        </div>

    )
}

export default ProfilePage;