const {DataTypes} = require('sequelize');
const sequelize = require('D:/JavaScript/my-network/db.js');

const userSubscribe = sequelize.define('user_subscribe', {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false        
    },
    subscribeChannelId: {
        type: DataTypes.INTEGER,
        allowNull:false       
    },
    subscriptions:{
        type:DataTypes.BIGINT,
        allowNull:true
    },
    subscribers:{
        type:DataTypes.BIGINT,
        allowNull:true
    }

});

module.exports = userSubscribe;