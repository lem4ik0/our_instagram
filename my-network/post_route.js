const { Router } = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/model_user.js');
const PostUser = require('../models/model_post_user.js');
const { where } = require('sequelize');
PostUser.belongsTo(User, { foreignKey: 'userId', as: 'user' });
const router_post = Router();

router_post.post('/post', async(req,res) =>{
try {
    const token=req.headers.authorization?.split(' ')[1];
    if(!token){
        return res.sendStatus(401);
    }
    const {id} = jwt.verify(token,process.env.jwt_SECRET);
    const user=await User.findByPk(id);
    if(!user) return res.sendStatus(401);
    const text = req.body.text_of_post;
    const photo = req.body.image_post_url;
    const qposts = Number(user.posts) || 0
    const update_qposts = qposts + 1
    if(!photo){
        return res.status(400).json({ error: 'Photo is required' });
    }
    user.update({posts:update_qposts})
    const post = await PostUser.create({
  userId: id,
  text_of_post: text,
  author: user.avatar,
  image_post_url: photo,
});
    return res.json(post)
    
} catch (error) {
    console.log(error)
    return res.sendStatus(500);
}

})

router_post.get('/posts', async(req,res)=>{
try {
    const token = req.headers.authorization?.split(' ')[1];
if(!token) return res.sendStatus(401);

    const { id } = jwt.verify(token, process.env.jwt_SECRET);
    const username = await User.findAll()
    const avatar = await User.findAll()
    const limitParam = Number.parseInt(req.query.limit, 10);
    const skipParam = Number.parseInt(req.query.skip, 10);
    const limit =
     Number.isInteger(limitParam) && limitParam > 0
    ? Math.min(limitParam, 30)
    : 10;

    const skip =
    Number.isInteger(skipParam) && skipParam >= 0
    ? skipParam
    : 0;
    const posts = await PostUser.findAll({
  include: [{
    model: User,
    as: 'user',
    attributes: ['avatar','username'],
  }],
  order: [['createdAt', 'DESC']],
  limit,
  offset: skip,
});

return res.json(posts);


} catch (error) {
    console.log(error)
    return res.sendStatus(500)

    
}



})

router_post.get('/myposts', async(req,res)=>{
try {
    const token = req.headers.authorization?.split(' ')[1];
if(!token) return res.sendStatus(401);

    const { id } = jwt.verify(token, process.env.jwt_SECRET);
    const profileId = req.query.profileId
    const username = await User.findAll({
        where:{id: profileId}
    })
    const avatar = await User.findAll({
        where:{id: profileId}
    })
    const myposts = await PostUser.findAll({
  include: [{
    model: User,
    as: 'user',
    attributes: ['avatar','username','posts'],
  }],
  order: [['createdAt', 'DESC']],
  where:{userId: profileId}
});

return res.json(myposts);


} catch (error) {
    console.log(error)
    
    return res.sendStatus(500)

    
}



})




module.exports = router_post;
