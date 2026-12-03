import express from 'express'
import { getCurrentUser } from '../controllers/user.controller.js'
import { isAuth } from '../middlewares/isAuth.js'

export const userRouter = express.Router()

userRouter.get("/current-user", isAuth ,getCurrentUser)

