const {DataTypes} = require('sequelize');
const sequelize = require('D:/JavaScript/my-network/db.js');

const PostUser = sequelize.define('PostUser', {
  
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    
  },
  text_of_post:  {
    type: DataTypes.STRING,
    
  },
  author: {
    type: DataTypes.STRING,
    allowNull: true 
  },
date_of_post: {
    type: DataTypes.DATE,
    allowNull: true 
  },  
  image_post_url: {
type: DataTypes.STRING,
allowNull: true 
  },
  likes:{
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  
}, {
  tableName: 'post_users',
  timestamps: true
});

module.exports = PostUser;