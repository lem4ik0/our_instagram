const { Router } = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/model_user.js');
const Conversation = require('../models/model_converstation.js')
const Message = require('../models/model_messages.js')
const { where } = require('sequelize');
const Messages = require('../models/model_messages.js');
const { Op } = require('sequelize')


const router_messages = Router()

router_messages.get('/getmessages', async (req,res)=>{
try {
    const token = req.headers.authorization?.split(" ")[1]
        if(!token){
            return res.sendStatus(401)
        }
   
   
    const limit = 20
    const skip = Number.parseInt(req.query.skip, 20); 
    const { id } = jwt.verify(token,process.env.JWT_SECRET)
    const conversationId = Number(req.query.conversationId)
    const conversation = await Conversation.findOne({
        where:{
            id:conversationId,
            [Op.or]:[
                {userOneId:id},
                {userTwoId:id}
            ]
        },
       
    })
    if(!conversation){
        return res.sendStatus(400)
    }
    const messages = await Messages.findAll({
        where:{
            conversationId,
        },
        order: [['createdAt', 'ASC']],
        include: ['sender', 'recipient'],
        limit,
        offset: skip,
    })
    return res.json(messages)
    
} catch (error) {
    console.log(error)
}
})


router_messages.post('/create-message', async (req,res)=>{
    try {
        const token = req.headers.authorization?.split(" ")[1]
        if(!token){
            return res.sendStatus(401)
        }
    const { id } = jwt.verify(token,process.env.JWT_SECRET)
    const conversationId = Number(req.query.conversationId)
     const conversation = await Conversation.findOne({
        where:{
            id:conversationId,
            [Op.or]:[
                {userOneId:id},
                {userTwoId:id},
            ]
        }
    })
    if(!conversation){
        return res.sendStatus(404)
    }
    const recipientId = Number(conversation.userOneId!=id ? conversation.userOneId : conversation.userTwoId)
    const recipient = await User.findOne({
        where:{
            id:recipientId
        }
    })
    if(!recipient){
        return res.sendStatus(400)
    }
    const text = req.body.text
   

    const message = await Message.create({
        conversationId,
        senderId:id,
        recipientId,
        text
    })

    const io = req.app.get('io')
    io.to(`conversation:${conversationId}`)
    .emit('newMessage',message.toJSON())

    return res.json(message)


    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Не удалось отправить сообщение' })
    }
})




module.exports = router_messages