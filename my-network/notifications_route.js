const { Router } = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/model_user.js');
const Notification = require('../models/model_notification.js')
const { Op } = require('sequelize');
const { where } = require('sequelize');
Notification.belongsTo(User, {
  foreignKey: 'targetId',
  as: 'author'
});

const router_notifications = Router();

router_notifications.get('/notification-read',async (req,res)=>{
    try {
        
    
const token = req.headers.authorization?.split(" ")[1]
if(!token){ return res.sendStatus(401)}

const { id } = jwt.verify(token,process.env.JWT_SECRET)
const notifications = await Notification.findAll({
    where:{
        userId:id,
        read:true,
    },
    include:[{
        model:User,
        as:'author',
        attributes:['username','avatar']
    }],
    order: [['createdAt', 'DESC']],
})
return res.json(notifications)
} 
catch (error) {
       console.log(error) 
    }
})



router_notifications.get('/notification-notread',async (req,res)=>{
    try {
        const token = req.headers.authorization?.split(" ")[1]
if(!token){ return res.sendStatus(401)}

const { id } = jwt.verify(token,process.env.JWT_SECRET)
const notifications = await Notification.findAll({
    where:{
        userId:id,
        read:false,
    },
    include:[{
        model:User,
        as:'author',
        attributes:['username','avatar']
    }],
    order: [['createdAt', 'DESC']],
})
return res.json(notifications)
    } catch (error) {
        console.log(error)
    }

})



router_notifications.patch('/notifications-status-change',async (req,res)=>{

try {
const token = req.headers.authorization?.split(" ")[1]
if(!token){
return res.sendStatus(401)
}
const { id } = jwt.verify(token,process.env.JWT_SECRET)
const { notifications } = req.body
const notificationIds = notifications.map(notification => notification.id);
const[updatedCount] = await Notification.update(
    {
        read:true,
    },
    {
    where:{
    id: { [Op.in]: notificationIds },
    userId:id
    }
}
)
return res.sendStatus(200)
} catch (error) {
    console.log(error)
}   
})


router_notifications.delete('/delete-notification',async (req,res)=>{
    try {
    const token = req.headers.authorization?.split(" ")[1]
if(!token){
return res.sendStatus(401)
}
const { id } = jwt.verify(token,process.env.JWT_SECRET)
const notificationId = req.body?.notification?.id
if (!Number.isInteger(notificationId) || notificationId < 1) {
return res.status(400).json({ error: 'Invalid notification id' })
}
const deletedCount = await Notification.destroy({
    where:{
        id:notificationId,
        userId:id
    }
})
if (deletedCount === 0) {
return res.sendStatus(404)
}
return res.sendStatus(200)
    } catch (error) {
        console.log(error)
    }

})

router_notifications.get('/get-notread-notifications',async (req,res)=>{
    try {
        const token = req.headers.authorization?.split(" ")[1]
if(!token){
return res.sendStatus(401)
}
const { id } = jwt.verify(token,process.env.JWT_SECRET)
const notifications = await Notification.findAll({
    where:{
        userId:id,
        read:false
    }
})
const q = notifications.length
return res.json(q)
    } catch (error) {
        console.log(error)
    }

})


module.exports = router_notifications