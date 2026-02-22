let UserService = require('../services/user-service')
let {validationResult} = require('express-validator')
let ApiError = require('../exceptions/api-error')

class UserController {
    async registration(req,res, next) {
        try {
            let errors = validationResult(req)
            if(!errors.isEmpty()) {
                return next(ApiError.BadRequest('Ошибка при валидации', errors.array()))
            }
            let {email, password} = req.body
            await UserService.registration(email, password)
            return res.status(201).json({message: 'Вы успешно зарегистрировались'})
        } catch (error) {
            next(error)
        }
    }

    async login(req,res,next) {
        try {
            let {email, password} = req.body
            let UserData = await UserService.login(email,password)
            res.cookie('refreshToken', UserData.refreshToken, {
                maxAge: 24 * 60 * 60 * 1000 * 30,
                httpOnly: true
            })
            return res.json(UserData)
        } catch (error) {
            next(error)
        }
    }

    async users(req,res,next) {
        try {
            let users = await UserService.getAllUsers()
            return res.json(users)
        } catch (error) {
            next(error)
        }
    }

    async activate(req,res,next) {
        try {
            let activationLink = req.params.link
            await UserService.activate(activationLink)
            return res.send(200).redirect(process.env.CLIENT_URL)
        } catch (error) {
            next(error)
        }
    }

    async logout(req,res,next) {
        try {
            let {refreshToken} = req.cookies
            await UserService.logout(refreshToken)
            res.clearCookie('refreshToken')
            res.status(200).json({message: 'Вы успешно вышли из аккаунта'})
        } catch (error) {
            next(error)
        }
    }

    async refresh(req,res,next) {
        try {
            let {refreshToken} = req.cookies
            let UserData = await UserService.refresh(refreshToken)
            res.cookie('refreshToken', UserData.refreshToken, {
                maxAge: 24 * 60 * 60 * 1000 * 30,
                httpOnly: true
            })
            return res.status(200).json({message: 'Токен перезагружен'})
        } catch (error) {
            next(error)
        }
    }
}

module.exports = new UserController()