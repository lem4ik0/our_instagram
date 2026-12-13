import './pages.css';
import default_Avatar from "../images/default-avatar.jpg"
import React from 'react'
import { useParams } from 'react-router-dom';
import { uploadAvatar } from '../https/userApi';
import { uploadPostPhoto } from '../https/userApi';
import { createPost } from '../https/userApi';
import homeIcon from "../images/house-front-view-svgrepo-com.svg"
import searchIcon from "../images/search-svgrepo-com.svg"
import reelsIcon from "../images/video-player-svgrepo-com.svg"
import messagesIcon from "../images/message-square-svgrepo-com.svg"
import notificationsIcon from "../images/heart-svgrepo-com.svg"
import createIcon from "../images/add-bracket-svgrepo-com.svg"
import crossIcon  from "../images/free-icon-font-cross-19027656.svg"
import arrowIcon  from "../images/arrow-sm-right-svgrepo-com.svg"
import { getPosts } from '../https/userApi';
import { getMyPosts } from '../https/userApi'
import { getDataForProfile } from '../https/userApi'
import { subscribe } from '../https/userApi'
import { unsubscribe } from '../https/userApi'
import { getSubscriptions } from '../https/userApi'
import { getqnotf } from '../https/userApi'
import { createConversation } from '../https/userApi'
import { useNavigate } from 'react-router-dom';



export default function Profile() {
  const userId = localStorage.getItem('userId')
  const ownavatar = localStorage.getItem('avatar')
  const defAvatar = default_Avatar
  const [username,setUsername] = React.useState('')
  const { profileId } = useParams()
  const isOwnProfile = Number(userId) === Number(profileId)
  const [photo,setPostPhoto]=React.useState('')
  const [avatar, setAvatar] = React.useState('');
  const [errorMessage, setErrorMessage] = React.useState('');
  const [createWindowOpen,setCreateWindowOpen]=React.useState(false)
  const [text_post,setPostText]= React.useState('');
  const [myposts,setMyPosts] = React.useState([])
  const [subscriptions, setSubscriptions] = React.useState(0);
  const [subscribers, setSubscribers] = React.useState(0);
  const [ssubscribe,setSubscribe] = React.useState({})
  const [qnotf,setQnotf] = React.useState()
  const navigate = useNavigate();
  React.useEffect(()=>{
      getqnotf()
      .then(setQnotf)
      .catch(error => console.error("Try again"))
    },[])
  const handleAvatarChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      setAvatar(await uploadAvatar(file));
      setErrorMessage('');
    } catch (error) {
      setErrorMessage(error.response?.data?.message || error.message || 'Не удалось загрузить аватар');
    }
  };

  const handlePostImageChange = async (Event) => {
    const file = Event.target.files[0];
    if (!file) return;

    try {
      setPostPhoto(await uploadPostPhoto(file));
      setErrorMessage('');
    } catch (error) {
      setErrorMessage(error.response?.data?.message || error.message || 'Не удалось загрузить фото поста');
    }
  };

  const clearImage= ()=>{
    setPostPhoto('');
  setPostText('');
  }


  const handleCreatePost= async ()=>{
    try {
      const responce=await createPost(username,avatar,text_post, photo, userId)
      console.log(responce)
    } catch(err){
console.error(err);
setErrorMessage(err.response?.data?.message || err.message || 'Error, try again')
}
  }

  const handleSubscribe = async (targetId)=>{
      try {
        await subscribe(userId,targetId,subscriptions,subscribers)
        setSubscribe(prevState => ({
          ...prevState,
          [targetId]: !prevState[targetId]
        }));
        console.log(`Subscribed to user with ID: ${subscriptions}`);
      } catch(error){
        console.error("Try again");
      }
      
    }

    const handleConversation = async ()=>{
      try {
      const conversation = await createConversation(profileId)
      navigate(`/auth/menu/chat/${conversation.id}`)
      } catch (error) {
        console.error(error)
      }
     
    }
  
    const handleUnsubscribe = async (targetId)=>{
      try {
        await unsubscribe(userId,targetId,subscriptions,subscribers)
        setSubscribe(prevState => ({
          ...prevState,
          [targetId]: !prevState[targetId]
        }));
        console.log(`Unsubscribed from user with ID: ${targetId}`);
      } catch(error){
        console.error("Try again");
      }
    }

React.useEffect(()=>{
    getMyPosts(profileId)
    .then(setMyPosts)
    .catch(console.error("Try again"));
  },[profileId]);

React.useEffect(()=>{
    getSubscriptions()
    .then((ssubscriptions)=>{
      const subscribedUsers = {};
      ssubscriptions.forEach((subscription)=>{
        subscribedUsers[subscription.subscribeChannelId] = true;
      })
      setSubscribe(subscribedUsers)
    })
    .catch(error => console.error("Try again"));
  },[]);



React.useEffect(()=>{
  getDataForProfile(profileId)
      .then((data) => {
      setAvatar(data.avatar|| '');
      setUsername(data.username || '');
      setSubscribers(data.subscribers || 0);
      setSubscriptions(data.subscriptions || 0);
    })
    .catch(error => {
      console.error(error);
    });
}, [profileId]);



  return (
    
    <div className="profile-page">
      { isOwnProfile && (
      <button onClick={()=>{
    setCreateWindowOpen((isOpen)=>!isOpen)
     }}
     className = {`wincreate${createWindowOpen && 'active'}`}>Create post</button>
    )}
<dialog className='create'>
 
    {createWindowOpen && (
    
    <div className='create-window'>
       <button onClick={()=>{
    setCreateWindowOpen((isOpen)=>!isOpen)
      clearImage()
    
     }}
     className = {`wincreate${createWindowOpen && 'active'}`}>
      <img src={crossIcon} alt="" />
     </button>
      <input className='photo-input' id='post-photo' type='file' accept='image/*' onChange={handlePostImageChange}/>
      <img id='photo' src={photo || null}  className="photo-post-pre" />
      <label htmlFor="post-photo" className="photo-btn">Input photo</label>
      <textarea className='caption-post' placeholder="Add a caption to the post..."
      value={text_post}
      onChange={(event)=>{
        const text = event.target.value;
        setPostText(text);
        localStorage.setItem('text_of_post', text);
      }}
      ></textarea>
      <button className='publish-btn' onClick={handleCreatePost}>Publish
        <img className='arrowIcon' src={arrowIcon} alt="" />
      </button>
    </div>
    )}
    </dialog>
      <div className="profile">
        <h4 className="profile-username">{username}</h4>
        {avatar ? (
      <img className="profile-avatar" src={`http://localhost:5000${avatar}`} alt="Аватар профиля" />) : (
        <img className="profile-avatar" src={defAvatar} alt="Аватар профиля" />
      )}
      {isOwnProfile ? (
  <>
    <input
      className="profile-avatar-input"
      id="avatar-upload"
      type="file"
      accept="image/*"
      onChange={handleAvatarChange}
    />
    <label className="avatar-upload" htmlFor="avatar-upload">
      Change Avatar
    </label>
  </>
) : (
  <button
    className="subscribe_btn_profile"
    onClick={() =>
      ssubscribe[profileId]
        ? handleUnsubscribe(profileId)
        : handleSubscribe(profileId)
    }
  >
    {ssubscribe[profileId] ? 'Unsubscribe' : 'Subscribe'}
  </button>
)}

  {isOwnProfile ? 
    <div></div>
     :
    (<div>
      <button className='conversation-btn' onClick={handleConversation}>
        Message
      </button>
    </div>)
  }
      <span className="error-message-avatar">{errorMessage && <p role="alert">{errorMessage}</p>}</span>
      <div className="container-posts-subscribers-subscriptions">
      <div className="posts_profile">
        
        {myposts && (<div className="quantity-posts">{myposts.length}</div>)}
        
        <div className="posts_profile">Posts</div>
      </div>
      <div className="subscribers">
      <div className="quantity-subscribers">{subscribers}</div>
        <div className="subscribers">Subscribers</div>
      </div>
      <div className="subscriptions">
       <div className="quantity-subscriptions">{subscriptions}</div>
        <div className="subscriptions">Subscriptions</div>
      </div>
      </div>
    </div>

    <div className="Posts_profile">
      <div className="post_profile">
   {myposts.map(myposts => (
    <article className="myPosts" key={myposts.id}>
      <img src={myposts.image_post_url} alt="" className="profile_post" />
    </article>
   ))}
      </div>
    </div>
    
     <menu className='menu_profile'>
      <title>INSTAGRAM</title>
      <div className="container">
    <div className='baner'>Instagram</div>
     <nav className='menu-refs'>
     <a href="/auth/menu" onClick={getPosts} className="home-ref">
     <img src={homeIcon} alt="" className="home-img" />
     <span className="home-text">Home</span>
     </a>
     <a href="/auth/menu/search" className="search-ref">
     <img src={searchIcon} alt="" className="search-img" />
     <span className="search-text">Search</span>
     </a>
     <a href="/auth/menu/chat" className="messages-ref">
     <img src={messagesIcon} alt="" className="messages-img" />
     <span className="messages-text">Messages</span>
     </a>
      <a href="/auth/menu/notifications" className="notifications-ref">
         <img src={notificationsIcon} alt="" className="notifications-img" />
         <span className="notifications-text">Notifications</span>
         <div className="qnotf">
         {qnotf != 0 ?
         <div >{qnotf}</div>
         : <div></div>
         }
         </div>
         </a>
     
     <a href={userId ? `/auth/menu/profile/${userId}` : '/auth'} className="create-ref">
     <img src={createIcon} alt="" className="create-img" />
     <span className="create-text">Create</span>
     </a>
    
    <a href={userId ? `/auth/menu/profile/${userId}` : '/auth'} className="profile-ref">
    <img src={ownavatar || default_Avatar} alt="" className="profile-img" />
     <span className="profile-text">Profile</span>
     </a>
     <a  href="/auth" className="logout-ref">
      <span className="logout">Log out</span>
      </a>
     </nav>
     </div>
    
    
    </menu>


   </div>
  )
}
