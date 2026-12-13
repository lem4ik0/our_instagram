const { Router } = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/model_user.js');
const userSubscribe = require('../models/model_user_subscribe.js');
const Notification = require('../models/model_notification.js')
const { where } = require('sequelize');
userSubscribe.belongsTo(User, { foreignKey: 'userId', as: 'user' });

const router_sub = Router();


router_sub.post('/subscribe', async(req,res)=>{
    try {
        const token = req.headers.authorization?.split(' ')[1]
        if(!token)return res.sendStatus(401)
            const {id} = jwt.verify(token,process.env.jwt_SECRET);
            const user = User.findByPk(id)
            const {subscribeChannelId} = req.body
            const currentUser = await User.findByPk(id);
            const targetUser = await User.findByPk(subscribeChannelId);
            const currentSubscriptions = Number(currentUser.subscriptions) || 0;
            const currentSubscribers = Number(targetUser.subscribers) || 0;
            const updatedSubscriptions = currentSubscriptions + 1;
            const updatedSubscribers = currentSubscribers + 1;
            await currentUser.update({ subscriptions: updatedSubscriptions });
            await targetUser.update({ subscribers: updatedSubscribers });
       await Notification.create({
        userId:subscribeChannelId,
        targetId:id,
        typeNotf:'subscribe',
        })
    const subscribe = await userSubscribe.create({
    userId:id,
    subscribeChannelId:subscribeChannelId,
    subscriptions: updatedSubscriptions
    })
    return res.json(subscribe)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: 'Server error'})
    }
})

router_sub.post('/unsubscribe', async(req,res)=>{
    try {
        const token = req.headers.authorization?.split(' ')[1]
        if(!token)return res.sendStatus(401)
            const {id} = jwt.verify(token,process.env.jwt_SECRET);
            const user = User.findByPk(id)
            const {subscribeChannelId} = req.body
            const currentUser = await User.findByPk(id);
            const targetUser = await User.findByPk(subscribeChannelId);
             const currentSubscriptions = Number(currentUser.subscriptions) || 0;
            const currentSubscribers = Number(targetUser.subscribers) || 0;
            const checkSubscribe = await userSubscribe.findOne({
                where: {
                    userId: id,
                    subscribeChannelId: subscribeChannelId
                }
            });
            if(!checkSubscribe) {
                return res.status(404).json({message: 'Subscription not found'})
            }
            const updatedSubscriptions = Math.max(0, currentSubscriptions - 1);
            const updatedSubscribers = Math.max(0, currentSubscribers - 1);
            await currentUser.update({ subscriptions: updatedSubscriptions });
            await targetUser.update({ subscribers: updatedSubscribers });
            await userSubscribe.destroy({
        where: {
            userId: id,
            subscribeChannelId: subscribeChannelId
        }
    })
    return res.json({
    subscriptions: updatedSubscriptions
    })
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: 'Server error'})
    }
})


router_sub.get('/getsubscriptions', async(req,res)=>{
    try {
        const token = req.headers.authorization?.split(' ')[1]
       // if(!token)return res.sendStatus(401)
            const {id} = jwt.verify(token,process.env.jwt_SECRET);
            const user = await User.findByPk(id);
            if(!user) return res.status(404).json({message: 'User not found'})
            const subscriptions = await userSubscribe.findAll({
                where: { userId: id },
                include: [{ model: User, as: 'user' }]
            });
            return res.json(subscriptions);
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: 'Server error'})
    }
})

router_sub.get('/getsubscribers', async(req,res)=>{
    try {
        const token = req.headers.authorization?.split(' ')[1]
       // if(!token)return res.sendStatus(401)
            const {id} = jwt.verify(token,process.env.jwt_SECRET);
            const user = await User.findByPk(id);
            if(!user) return res.status(404).json({message: 'User not found'})
            const subscribers = await userSubscribe.findAll({
                where: { subscribeChannelId: id },
                include: [{ model: User, as: 'user' }]
            });
            return res.json(subscribers);
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: 'Server error'})
    }
})



module.exports = router_sub;
