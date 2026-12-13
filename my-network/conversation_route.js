const { Router } = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/model_user.js');
const Conversation = require('../models/model_converstation.js')
const Message = require('../models/model_messages.js')
const { where } = require('sequelize')
const { Op } = require('sequelize')


const router_conversation = Router()


router_conversation.post('/create-conversation', async (req,res)=>{
    try{
    const token = req.headers.authorization?.split(" ")[1]
    if(!token){
        return res.sendStatus(401)
    }

    const { id } = jwt.verify(token,process.env.JWT_SECRET)
    const recipientId = Number(req.body.profileId)
    const userOneId = Math.min(id, recipientId);
    const userTwoId = Math.max(id, recipientId);

    const exist = await Conversation.findOne({
        where:{
            userOneId,
            userTwoId
        }
    })

    if(exist){
        return res.json(exist)
    }

    const conversation = await Conversation.create({
        userOneId,
        userTwoId
    })
return res.json(conversation)
}catch(error){
console.log(error)
}
})



router_conversation.get('/my-conversations', async(req,res)=>{
    try {
        const token = req.headers.authorization?.split(' ')[1]
    if(!token){
        return res.sendStatus(401)
    }
    const { id } = jwt.verify(token,process.env.JWT_SECRET)
    const conversations = await Conversation.findAll({
        where:{
            [Op.or]:[
                {userOneId:id},
                {userTwoId:id}
            ]
        },
        include:[{
           model:User,
           as:'UserOne',
           attributes:['username','avatar'] 
        },
        {
            model:User,
            as:'UserTwo',
            attributes:['username','avatar']
        }
    ]
    })
    return res.json(conversations)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Не удалось получить беседы' });
    }

    
})


router_conversation.get('/get-conversation-byId',async (req,res)=>{
    try {
        const token = req.headers.authorization?.split(' ')[1]
        if(!token){
        return res.sendStatus(401)
        }
    const { id } = jwt.verify(token,process.env.JWT_SECRET)
    const conversationId = Number(req.query.conversationId)
    const conversation = await Conversation.findOne({
        where:{
            id:conversationId
        },
         include:[{
           model:User,
           as:'UserOne',
           attributes:['username','avatar'] 
        },
        {
            model:User,
            as:'UserTwo',
            attributes:['username','avatar']
        }
    ]
    })
    if(!conversation){
        return res.sendStatus(400)
    }

    return res.json(conversation)
    } catch (error) {
        console.log(error)
        return res.sendStatus(500)
    }
})

module.exports = router_conversation