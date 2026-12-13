const {DataTypes} = require('sequelize');
const sequelize = require('D:/JavaScript/my-network/db.js');
const User = require('./model_user');


const Notification = sequelize.define('Notification',{
 id: {
    type: DataTypes.INTEGER,
    primaryKey: true, 
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  targetId:{
    type: DataTypes.INTEGER,
    allowNull: false
  },
  typeNotf:{
    type: DataTypes.STRING,
    allowNull:false
  },
  read:{
    type:DataTypes.BOOLEAN,
    defaultValue: false
  },
  image_post:{
    type:DataTypes.STRING,
  }

}, {
  tableName: 'notifications',
  timestamps: true
});

User.hasMany(Notification, {
  foreignKey: 'userId',
  as: 'notifications'
});

Notification.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

module.exports = Notification;