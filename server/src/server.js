const express = require('express');
require('dotenv').config();
const cors = require('cors');
const path = require('path')
const passport = require("passport");   
require('./config/passport')
const indexRouter = require('./routes/index.router')
const logger = require('morgan');
var cookieParser = require('cookie-parser')
const connectToDb = require('./Db/connection')


const app = express();
// app.set('views',path.join(__dirname,'views'))

app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));
app.use(passport.initialize());
app.use(express.static(path.join(__dirname, 'public')));
app.use(logger('dev'))
app.use(cookieParser())
const authRoutes = require("./routes/auth.routes");
app.use("/auth", authRoutes);
app.use('/api',indexRouter);


app.get('/ok',(req,res)=>{
    return res.status(200).json({message:"healthy"})
})

connectToDb();
const PORT = process.env.PORT|| 3000;

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})