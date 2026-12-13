const {DataTypes} = require('sequelize');
const sequelize = require('D:/JavaScript/my-network/db.js');
const User = require('./model_user');
const Conversation = require('./model_converstation');


const Messages = sequelize.define('Messages',{
id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },


  conversationId:{
    type:DataTypes.INTEGER,
    allowNull: false,
    references:{
        model:'conversations',
        key:'id'
    }
  },

 senderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },

  recipientId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
  },
  text:{
        type:DataTypes.STRING,
        allowNull: false
    }
}, {
  tableName: 'messages',
  timestamps: true
})

Messages.belongsTo(User, {
  as: 'sender',
  foreignKey: 'senderId'
});

Messages.belongsTo(User, {
  as: 'recipient',
  foreignKey: 'recipientId'
});

Messages.belongsTo(Conversation, {
  as: 'conversation',
  foreignKey: 'conversationId'
});

module.exports = Messages;