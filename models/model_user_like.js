const {DataTypes} = require('sequelize');
const sequelize = require('D:/JavaScript/my-network/db.js');

const userLike = sequelize.define('user_like',{
    id: {
       type: DataTypes.INTEGER,
       primaryKey: true,
       autoIncrement: true
    },
    userId:{
        type:DataTypes.BIGINT,
        allowNull:false 
    },
    postId:{
         type:DataTypes.BIGINT,
        allowNull:false 
    }
},
    {
        tableName:'likes',
        timestamps: true
    })
    module.exports = userLike