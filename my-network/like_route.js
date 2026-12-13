const { Router } = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/model_user.js');
const PostUser = require('../models/model_post_user.js');
const userLike = require('../models/model_user_like.js')
const Notification = require('../models/model_notification.js')
const { where } = require('sequelize');
userLike.belongsTo(PostUser,{foreignKey: 'postId', as:'post'})
const router_like = Router();

router_like.post('/like',async(req,res) => {
    try{
const token = req.headers.authorization?.split(" ")[1]
if(!token)return res.sendStatus(401)
    const { id } = jwt.verify(token,process.env.jwt_SECRET) 
    const postId = req.body.postId
    const post = await PostUser.findByPk(postId)
    if(!post) return res.sendStatus(404)
    const updLikes = Number(post.likes) + 1 
    await post.update({likes:updLikes})
   await userLike.create({
    userId: id,
    postId: postId
   }) 
   if(id!=post.userId){
   await Notification.create({
    userId:post.userId,
    targetId:id,
    typeNotf:'like',
    image_post:post.image_post_url,
   })
}
return res.json(updLikes)


}catch(error){
console.log(error)
return res.sendStatus(500)
}
})


router_like.post('/removeLike',async (req,res) => {
    try {
        const token = req.headers.authorization?.split(" ")[1]
        if(!token)return res.sendStatus(401)
            const { id } = jwt.verify(token,process.env.jwt_SECRET)
            const postId = req.body.postId
              const post = await PostUser.findByPk(postId)
        if(!post) return res.sendStatus(404)
        const updLikes = Number(post.likes) - 1 
        await post.update({likes:updLikes})
        await userLike.destroy({
            where:{
        userId: id,
        postId: postId
            }
   }) 
   return res.json(updLikes)
    } catch (error) {
        console.log(error)
        return res.sendStatus(500)
    }
})

router_like.get('/getLikes', async (req,res)=>{
            const token = req.headers.authorization?.split(' ')[1]
            const {id} = jwt.verify(token,process.env.jwt_SECRET);
            const user = await User.findByPk(id);
            if(!user) return res.status(404).json({message: 'User not found'})
            const likes = await userLike.findAll({
                where: { userId: id },
            });
            return res.json(likes);
})

module.exports = router_like