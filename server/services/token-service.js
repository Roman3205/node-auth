let jwt = require('jsonwebtoken')
let Token = require('../models/token-model')

class TokenService {
    generateTokens(payload) {
        let accessToken = jwt.sign(payload, process.env.JWT_ACCESS, {
            expiresIn: '30m'
        })
        let refreshToken = jwt.sign(payload, process.env.JWT_REFRESH, {
            expiresIn: '3d'
        })
        return {
            accessToken, refreshToken
        }
    }

    validateAccessToken(token) {
        try {
            let userData = jwt.verify(token, process.env.JWT_ACCESS)
            return userData
        } catch (error) {
            return null
        }
    }

    validateRefreshToken(token) {
        try {
            let userData = jwt.verify(token, process.env.JWT_REFRESH)
            return userData
        } catch (error) {
            return null
        }
    }

    async saveToken(userId, refreshToken) {
        let tokenData = await Token.findOne({user: userId})
        if(tokenData) {
            tokenData.refreshToken = refreshToken
            return tokenData.save()
        }
        let token = await Token.create({user: userId})
        return token
    }

    async removeToken(refreshToken) {
        let token = await Token.deleteOne({refreshToken: refreshToken})
        return token
    }

    async findToken(refreshToken) {
        let token = await Token.findOne({refreshToken: refreshToken})
        return token
    }
}

module.exports = new TokenService()