let ApiError = require('../exceptions/api-error')
let TokenService = require('../services/token-service')

module.exports = function(req, res, next) {
    try {
        let authHeader = req.headers.authorization
        if(!authHeader) {
            return next(ApiError.UnauthorizedError())
        }

        const accessToken = authHeader.split(' ')[1]
        if(!accessToken) {
            return next(ApiError.UnauthorizedError())
        }

        let UserData = TokenService.validateAccessToken(accessToken)
        if(!UserData) {
            return next(ApiError.UnauthorizedError())
        }

        req.user = UserData
        next()
    } catch (error) {
        return next(ApiError.UnauthorizedError())
    }
}