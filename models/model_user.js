const {DataTypes} = require('sequelize');
const sequelize = require('D:/JavaScript/my-network/db.js');
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      len: [3, 30]
    }
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [6, 100]
    }
  },
  role: {
    type: DataTypes.ENUM('user', 'admin', 'moderator'),
    defaultValue: 'user'
  },

avatar: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: null
  },

isactive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },

  subscribers:{
    type: DataTypes.BIGINT,
    allowNull: true,
    defaultValue: null
  },
  posts:{
  type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: null

  },
  subscriptions:{
    type: DataTypes.BIGINT,
    allowNull: true,
    defaultValue: null
  }
},
{
  tableName: 'users',
  timestamps: true
});
 


module.exports = User;