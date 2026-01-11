const express = require('express');

const userRouter = express.Router();
const userController = require('../../controller/users/user.controller')
const authMiddleware = require('../../middlware/auth')

userRouter.post("/login",userController.login)
userRouter.post('/register',userController.register)
userRouter.get('/profile',authMiddleware, userController.profile)

module.exports = userRouter;