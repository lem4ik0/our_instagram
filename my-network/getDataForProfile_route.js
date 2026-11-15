const { Router } = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/model_user.js');
const { where } = require('sequelize');
const router_profile = Router();

router_profile.get('/getdata', async(req,res) => {
    try{
    const token = req.headers.authorization?.split(' ')[1]
    if(!token)return res.sendStatus(401)
        const profileId = req.query.profileId 
    const user = await User.findByPk(profileId,{
        attributes: [
            'username',
            'avatar',
            'subscribers',
            'subscriptions'
        ]
    })

    
    return res.json(user)
}catch(error){
    console.log(error)
    return res.sendStatus(500)
}
})

module.exports = router_profile