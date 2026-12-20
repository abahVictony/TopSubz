const express = require('express');
require('dotenv').config()

const PORT = process.env.PORT || 2000
const sequelize = require('./config/database')
const app = express()

app.use(express.json())
const dbConnect = async()=>{
try {
    await sequelize.authenticate()
    console.log('Connection to Server Established Successfully')
} catch (error) {
    console.error('Failed to connect to Database', error.message)
}
}
dbConnect()
app.listen(PORT, ()=>{
    console.log(`Server is running at PORT:${PORT}`);
})