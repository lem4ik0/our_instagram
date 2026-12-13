import React from 'react'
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
import { searchUser } from '../https/userApi'
import { Link } from 'react-router-dom';
import { getqnotf } from '../https/userApi'


export default function Search() {
  const userId = localStorage.getItem('userId')
  const avatar = localStorage.getItem('avatar')
  const [search,setSearch] = React.useState("")  
  const [users,setUsers] = React.useState([])
  const timer = React.useRef(null)
  const [qnotf,setQnotf] = React.useState()
    React.useEffect(()=>{
        getqnotf()
        .then(setQnotf)
        .catch(error => console.error("Try again"))
      },[])
  
  const handleSearch = (value)=>{
    clearTimeout(timer.current)
    const query = value.trim()
    if(!query){
      setUsers([])
      return;
    }
    timer.current = setTimeout(async()=>{
      try{
      const results = await searchUser(query)
      setUsers(results)
      }catch(error){
        console.error(error)
      }
    }, 300)

    
  } 

  return (
    <div>
         
         <div className="search_container">

            <input  className="input_search" onChange={(event)=>handleSearch(event.target.value)} type="text" />
            {users.map(user=>(
              <article className="search_usernames" key={user.id}>
                <Link className="find_users" to={`/auth/menu/profile/${user.id}`}>{user.username}</Link>
                </article>
            ))}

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
