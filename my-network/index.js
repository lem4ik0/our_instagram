require('dotenv').config()
const jwt = require('jsonwebtoken')
const express = require('express');
const cors = require('cors');
const app = express();
const Conversation = require('../models/model_converstation');
const { Op } = require('sequelize');
const PORT = process.env.PORT || 5000;
const http = require('http')
const { Server } = require('socket.io')
const sequelize = require('./db')
const router_notifications = require('./notifications_route.js')
const routerSignup = require('../reg_log/reg.js')
const routerLogin = require('../reg_log/log.js')
const routerUpload = require('./upload_route.js')
const routerPostPhoto = require('./upload_photo_route.js')
const router_post = require('./post_route.js')
const router_sub = require('./subscribe_route.js')
const router_profile = require('./getDataForProfile_route.js')
const search_router = require("./search_route.js")
const router_like = require('./like_route.js')
const router_conversation = require('./conversation_route.js')
const router_messages = require('./messages_route.js')
require('../models/model_converstation.js')
require('../models/model_messages.js')
const path = require('path');



app.use(cors({ origin: 'http://localhost:3000' }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.json())
app.use('/user',routerSignup)
app.use('/user',routerLogin)
app.use('/user', routerUpload);
app.use('/user',routerPostPhoto);
app.use('/user',router_post);
app.use('/user',router_sub);
app.use('/user',router_profile)
app.use('/user',search_router)
app.use('/user', router_like)
app.use('/user', router_notifications)
app.use('/user',router_conversation)
app.use('/user',router_messages)




const server = http.createServer(app)
const io = new Server(server,{
  cors:{
    origin:'http://localhost:3000'
  }
})
app.set('io',io)

io.use((socket,next)=>{
  try {
    const token = socket.handshake.auth?.token
    const { id } = jwt.verify(token,process.env.JWT_SECRET)
    socket.data.userId = id
    next()
  } catch (error) {
    console.log(error)
     next(new Error('Unauthorized'));
  }
})

io.on('connection', (socket)=>{
  socket.on('joinConversation', async (conversationId , reply) => {
    try {
      const id = Number(conversationId)

      const conversation = await Conversation.findOne({
        where:{
          id,
          [Op.or]:[{
            userOneId: socket.data.userId
          },
        {
            userTwoId: socket.data.userId
          }
        ]
        }
      })

      if (!conversation) {
      return reply?.({ error: 'Reject' }); 
    }
    const room = `conversation:${conversation.id}`;
    await socket.join(room);
    reply?.({ ok: true });
    } catch (error) {
      console.error(error);
      reply?.({ error: 'Server error' });
    }
  })

  socket.on('disconnect', ()=>{
    console.log('Disconnected')
  })
})

app.get('/', (req, res) => {
  res.send('Сервер работает!')
});

const ensureSubscribeChannelIdColumn = async () => {
  let [columns] = await sequelize.query('PRAGMA table_info(user_subscribes)');
  const requiredColumns = [
    ['subscribeChannelId', 'INTEGER'],
    ['subscriptions', 'INTEGER'],
    ['subscribers', 'INTEGER']
  ];

  for (const [columnName, columnType] of requiredColumns) {
    const hasColumn = columns.some(column => column.name === columnName);

    if (!hasColumn) {
      await sequelize.query(
        `ALTER TABLE user_subscribes ADD COLUMN ${columnName} ${columnType}`
      );
      console.log(`Added ${columnName} column to user_subscribes`);
    }
  }

  [columns] = await sequelize.query('PRAGMA table_info(user_subscribes)');
  const subscriptionsColumn = columns.find(
    column => column.name === 'subscriptions'
  );
  const subscribersColumn = columns.find(
    column => column.name === 'subscribers'
  );

  if (subscriptionsColumn?.notnull || subscribersColumn?.notnull) {
    await sequelize.transaction(async transaction => {
      await sequelize.query(`
        CREATE TABLE user_subscribes_new (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          userId INTEGER NOT NULL,
          subscribeChannelId INTEGER NOT NULL,
          subscriptions BIGINT,
          subscribers BIGINT,
          createdAt DATETIME NOT NULL,
          updatedAt DATETIME NOT NULL
        )
      `, { transaction });

      await sequelize.query(`
        INSERT INTO user_subscribes_new
          (id, userId, subscribeChannelId, subscriptions, subscribers, createdAt, updatedAt)
        SELECT
          id, userId, subscribeChannelId, subscriptions, subscribers, createdAt, updatedAt
        FROM user_subscribes
      `, { transaction });

      await sequelize.query('DROP TABLE user_subscribes', { transaction });
      await sequelize.query(
        'ALTER TABLE user_subscribes_new RENAME TO user_subscribes',
        { transaction }
      );
    });

    console.log('Made subscription counters nullable');
  }
};

const ensureNotificationImagePostColumn = async () => {
  const [columns] = await sequelize.query('PRAGMA table_info(notifications)');
  const hasImagePostColumn = columns.some(column => column.name === 'image_post');

  if (!hasImagePostColumn) {
    await sequelize.query(
      'ALTER TABLE notifications ADD COLUMN image_post VARCHAR(255)'
    );
    console.log('Added image_post column to notifications');
  }
};



const start=async() => {
    try{
       await sequelize.authenticate()
      await sequelize.sync()
      await ensureSubscribeChannelIdColumn()
      await ensureNotificationImagePostColumn()
       console.log('Database connected')
        // app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))
        server.listen(PORT);
     } catch(e){
        console.log(e)
    }
}
start()