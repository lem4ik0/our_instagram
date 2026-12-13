import { $authHost } from ".";
import { jwtDecode } from 'jwt-decode';
const avatarUrl = path => path ? new URL(path, 'http://localhost:5000').href : '';
const photoUrl = path => path ? new URL(path,'http://localhost:5000').href : '';
export const signup = async(username,email,password)=>{

const{data}=await $authHost.post('auth',{username,email,password})
localStorage.setItem('token', data.token)
localStorage.setItem('avatar', avatarUrl(data.user.avatar))
const user = jwtDecode(data.token)
localStorage.setItem('userId', user.id)
localStorage.setItem('username', user.username)
localStorage.setItem('subscriptions', data.user.subscriptions)
localStorage.setItem('subscribers_user',data.user.subscribers)
return user
}


export const login = async(email,password)=>{

const{data}=await $authHost.post('login',{email,password})
localStorage.setItem('token', data.token)
localStorage.setItem('avatar', avatarUrl(data.user.avatar))
const user = jwtDecode(data.token)
localStorage.setItem('userId', user.id)
localStorage.setItem('username', user.username)
localStorage.setItem('subscriptions', data.user.subscriptions)
localStorage.setItem('subscribers_user',data.user.subscribers)
return user
}

export const uploadAvatar = async(file)=>{
const formData = new FormData();
formData.append('avatar', file);
const {data} = await $authHost.post('upload', formData,); 
const url = avatarUrl(data.avatar);
localStorage.setItem('avatar', url)
return url
};

export const uploadPostPhoto = async(file)=>{
    const formData = new FormData();
    formData.append('photo', file);
    const {data} = await $authHost.post('upload-photo', formData);
    const url = photoUrl(data.photoUrl);
    localStorage.setItem('photo',url)
    return url
}

export const createPost = async(username,avatar,text_post, imageUrl,id)=>{
    const {data} = await $authHost.post('post', {
        username: username,
        author: avatar,
        text_of_post: text_post,
        image_post_url: imageUrl,
        userId:id
    });
    return data;
}

export const getPosts = async(limit,skip)=>{
    const {data} = await $authHost.get('posts',{
        params:{ limit, skip }
    })
    return data
}

export const getMyPosts = async(profileId)=>{
    const {data} = await $authHost.get('myposts',{
        params: {
        profileId:profileId
        }
    })
    return data
}


export const subscribe = async(userId,targetId,subscriptions,subscribers)=>{
    const {data} = await $authHost.post('subscribe',{
        userId: userId,
        subscribeChannelId: targetId,
        subscriptions: subscriptions,
        subscribers: subscribers
    })
return data
}

export const unsubscribe = async(userId,targetId,subscriptions,subscribers)=>{
    const {data} = await $authHost.post('unsubscribe',{
        userId: userId,
        subscribeChannelId: targetId,
        subscriptions: subscriptions,
        subscribers: subscribers
    })
return data
}

export const getSubscriptions = async()=>{
    const {data} = await $authHost.get('getsubscriptions')
    return data
}


export const getSubscribers = async()=>{
    const {data} = await $authHost.get('getsubscribers')
    return data
}

export const getDataForProfile = async(profileId)=>{
    const {data} = await $authHost.get('getdata',{
        params:{
            profileId:profileId
        }
    })
    return data
}

export const searchUser = async(value)=>{
    const {data} = await $authHost.get('searchusers',{
        params:{
            value:value
        }
    })
    return data
}

export const likePost = async(userId,postId)=>{
    const { data } = await $authHost.post('like',{
        userId:userId,
        postId:postId
    })
    return data
}

export const removeLikePost = async(userId,postId)=>{
    const { data } = await $authHost.post('removeLike',{
        userId:userId,
        postId:postId
    })
    return data
}

export const getLikes = async()=>{
    const { data } = await $authHost.get('getLikes')
    return data
}

export const getNotificationsRead = async()=>{
    const { data } = await $authHost.get('notification-read')
    return data
}

export const getNotificationsNotRead = async()=>{
    const { data } = await $authHost.get('notification-notread')
    return data
}

export const changeStatusNotf = async(notifications)=>{
    const { data } = await $authHost.patch('notifications-status-change',{ notifications })
    return data
}


export const deleteNotification = async(notification)=>{
    const { data } = await $authHost.delete('delete-notification', {
        data: { notification }
    })
    return data
}

export const getqnotf = async()=>{
    const { data } = await $authHost.get('get-notread-notifications')
    return data
}

export const createConversation = async(profileId)=>{
    const { data } = await $authHost.post('create-conversation',{
        profileId
    })
    return data
}

export const getMyConversations = async()=>{
const { data } = await $authHost.get('my-conversations')
return data
}

export const getMyConversation = async(conversationId)=>{
const { data } = await $authHost.get('get-conversation-byId',{
    params:{ conversationId:conversationId }
})
return data
}

export const sendMessage = async(conversationId,text)=>{
    const { data } = await $authHost.post(
        'create-message',
        { text },
        { params: { conversationId } }
    )
    return data
}

export const getMessages = async (conversationId,skip)=>{
    const { data } = await $authHost.get('getmessages',{
            params:{conversationId,skip}
        }
    )
    return data
}


export const check = async()=>{

const responce=await $authHost.post('auth')
return responce
}



