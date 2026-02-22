let User = require('../models/user-model')
let bcrypt = require('bcrypt')
let uuid = require('uuid')
let MailService = require('./mail-service')
let TokenService = require('./token-service')
let UserDTO = require('../dtos/user-dto')
let ApiError = require('../exceptions/api-error')

class UserService {
    async registration(email, password) {
        let candidate = await User.findOne({email: email})
        if(candidate) {
            throw ApiError.BadRequest(`Пользователь с почтовым адресом ${email} уже существует`)
        }

        let hashedPassword = await bcrypt.hash(password, 10)
        let activationLink = uuid.v4()

        let user = await User.create({email: email, password: hashedPassword, activationLink: activationLink})
        await MailService.sendActivationMail(email, `${process.env.URL}/api/activate/${activationLink}`)

        return true
    }

    async activate(activationLink) {
        let user = await User.findOne({activationLink: activationLink})
        if(!user) {
            throw ApiError.BadRequest('Неккоректная ссылка активации')
        } else if(user.isActivated == true) {
            throw ApiError.BadRequest('Почта уже подтверждена')
        }

        user.isActivated = true
        await user.save()
    }

    async login(email, password) {
        let user = await User.findOne({email: email})
        if(!user) {
            throw ApiError.BadRequest('Пользователь с такой почтой не найден')
        } else if (user.isActivated == false) {
            throw ApiError.BadRequest('У вас не подтверждена почта')
        }
        let isPasswordMatch = await bcrypt.compare(password, user.password)
        if(!isPasswordMatch) {
            throw ApiError.BadRequest('Неверный пароль')
        }
        let userDto = new UserDTO(user)
        let tokens = TokenService.generateTokens({...userDto})
        await TokenService.saveToken(userDto.id, tokens.refreshToken)
        return {
            ...tokens,
            user: userDto
        }
    }

    async logout(refreshToken) {
        await TokenService.removeToken(refreshToken)
        return true
    }

    async refresh(refreshToken) {
        if(!refreshToken) {
            throw ApiError.UnauthorizedError()
        }

        let UserData = TokenService.validateRefreshToken(refreshToken)
        let tokenFromDB = await TokenService.findToken(refreshToken)

        if(!UserData || !tokenFromDB) {
            throw ApiError.BadRequest('Такого токена не существует')
        }
        
        let user = await User.findById(UserData.id)
        let userDto = new UserDTO(user)
        let tokens = TokenService.generateTokens({...userDto})
        await TokenService.saveToken(userDto.id, tokens.refreshToken)
        return {
            ...tokens,
            user: userDto
        }
    }

    async getAllUsers() {
        let users = await User.find()
        return users
    }
}

module.exports = new UserService()