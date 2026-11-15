const { Router } = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/model_user.js');
const { where } = require('sequelize');
const { Op } = require('sequelize')
const search_router = Router();


search_router.get('/searchusers',async(req,res)=>{
    try{
    const token = req.headers.authorization?.split(" ")[1]
    if(!token) return res.sendStatus(401)
        const value = req.query.value
      const filterUsers = await User.findAll({
        attributes:['username','id','avatar'],
                where: {
                    username:{
                        [Op.like]: `%${value}%`
                    }
                },
                
            });
            return res.json(filterUsers)
        }catch (error){
            console.error(error)
            return res.sendStatus(500)
        }


})

module.exports = search_router  
