import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'
import './ProfilePage.css'


import { TopNavbar } from './ReactComponents/SearchBar';
import { Commentary } from './ReactComponents/Commentary';
import {Messagerie} from './ReactComponents/Messagerie';
import {CreatePost} from './ReactComponents/CreatePost';
import {CommentaryReponse} from './ReactComponents/CommentaryReponse';
import {ProfilePage} from './ReactComponents/ProfilePage/ProfilePage';
import {Login} from './ReactComponents/LoginRegister/Login';
import {Register} from './ReactComponents/LoginRegister/Register';
import {ResetPassword} from './ReactComponents/LoginRegister/ResetPassword';


import Bell from "./assets/Icons/Bell.png";
import Bookmark from "./assets/Icons/Bookmark.png";
import Clock from "./assets/Icons/Clock.png";
import ElementAvatars from "./assets/PP/3d_avatar_24.png";
import HelpCircle from "./assets/Icons/Helpcircle.png";
import Home from "./assets/Icons/Home.png";
import MapPin from "./assets/Icons/Map.png";
import PPUtilisateur5 from "./assets/PP/PP_Utilisateur_5.png";
import PPUtilisateur8 from "./assets/PP/PP_Utilisateur_9.png";
import PPUtilisateur9 from "./assets/PP/PP_Utilisateur_9.png";
import PPUtilisateur10 from "./assets/PP/PP_Utilisateur_10.png";
import PPUtilisateur11 from "./assets/PP/PP_Utilisateur_11.png";
import Search from "./assets/Icons/Search.png";
import Settings from "./assets/Icons/Settings.png";
import ThumbsUp from "./assets/Icons/ThumbsUp.png";
import actu from "./assets/Components/actu.png";
import feed from "./assets/Components/feed.svg";
import map from "./assets/Components/map.png";
import ntmRemovebgPreview14 from "./assets/Icons/ntm-removebg-preview14.png";
import rectangle55 from "./assets/Components/Rectangle55.svg";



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





export const PageAcceuil = () => {
  const [scale, setScale] = useState(1);
  const [selectedPost, setSelectedPost] = useState(null);
  const [listPost, setListPost] = useState([]);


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









  
  useEffect(() => {
    const handleResize = () => {
      const widthScale = window.innerWidth / 1440;
      const heightScale = window.innerHeight / 1024;
      setScale(Math.min(widthScale, heightScale));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // constante pour les popup
  const [OpenMess, setOpenMess] = useState(false);
  const [OpenAccount, setOpenAccount] = useState(false);
  const [OpenCreatePost, setOpenCreatePost] = useState(false);
  const [OpenPost, setOpenPost] = useState(false);
  const [IdPost, setIdPost] = useState(false);

  const ouvrirPost = (post) => {
    console.log("Post sélectionné :", post.id);
    setIdPost([post.id]);
    setSelectedPost(post);
    setOpenPost(true);
  };

  // className="absolute top-[33.9%] left-[65%] w-[99%] h-[12%] cursor-pointer border-2 border-red-500 bg-red-500/30"

  return (

    <div className="w-screen h-screen bg-[#121212] overflow-hidden flex justify-center items-center">
      <div 
        className="relative bg-[#121212] w-[1440px] h-[1024px] flex-shrink-0"
        style={{ 
          transform: `scale(${scale})`,
          transformOrigin: 'center center' 
        }}
      >
        
        {/* Top Bar*/}
        <TopNavbar />
        <UserList users={listPost} onPostClick={ouvrirPost}/>
        {/* <Login/> */}
        {/* <Register/> */}
        {/* <ResetPassword/> */}

        <img
          className="absolute top-[114px] left-0 w-[1440px] h-[910px]"
          alt="Rectangle"
          src={rectangle55}
        />

        <img
          className="absolute top-[608px] left-[1126px] w-[222px] h-[285px]"
          alt="Actu"
          src={actu}
        />

        <div className="absolute top-[127px] left-[363px] w-[705px] h-36 bg-[#444242] rounded-[16px_16px_0px_0px] opacity-20" />

        <img
          className="absolute top-[173px] left-[1126px] w-[222px] h-[356px]"
          alt="Map"
          src={map}
        />

        <img
          className="absolute top-[277px] left-[363px] w-[705px] h-[746px]"
          alt="Feed"
          src={feed}
        />

        
        <div className="absolute top-[-599px] left-[3101px] [-webkit-text-stroke:1px_#6f006d] [font-family:'Poppins-Bold',Helvetica] font-bold text-[#c8c9cd] text-3xl tracking-[0] leading-[normal]">
          Messagerie
        </div>
        <div onClick={() => setOpenCreatePost(true)} className="cursor-pointer z-40 relative">
          <div className="absolute top-[163px] left-[451px] w-[556px] h-[46px]">
            <div className="absolute top-0 left-0 w-[554px] h-[46px] bg-white rounded-[11px_11px_0px_11px] opacity-[0.89]" />
            <p className="absolute top-[7px] left-[19px] [-webkit-text-stroke:1px_#090909] [font-family:'Poppins-SemiBold',Helvetica] font-semibold text-[#2c29298c] text-xl tracking-[0] leading-[normal]">
              Une question, une envie ? Exprime-toi ! . . .
            </p>
          </div>
        </div>
        <img src={ElementAvatars} alt="avatar" className="!h-[35px] !rounded-[90px] !absolute !aspect-[1] !left-[124px] !w-[35px] !top-[823px]" />
        <img className="w-[2.43%] top-[calc(50.00%_+_72px)] left-[8.68%] h-[35px] absolute object-cover" alt="Pp" src={PPUtilisateur9} />


        <img className="w-[2.43%] top-[calc(50.00%_+_127px)] left-[8.61%] h-[35px] absolute object-cover" alt="Pp" src={PPUtilisateur10} />
        <img className="w-[2.43%] top-[calc(50.00%_+_182px)] left-[8.61%] h-[35px] absolute object-cover" alt="Pp" src={PPUtilisateur11} />

        <div className="absolute top-[241px] left-[172px] font-semibold text-[#c8c9cd] text-2xl">Explorer</div>
        <div className="top-[186px] left-[172px] text-2xl absolute font-semibold text-[#c8c9cd]">Accueil</div>
        <div className="absolute top-[296px] left-[172px] font-semibold text-[#c8c9cd] text-2xl">Notifications</div>
        <div className="absolute top-[351px] left-[172px] font-semibold text-[#c8c9cd] text-2xl">Signets</div>
        <div className="absolute top-[406px] left-[172px] font-semibold text-[#c8c9cd] text-2xl">Historique</div>
        <div className="absolute top-[461px] left-[172px] font-semibold text-[#c8c9cd] text-2xl">Likes</div>

        <div className="absolute top-[587px] left-[172px] font-bold text-white text-xl">Gabin Grebert</div>
        <div className="top-[642px] left-[172px] absolute font-bold text-white text-xl">Alexis Chalopin</div>
        <div className="absolute top-[698px] left-[169px] font-bold text-white text-xl">Clément Spanneut</div>

        <div className="absolute top-[528px] left-[68px] font-semibold text-[#c8c9cd] text-xl">Abonnements :</div>
        <div className="absolute top-[764px] left-[68px] font-semibold text-[#c8c9cd] text-xl">Profil et paramètres :</div>
        <div className="absolute top-36 left-[68px] font-semibold text-[#c8c9cd] text-xl">Vous :</div>
        <div className="absolute top-[139px] left-[1134px] font-semibold text-[#c8c9cd] text-xl">Tournois :</div>

        <div className="absolute top-[826px] left-[171px] font-semibold text-[#c8c9cd] text-2xl">Profil</div>
        <div className="absolute top-[881px] left-[171px] font-semibold text-[#c8c9cd] text-2xl">Paramètres</div>
        <div className="absolute top-[936px] left-[171px] font-semibold text-[#c8c9cd] text-2xl">Aide</div>

        <img src={Home} alt="home" className="!absolute !top-[183px] !left-[125px] !w-[35px] !h-[35px]" />
        <img src={Search} alt="search" className="!absolute !top-[238px] !left-[125px] !w-[35px] !h-[35px]" />
        <img src={Bell} alt="bell" className="!absolute !top-[293px] !left-[125px] !w-[35px] !h-[35px]" />
        <img src={Bookmark} alt="bookmark" className="!absolute !top-[348px] !left-[125px] !w-[35px] !h-[35px]" />
        <img src={Settings} alt="settings" className="!absolute !top-[878px] !left-[124px] !w-[35px] !h-[35px]" />
        <img src={Clock} alt="clock" className="!absolute !top-[403px] !left-[124px] !w-[35px] !h-[35px]" />
        <img src={ThumbsUp} alt="likes" className="!absolute !top-[458px] !left-[125px] !w-[35px] !h-[35px]" />
        <img src={HelpCircle} alt="help" className="!absolute !top-[933px] !left-[124px] !w-[35px] !h-[35px]" />
        
        <img src={MapPin} alt="pin" className="!absolute !top-[387px] !left-[1233px] !w-[30px] !h-[30px]" />
        <img src={MapPin} alt="pin" className="!top-[398px] !left-[1162px] !absolute !w-[30px] !h-[30px]" />
        <img src={MapPin} alt="pin" className="!top-[316px] !left-[1251px] !absolute !w-[30px] !h-[30px]" />
        <img src={MapPin} alt="pin" className="!top-[249px] !left-[1195px] !absolute !w-[30px] !h-[30px]" />

        
        <div className="absolute top-[568px] left-[1134px] font-semibold text-[#c8c9cd] text-xl">Suggestions :</div>

        {/* en bas a droite messagerie */}
        <div onClick={() => setOpenMess(true)} className="cursor-pointer z-40 relative">
          <div className="absolute top-[927px] left-[1110px] w-[246px] h-[59px] bg-[#3d3c3c] rounded-[17px]" />
          <img className="top-[935px] left-[1291px] w-[72px] absolute h-[53px] object-cover" alt="message" src={ntmRemovebgPreview14} />
          <div className="absolute top-[941px] left-[1125px] font-bold text-[#c8c9cd] text-3xl">Messagerie</div>
        </div>

        {/* clique sur le profil en bas a gauche */}
        <div className="absolute top-[79%] left-[6%] w-[15%] h-[6%] cursor-pointer" onClick={() => setOpenAccount(true)}></div>
        
        {/* <Messagerie/> */}
        {OpenMess && (
          <Messagerie onClose={() => setOpenMess(false)} />
        )}
        {/* <Create Post/> */}
        {OpenCreatePost && (
          <CreatePost onClose={() => setOpenCreatePost(false)} 
          onSuccess={refreshAllPosts}/>
        )}
        {OpenPost && selectedPost && (
        <CommentaryReponse 
          onClose={() => setOpenPost(false)}
          postData={selectedPost} 
          id={IdPost}
        />
        )}
        {/* <Profile/> */}
        {OpenAccount && (
          <ProfilePage onClose={() => setOpenAccount(false)} />
        )}

        
      </div>
    </div>
  );
};

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // On commence en "vrai" pour le dev

  useEffect(() => {
    // On écoute l'événement LOGOUT déclenché par le menu
    const handleLogout = () => {
      console.log("Déconnexion détectée !");
      setIsLoggedIn(false);
    };

    window.addEventListener('LOGOUT', handleLogout);
    return () => window.removeEventListener('LOGOUT', handleLogout);
  }, []);

  // Si l'utilisateur n'est pas connecté, on affiche le Login
  // Sinon, on affiche la Page d'Accueil
  return (
    <>
      {isLoggedIn ? (
        <PageAcceuil />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}