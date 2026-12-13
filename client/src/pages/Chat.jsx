import React, { useState } from 'react'
import './pages.css';
import io from 'socket.io-client'
import homeIcon from "../images/house-front-view-svgrepo-com.svg"
import searchIcon from "../images/search-svgrepo-com.svg"
import reelsIcon from "../images/video-player-svgrepo-com.svg"
import messagesIcon from "../images/message-square-svgrepo-com.svg"
import notificationsIcon from "../images/heart-svgrepo-com.svg"
import createIcon from "../images/add-bracket-svgrepo-com.svg"
import default_Avatar from "../images/default-avatar.jpg"
import { getPosts } from '../https/userApi'
import { getMyPosts } from '../https/userApi'
import { getqnotf } from '../https/userApi'
import { useEffect } from 'react';
import { IoIosSend } from "react-icons/io";
import { getMyConversations } from '../https/userApi'
import { useParams } from 'react-router-dom';
import { getMyConversation } from '../https/userApi'
import { FiSend } from "react-icons/fi";
import { sendMessage } from '../https/userApi'
import { getMessages } from '../https/userApi'


const socket = io.connect('http://localhost:5000',{
  auth:{token: localStorage.getItem('token')}
})

export default function Chat() {
const userId = localStorage.getItem('userId')
const avatar = localStorage.getItem('avatar')
const username = localStorage.getItem('username')
const { conversationId } = useParams()
const [qnotf,setQnotf] = React.useState()
const [conversations,setConversations] = useState([])
const [conversation,setConversation] = useState()
const [message,setMessage] = useState()
const [messages,setMessages] = useState([])
const loadMoreRef = React.useRef(null)
const loadingRef = React.useRef(false)
const [hasMore, setHasMore] = React.useState(true)
const limit = 20


  React.useEffect(()=>{
      getqnotf()
      .then(setQnotf)
      .catch(error => console.error("Try again"))
    },[])

    const loadMore = React.useCallback(async () => {
      if (loadingRef.current || !hasMore) return;
    
      loadingRef.current = true;
      try {
        const nextMessages = await getMessages(conversationId,messages.length)
        setMessages(currentMessages => [...currentMessages, ...nextMessages]);
    
        if (nextMessages.length < limit) setHasMore(false);
      } finally {
        loadingRef.current = false;
      }
    }, [hasMore,messages.length]);


    useEffect(()=>{
        loadMore()
        .catch(error => console.error("Try again"));
      },[]);

      
   

    useEffect(()=>{
      getMyConversations()
      .then(setConversations)
      .catch(error => console.error(error))
    },[])

    useEffect(()=>{
      if (!conversationId) return;
      getMyConversation(conversationId)
      .then(setConversation)
      .catch(error => console.error(error))
    },[conversationId])
    

    useEffect(()=>{
      if(!conversationId){
        return
      }
      socket.emit('joinConversation',Number(conversationId),result => {
        if(result?.error){
          console.error('Error')
          return
        }
        console.log('Success')
      })
    },[conversationId])
    

    useEffect(()=>{
      const handleNewMessage = (newMessage) => {
        if(Number(newMessage.conversationId)!= Number(conversationId)){
          return
        }

        setMessages(previousMessages => [...previousMessages,newMessage])
      }

      socket.on('newMessage',handleNewMessage)

      return ()=>{
        socket.off('newMessage',handleNewMessage)
      }
    },[conversationId])


    useEffect(() => {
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



  return (
    <div>
      <div className="chat">
        <div className="left-side-chat">
          <h4 className="username">{username}</h4>
          <div className='line'/>
          <div className="search-chat"></div>
          {conversations.map(conversation =>
            <a href={`http://localhost:3000/auth/menu/chat/${conversation.id}`} className='chat-choose-container' key={conversation.id}>
              <img src={`http://localhost:5000${
             avatar!=`http://localhost:5000${conversation.UserOne.avatar}` ? 
             conversation.UserOne.avatar : conversation.UserTwo.avatar
             }`} className="conversation-avatar"/>
             <div className="conversation-username">{
             username!=conversation.UserOne.username ? 
             conversation.UserOne.username : conversation.UserTwo.username
             }</div>
            </a>
          )}
        </div>
        <div className="right-side-chat">
          {!conversationId ? (
            <>
              <IoIosSend className='right-side-img'/>
              <h3 className="text">Your messages</h3>
              <h5 className="text2">Send messages to a friend</h5>
            </>
            ) :
             <div className='choosed-conversation'>
             {conversation && (
            <img src= {`http://localhost:5000${avatar !=
            `http://localhost:5000${conversation.UserOne.avatar}` 
            ? conversation.UserOne.avatar : conversation.UserTwo.avatar}`} className="avatar-this-conversation"/>
            )}
            { conversation && 
            <div className="username-this-conversation">{
            conversation.UserOne.username != username
             ? conversation.UserOne.username : 
            conversation.UserTwo.username
            }</div>
          }
            <div className='message-list'>
              <div ref={loadMoreRef} style={{ height: 1 }} />
              {messages.map((message=>{
              const isMine = Number(message.senderId) == Number(userId)
              const sentAt = new Date(message.createdAt)
              const messageTime = Number.isNaN(sentAt.getTime())
                ? ''
                : sentAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

              return(
                <div className={`message-item ${isMine ? 'mine-message' : 'other-message'}`} key={message.id}>
                  <div className="message-bubble">{message.text}</div>
                  {messageTime && (
                    <time className="message-time" dateTime={message.createdAt}>
                      {messageTime}
                    </time>
                  )}
                </div>
                )
              }))}
            </div>
            <input className='message-place' placeholder='Message...' type="text" onChange={(event)=>{
              const text = event.target.value
              setMessage(text)
            }}/>
            <button
              type="button"
              onClick={() => sendMessage(conversationId, message).catch(console.error)}
              className='send-message-btn'
            >
          <FiSend className='img-send-btn'/>
          </button>
            </div>
          }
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
             <a  href="/auth" className="logout-ref">
              <span className="logout">Log out</span>
              </a>
             </nav>
             </div>
            </menu>
    </div>
  )
}

