import React, { useEffect, useState } from 'react'
import './pages.css';
import homeIcon from "../images/house-front-view-svgrepo-com.svg"
import searchIcon from "../images/search-svgrepo-com.svg"
import reelsIcon from "../images/video-player-svgrepo-com.svg"
import messagesIcon from "../images/message-square-svgrepo-com.svg"
import notificationsIcon from "../images/heart-svgrepo-com.svg"
import createIcon from "../images/add-bracket-svgrepo-com.svg"
import default_Avatar from "../images/default-avatar.jpg"
import likeIcon from "../images/like-svgrepo-com.svg"
import likedIcon from "../images/like-heart-svgrepo-com.svg"
import { getPosts } from '../https/userApi'
import { getMyPosts } from '../https/userApi'
import { subscribe } from '../https/userApi'
import { unsubscribe } from '../https/userApi'
import { getSubscriptions } from '../https/userApi'
import { likePost } from '../https/userApi';
import { removeLikePost } from '../https/userApi';
import { Link } from 'react-router-dom';
import { getLikes } from '../https/userApi'
import { getqnotf } from '../https/userApi'



export default function Menu() {
  const userId = localStorage.getItem('userId')
  const avatar = localStorage.getItem('avatar')
  const subscriptions = localStorage.getItem('subscriptions')
  const subscribers = localStorage.getItem('subscribers_user')
  const [posts,setPosts] = React.useState([])
  const [ssubscribe,setSubscribe] = React.useState({})
  const [likes,setLike] = React.useState({})
  const loadMoreRef = React.useRef(null)
  const loadingRef = React.useRef(false)
  const [hasMore, setHasMore] = React.useState(true)
  const [qnotf,setQnotf] = useState()
  const limit = 10

  

  const loadMore = React.useCallback(async () => {
  if (loadingRef.current || !hasMore) return;

  loadingRef.current = true;
  try {
    const nextPosts = await getPosts(limit, posts.length);
    setPosts(currentPosts => [...currentPosts, ...nextPosts]);

    if (nextPosts.length < limit) setHasMore(false);
  } finally {
    loadingRef.current = false;
  }
}, [hasMore, limit, posts.length]);

  React.useEffect(()=>{
    loadMore()
    .catch(error => console.error("Try again"));
  },[]);

  React.useEffect(()=>{
    getqnotf()
    .then(setQnotf)
    .catch(error => console.error("Try again"))
  },[])

  React.useEffect(()=>{
    getSubscriptions()
    .then((subscriptions)=>{
      const subscribedUsers = {};
      subscriptions.forEach((subscription)=>{
        subscribedUsers[subscription.subscribeChannelId] = true;
      })
      setSubscribe(subscribedUsers)
    })
    .catch(error => console.error("Try again"));
  },[]);

  
  React.useEffect(()=>{
   getLikes()
   .then((likes)=>{
    const likedPosts = {}
    likes.forEach((like)=>{
      likedPosts[like.postId] = true
    })
    setLike(likedPosts)
   })
   .catch(error => console.error("Try again"));
  },[])

  React.useEffect(() => {
  const marker = loadMoreRef.current;
  if (!marker || !hasMore) return;

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      loadMore().catch(error => console.error(error));
    }
  }, { rootMargin: '200px' });

  observer.observe(marker);
  return () => observer.disconnect();
}, [hasMore, loadMore]);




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

  const handleLike = async (targetId) =>{
    try{
    await likePost(userId,targetId)
   setLike(prevState => ({
        ...prevState,
        [targetId]: !prevState[targetId]
      }));
    }catch(error){
      console.log(error)
    }
  }

  const handleUnlike = async (targetId) =>{
    try {
       await removeLikePost(userId,targetId)
   setLike(prevState => ({
        ...prevState,
        [targetId]: !prevState[targetId]
      }));
    } catch (error) {
      console.log(error)
    }
  }
  
   
  


  return (
    <div className='main-page'>
      <div className="container_posts">
        <div className="posts">
      {posts.map(post => (
  <article className="post" key={post.id}>
   <img className="avatar_post" src={`http://localhost:5000${post.user?.avatar}`} alt="" />
   {post.userId !== Number(userId) && (
   <button className="subscribe_btn" 
   onClick={()=>{ 
   if(ssubscribe[post.userId]){ handleUnsubscribe(post.userId) } 
   else { handleSubscribe(post.userId) } }}>
    {ssubscribe[post.userId] ? 'Unsubscribe' : 'Subscribe'}</button>
)}
   <Link className="username_post" to={`/auth/menu/profile/${post.userId}`}>{post.user?.username}</Link>
    <img className="photo_post" src={post.image_post_url} alt="" />
    
    <button className='like_btn' onClick={()=>{
    if(likes[post.id]) handleUnlike(post.id)
    else handleLike(post.id)
      }
      }>
        {post.likes ?(
        <div className="quantity_likes">{post.likes}</div>):
        <div className="quantity_likes">0</div>
        }
    <img src={likes[post.id] ? likedIcon : likeIcon} alt="" className="like_img" />
    </button>
    <div className="text_post">{post.text_of_post}</div>
  </article>
))}
  <div ref={loadMoreRef} style={{ height: 1 }} />
      </div>
      </div>


    <menu className='menu'>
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
    <a href={userId ? `/auth/menu/profile/${userId}` : '/auth'} onClick={getMyPosts} className="profile-ref">
    <img src={avatar || default_Avatar} alt="" className="profile-img" />
     <span className="profile-text">Profile</span>
     </a>
     <a href="/auth" className="logout-ref">
      <span className="logout">Log out</span>
      </a>
     </nav>
     </div>
    </menu>

    </div>
  )
}
