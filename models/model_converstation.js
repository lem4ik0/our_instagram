const {DataTypes} = require('sequelize');
const sequelize = require('D:/JavaScript/my-network/db.js');
const User = require('./model_user');


const Conversation = sequelize.define('Conversation',{
id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

 userOneId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },

  userTwoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'conversations',
  timestamps: true
})

Conversation.belongsTo(User, {
  as: 'UserOne',
  foreignKey: 'userOneId'
});

Conversation.belongsTo(User, {
  as: 'UserTwo',
  foreignKey: 'userTwoId'
});

module.exports = Conversation;