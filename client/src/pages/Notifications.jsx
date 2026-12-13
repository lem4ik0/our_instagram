import React, { useEffect, useState } from 'react'
import './pages.css';
import homeIcon from "../images/house-front-view-svgrepo-com.svg"
import searchIcon from "../images/search-svgrepo-com.svg"
import reelsIcon from "../images/video-player-svgrepo-com.svg"
import messagesIcon from "../images/message-square-svgrepo-com.svg"
import notificationsIcon from "../images/heart-svgrepo-com.svg"
import createIcon from "../images/add-bracket-svgrepo-com.svg"
import default_Avatar from "../images/default-avatar.jpg"
import { getPosts } from '../https/userApi'
import { getMyPosts } from '../https/userApi'
import { getNotificationsRead } from '../https/userApi'
import { getNotificationsNotRead } from '../https/userApi'
import { changeStatusNotf } from '../https/userApi'
import { deleteNotification } from '../https/userApi'
import { FaRegTrashCan } from "react-icons/fa6";

const relativeTimeFormatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

function formatTimeAgo(createdAt, now) {
  const createdAtTime = new Date(createdAt).getTime()
  if (!Number.isFinite(createdAtTime)) {
    return 'unknown time'
  }

  const secondsAgo = Math.max(0, Math.floor((now - createdAtTime) / 1000))
  if (secondsAgo < 60) {
    return secondsAgo === 0 ? 'just now' : relativeTimeFormatter.format(-secondsAgo, 'second')
  }

  const minutesAgo = Math.floor(secondsAgo / 60)
  if (minutesAgo < 60) {
    return relativeTimeFormatter.format(-minutesAgo, 'minute')
  }

  const hoursAgo = Math.floor(minutesAgo / 60)
  if (hoursAgo < 24) {
    return relativeTimeFormatter.format(-hoursAgo, 'hour')
  }

  const daysAgo = Math.floor(hoursAgo / 24)
  return relativeTimeFormatter.format(-daysAgo, 'day')
}

export default function Notifications() {
    const userId = localStorage.getItem('userId')
    const avatar = localStorage.getItem('avatar')
    const [readNotf,setReadNotf] = useState([])
    const [notReadNotf,setNotReadNotf] = useState([])
    const [now, setNow] = useState(Date.now())

    useEffect(()=>{
     let cancelled = false

     async function loadNotifications (){
      try {
        const [ read, unread] = await Promise.all([
          getNotificationsRead(),
          getNotificationsNotRead(),
         
        ])
        await changeStatusNotf(unread)
        if(!cancelled){
          setReadNotf(read)
          setNotReadNotf(unread)
          
        }
      } catch (error) {
         console.error('Не удалось загрузить уведомления', error)
      }
     }
     loadNotifications()
     
     return () => { cancelled = true }
    },[])

    useEffect(() => {
      const intervalId = setInterval(() => setNow(Date.now()), 1000)
      return () => clearInterval(intervalId)
    }, [])

    async function handleDeleteNotification(notification) {
      try {
        await deleteNotification(notification)
        setReadNotf(current => current.filter(item => item.id !== notification.id))
        setNotReadNotf(current => current.filter(item => item.id !== notification.id))
      } catch (error) {
        console.error('Не удалось удалить уведомление', error)
      }
    }
      
  return (
    <div>
        <div className='notifications-container'>
            <h3>All notifications</h3>
             <hr />
             
             <div className="notReadNotf">
              {notReadNotf.map(notf => (
              <div className="notf-inside">
              <img className = 'avatarNotf' key={notf.id} src={
                notf.author?.avatar ? `http://localhost:5000${notf.author.avatar}`
              : default_Avatar} alt="Avatar" />
              <a  href={`/auth/menu/profile/${notf.targetId}`} className="find_users username-notf">{notf.author.username}</a>
                {notf.typeNotf == 'like' ? 
               <>
                <div className="like-notf">liked your post</div>
                <div className="createdAt-like">{formatTimeAgo(notf.createdAt, now)}</div>
                </>
               : notf.typeNotf == 'subscribe' ? 
               <>
               <div className="subscribe-notf">subscribed to you</div>
               <div className="createdAt-subscribe">{formatTimeAgo(notf.createdAt, now)}</div>
                </>
               :
                <div className="error-notf">ERROR</div> 
                }
              <img className='image-notf' src={notf.image_post} alt="" />
              <button type="button" onClick={() => handleDeleteNotification(notf)} className="delete-btn" aria-label="Delete notification">
                <FaRegTrashCan aria-hidden="true" />
              </button>
              </div>
              ))}
             </div>
              <div className="readNotf">
              {readNotf.map(notf => (
              <div  className="notfr-inside">
              <img className = 'avatarNotf' key={notf.id} src={
                notf.author?.avatar ? `http://localhost:5000${notf.author.avatar}`
              : default_Avatar} alt="Avatar" />
              <a href={`/auth/menu/profile/${notf.targetId}`} className="find_users username-notf">{notf.author.username}</a>
               {notf.typeNotf == 'like' ? 
               <>
                <div className="like-notf">liked your post</div>
                <div className="createdAt-like">{formatTimeAgo(notf.createdAt, now)}</div>
                </>
               : notf.typeNotf == 'subscribe' ? 
               <>
               <div className="subscribe-notf">subscribed to you</div>
               <div className="createdAt-subscribe">{formatTimeAgo(notf.createdAt, now)}</div>
                </>
               :
                <div className="error-notf">ERROR</div> 
                }
              <img className='image-notf' src={notf.image_post} alt="" />
              <button type="button" onClick={() => handleDeleteNotification(notf)} className="delete-btn" aria-label="Delete notification">
                <FaRegTrashCan aria-hidden="true" />
              </button>
              </div>
              
              ))}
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
             </a>
             <a href={userId ? `/auth/menu/profile/${userId}` : '/auth'} className="create-ref">
             <img src={createIcon} alt="" className="create-img" />
             <span className="create-text">Create</span>
             </a>
            <a href={userId ? `/auth/menu/profile/${userId}` : '/auth'} onClick={getMyPosts} className="profile-ref">
            <img src={avatar || default_Avatar} alt="" className="profile-img" />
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
