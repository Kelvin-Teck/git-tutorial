require('dotenv/config');
const express = require('express');
const app = express();  
const port = 3000;  
const userRouter = require('./routes/user')
const sequelize  = require('./sequelize');

app.use('/user', userRouter);

app.listen(port, async () => {
    sequelize.authenticate()
  console.log(`Example app listening on port ${port}`);
}
);